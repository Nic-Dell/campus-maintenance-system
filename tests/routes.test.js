const request = require('supertest');
const app = require('../app');
const db = require('../config/db');
const { csrfFrom, loginAs } = require('./helpers/session');

const validRequest = {
  title: 'Leaking sink',
  category: 'Plumbing',
  building: 'Administration Building',
  room: 'Room 101',
  priority: 'Normal',
  description: 'The sink leaks below the basin.'
};

afterAll(async () => {
  await db.close();
});

describe('maintenance routes', () => {
  it('reports database readiness through the health endpoint', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('lets student s1 read their own request 7', async () => {
    const student = await loginAs('s1@my.edu.ph');
    const response = await student.get('/requests/7');
    expect(response.status).toBe(200);
    expect(response.text).toContain('Fixture owned by student one');
  });

  it('keeps the administrator request detail read-only', async () => {
    const admin = await loginAs('admin@campus.test');
    const response = await admin.get('/requests/7');
    expect(response.status).toBe(200);
    expect(response.text).toContain('Request timeline');
    expect(response.text).not.toContain('Withdraw this request');
    expect(response.text).not.toContain('Update this request');
  });

  it('creates a valid request with a 303 redirect when the CSRF token is present', async () => {
    const student = await loginAs('s1@my.edu.ph');
    const csrfToken = await csrfFrom(student, '/requests/new');
    const response = await student.post('/requests').type('form').send({
      ...validRequest,
      _csrf: csrfToken
    });
    expect(response.status).toBe(303);
    expect(response.headers.location).toMatch(/^\/requests\/\d+$/);
  });

  it('rejects an invalid request with 422 and preserves the submitted description', async () => {
    const student = await loginAs('s1@my.edu.ph');
    const csrfToken = await csrfFrom(student, '/requests/new');
    const response = await student.post('/requests').type('form').send({
      ...validRequest,
      description: 'short',
      _csrf: csrfToken
    });
    expect(response.status).toBe(422);
    expect(response.text).toContain('Describe the issue in 20 to 2,000 characters');
    expect(response.text).toContain('short</textarea>');
  });

  it('redirects an anonymous visitor away from the protected request form', async () => {
    const response = await request(app).get('/requests/new');
    expect([302, 303]).toContain(response.status);
    expect(response.headers.location).toBe('/login');
  });

  it('denies student s2 access to student s1 request 7', async () => {
    const student = await loginAs('s2@my.edu.ph');
    const response = await student.get('/requests/7');
    expect(response.status).toBe(403);
    expect(response.text).not.toContain('scholarship application request details');
  });

  it('refuses a student access to administrator verification', async () => {
    const student = await loginAs('s1@my.edu.ph');
    const response = await student.get('/admin/verifications');
    expect(response.status).toBe(403);
  });

  it('lets admins search and filter the user list without exposing administrator accounts', async () => {
    const admin = await loginAs('admin@campus.test');
    const allUsers = await admin.get('/admin/users');
    expect(allUsers.status).toBe(200);
    expect(allUsers.text).toContain('Ana Sample');
    expect(allUsers.text).toContain('Casey Instructor');
    expect(allUsers.text).not.toContain('action="/admin/users/5/delete"');

    const instructors = await admin.get('/admin/users?role=instructor');
    expect(instructors.status).toBe(200);
    expect(instructors.text).toContain('Casey Instructor');
    expect(instructors.text).not.toContain('Ana Sample');

    const search = await admin.get('/admin/users?search=Marco');
    expect(search.status).toBe(200);
    expect(search.text).toContain('Marco Sample');
    expect(search.text).not.toContain('Ana Sample');
  });

  it('permanently deletes a non-admin account and cleans up its dependent records', async () => {
    const admin = await loginAs('admin@campus.test');
    const user = await db.run(
      `INSERT INTO users (full_name, email, unique_id, password, role, verification_status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      ['Temporary Student', 'temporary@my.edu.ph', '90000007', 'unused', 'student', 'Accepted']
    );
    const requestRow = await db.run(
      `INSERT INTO maintenance_requests
        (id, title, category, building, room, priority, description, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [null, 'Temporary request', 'Plumbing', 'Administration Building', 'Room 102', 'Normal', 'Temporary test request.', 'Open', user.lastID]
    );
    await db.run(
      'INSERT INTO request_updates (request_id, user_id, status, note) VALUES (?, ?, ?, ?)',
      [requestRow.lastID, user.lastID, 'Open', 'Temporary test history.']
    );
    await db.run(
      'UPDATE maintenance_requests SET assigned_to = ? WHERE id = ?',
      [user.lastID, 12]
    );
    const csrfToken = await csrfFrom(admin, '/admin/users');
    const response = await admin.post(`/admin/users/${user.lastID}/delete`).type('form').send({
      _csrf: csrfToken
    });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/admin/users');
    expect(await db.get('SELECT id FROM users WHERE id = ?', [user.lastID])).toBeUndefined();
    expect(await db.get('SELECT id FROM maintenance_requests WHERE id = ?', [requestRow.lastID])).toBeUndefined();
    expect(await db.get('SELECT id FROM request_updates WHERE user_id = ?', [user.lastID])).toBeUndefined();
    const retainedRequest = await db.get(
      'SELECT id, assigned_to FROM maintenance_requests WHERE id = ?',
      [12]
    );
    expect(retainedRequest).toMatchObject({ id: 12, assigned_to: null });
  });

  it('does not allow deleting administrator accounts', async () => {
    const admin = await loginAs('admin@campus.test');
    const csrfToken = await csrfFrom(admin, '/admin/users');
    const response = await admin.post('/admin/users/5/delete').type('form').send({
      _csrf: csrfToken
    });
    expect(response.status).toBe(404);
    expect(await db.get('SELECT id FROM users WHERE id = ?', [5])).toBeDefined();
  });

  it('rejects a state-changing POST without its session CSRF token', async () => {
    const student = await loginAs('s1@my.edu.ph');
    const response = await student.post('/requests').type('form').send(validRequest);
    expect(response.status).toBe(403);
    expect(response.text).toContain('Request could not be verified');
  });

  it('keeps the login form usable after an account is revoked', async () => {
    const student = await loginAs('s1@my.edu.ph');
    await db.run("UPDATE users SET verification_status = 'Rejected' WHERE id = ?", [1]);

    try {
      const revokedResponse = await student.get('/dashboard');
      expect(revokedResponse.status).toBe(403);
      expect(revokedResponse.text).toContain('Your account is no longer approved');

      const csrfToken = revokedResponse.text.match(/name="_csrf" value="([^"]+)"/)[1];
      const loginResponse = await student.post('/login').type('form').send({
        _csrf: csrfToken,
        email: 's1@my.edu.ph',
        password: 'test-password'
      });
      expect(loginResponse.status).toBe(403);
      expect(loginResponse.text).toContain('Your account verification was rejected');
      expect(loginResponse.text).not.toContain('Request could not be verified');
    } finally {
      await db.run("UPDATE users SET verification_status = 'Accepted' WHERE id = ?", [1]);
    }
  });
});

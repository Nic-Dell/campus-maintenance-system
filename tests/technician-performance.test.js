const request = require('supertest');
const app = require('../app');
const db = require('../config/db');
const bcrypt = require('bcrypt');
const { loginAs } = require('./helpers/session');

afterAll(async () => {
  await db.close();
});

async function createTechnician(fullName, email, uniqueId) {
  const password = await bcrypt.hash('test-password', 10);
  const result = await db.run(
    `INSERT INTO users (full_name, email, unique_id, password, role, verification_status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [fullName, email, uniqueId, password, 'staff', 'Accepted']
  );
  return result.lastID;
}

describe('technician performance dashboard', () => {
  it('restricts access to accepted technician accounts', async () => {
    const visitor = await request(app).get('/technician/performance');
    expect(visitor.status).toBe(302);
    expect(visitor.headers.location).toBe('/login');

    const student = await loginAs('s1@my.edu.ph');
    expect((await student.get('/technician/performance')).status).toBe(403);

    const admin = await loginAs('admin@campus.test');
    expect((await admin.get('/technician/performance')).status).toBe(403);
  });

  it('calculates metrics from only the signed-in technician’s records', async () => {
    const technicianId = await createTechnician(
      'Performance Test Technician',
      'performance-tech@gmail.com',
      '80000006'
    );
    const otherTechnicianId = await createTechnician(
      'Other Technician',
      'other-staff@gmail.com',
      '80000007'
    );
    const createdIds = [];
    const technician = await loginAs('performance-tech@gmail.com');
    const formatDate = (date) => date.toISOString().replace('T', ' ').slice(0, 19);
    const createdDate = new Date(Date.UTC(
      new Date().getUTCFullYear(),
      new Date().getUTCMonth() - 1,
      10,
      12
    ));
    const createdAt = formatDate(createdDate);
    const completedDate = new Date(createdDate.getTime() + 48 * 60 * 60 * 1000);
    const completionTime = formatDate(completedDate);
    const deadline = formatDate(new Date(completedDate.getTime() + 60 * 60 * 1000));
    const lateCompletion = formatDate(new Date(completedDate.getTime() + 2 * 60 * 60 * 1000));

    await db.run(
      'INSERT INTO technician_categories (user_id, category) VALUES (?, ?)',
      [technicianId, 'Electrical']
    );

    async function addRequest({ title, status, assignedTo, category = 'Plumbing', createdAt, completedAt, dueAt }) {
      const result = await db.run(
        `INSERT INTO maintenance_requests
          (title, category, building, room, priority, description, status, created_by, assigned_to, created_at, updated_at, due_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [title, category, 'Administration Building', 'Room 101', 'Normal', 'Performance dashboard test request.', status, 1, assignedTo, createdAt, completedAt || createdAt, dueAt]
      );
      createdIds.push(result.lastID);
      if (completedAt) {
        await db.run(
          'INSERT INTO request_updates (request_id, user_id, status, note, created_at) VALUES (?, ?, ?, ?, ?)',
          [result.lastID, assignedTo, 'Resolved', 'Completed for dashboard test.', completedAt]
        );
      }
      return result.lastID;
    }

    try {
      const onTimeId = await addRequest({
        title: 'Technician on-time resolution',
        status: 'Resolved',
        assignedTo: technicianId,
        createdAt,
        completedAt: completionTime,
        dueAt: deadline
      });
      await db.run(
        'INSERT INTO request_feedback (request_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
        [onTimeId, 1, 5, 'Excellent and timely repair.']
      );
      await addRequest({
        title: 'Technician overdue resolution',
        status: 'Resolved',
        assignedTo: technicianId,
        createdAt,
        completedAt: lateCompletion,
        dueAt: deadline
      });
      await addRequest({
        title: 'Technician ongoing request',
        status: 'In Progress',
        assignedTo: technicianId,
        createdAt,
        dueAt: '2099-01-01 00:00:00'
      });
      await addRequest({
        title: 'Technician open request',
        status: 'Open',
        assignedTo: technicianId,
        createdAt,
        dueAt: '2099-01-01 00:00:00'
      });
      await addRequest({
        title: 'Other technician private request',
        status: 'Resolved',
        assignedTo: otherTechnicianId,
        createdAt,
        completedAt: completionTime,
        dueAt: deadline
      });

      const response = await technician.get('/technician/performance');
      expect(response.status).toBe(200);
      expect(response.text).toContain('Performance dashboard');
      expect(response.text).toContain('Technician on-time resolution');
      expect(response.text).toContain('Excellent and timely repair.');
      expect(response.text).not.toContain('Other technician private request');
      expect(response.text).toContain('2 of 4 assigned requests resolved');
      expect(response.text).toMatch(/<span>Ongoing<\/span>[\s\S]*?<strong>1<\/strong>/);
      expect(response.text).toContain('1 of 2 completed requests met their deadline');
      expect(response.text).toContain('50%');
      expect(response.text).toContain('2.0 days');
      expect(response.text).toContain('5.0');
      expect(response.text).toContain('Electrical');
      expect(response.text).toContain('Monthly resolutions');
      const monthLabel = new Intl.DateTimeFormat('en', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
      }).format(completedDate);
      expect(response.text).toContain(`${monthLabel}: 2 completed`);
    } finally {
      for (const id of createdIds) {
        await db.run('DELETE FROM maintenance_requests WHERE id = ?', [id]);
      }
      await db.run('DELETE FROM technician_categories WHERE user_id = ?', [technicianId]);
      await db.run('DELETE FROM users WHERE id = ?', [otherTechnicianId]);
      await db.run('DELETE FROM users WHERE id = ?', [technicianId]);
    }
  });

  it('renders helpful empty states when the technician has no assigned requests', async () => {
    const technicianId = await createTechnician(
      'Empty Performance Technician',
      'empty-performance@gmail.com',
      '80000008'
    );
    try {
      const technician = await loginAs('empty-performance@gmail.com');
      const response = await technician.get('/technician/performance');
      expect(response.status).toBe(200);
      expect(response.text).toContain('No completed requests yet');
      expect(response.text).toContain('No customer reviews yet');
      expect(response.text).toContain('No completed requests with a service deadline yet');
      expect(response.text).toContain('Your completed requests will appear here.');
    } finally {
      await db.run('DELETE FROM users WHERE id = ?', [technicianId]);
    }
  });
});

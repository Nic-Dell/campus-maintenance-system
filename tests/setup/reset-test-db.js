const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const bcrypt = require('bcrypt');

module.exports = async function resetAndSeedTestDatabase() {
  const tempDirectory = path.resolve(os.tmpdir());
  const databasePath = path.resolve(process.env.DB_PATH || '');
  const databaseName = path.basename(databasePath);
  if (
    process.env.DB_DRIVER !== 'sqlite' ||
    path.dirname(databasePath) !== tempDirectory ||
    !databaseName.startsWith('unifix-lab2-') ||
    !databaseName.endsWith('.sqlite')
  ) {
    throw new Error('Refusing to reset a database outside the isolated Lab 2 SQLite test directory.');
  }

  for (const suffix of ['', '-shm', '-wal']) {
    fs.rmSync(`${databasePath}${suffix}`, { force: true });
  }

  const db = require('../../config/db');
  await db.ready;
  try {
    const passwordHash = await bcrypt.hash('test-password', 10);
    const users = [
      [1, 's1@my.edu.ph', 'Ana Sample', '80000001', 'student'],
      [2, 's2@my.edu.ph', 'Marco Sample', '80000002', 'student'],
      [3, 'staff1@gmail.com', 'Liza Sample', '80000003', 'staff'],
      [4, 's3@my.edu.ph', 'Jun Sample', '80000004', 'student'],
      [5, 'admin@campus.test', 'Test Administrator', '80000005', 'admin'],
      [6, 'faculty@my.edu.ph', 'Casey Instructor', '90000006', 'faculty']
    ];
    for (const [id, email, fullName, uniqueId, role] of users) {
      await db.run(
        'INSERT INTO users (id, email, password, full_name, unique_id, role, verification_status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, email, passwordHash, fullName, uniqueId, role, 'Accepted']
      );
    }

    await db.run(
      'INSERT INTO technician_categories (user_id, category) VALUES (?, ?)',
      [3, 'Plumbing']
    );

    const dueAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19);
    const requests = [
      [7, 1, 'Fixture owned by student one', 'scholarship application request details'],
      [12, 2, 'Fixture owned by student two', 'transfer to another school request details']
    ];
    for (const [id, userId, title, description] of requests) {
      await db.run(
        `INSERT INTO maintenance_requests
          (id, title, category, building, room, priority, description, status, created_by, due_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          title,
          'Plumbing',
          'Administration Building',
          'Room 101',
          'Normal',
          description,
          'Open',
          userId,
          dueAt
        ]
      );
      await db.run(
        'INSERT INTO request_updates (request_id, user_id, status, note) VALUES (?, ?, ?, ?)',
        [id, userId, 'Open', 'Seeded isolated test request.']
      );
    }
  } finally {
    await db.close();
  }

  return async function removeTestDatabase() {
    fs.rmSync(db.uploadsDirectory, { recursive: true, force: true });
    for (const suffix of ['', '-shm', '-wal']) {
      fs.rmSync(`${databasePath}${suffix}`, { force: true });
    }
  };
};

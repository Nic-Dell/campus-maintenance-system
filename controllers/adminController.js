const db = require('../config/db');
const analytics = require('../models/adminAnalytics');
const PDFDocument = require('pdfkit');
const { removeImages } = require('../middleware/imageUploads');

const VERIFICATION_STATUSES = ['Verifying', 'Accepted', 'Rejected'];
const USER_FILTERS = {
  instructor: 'faculty',
  student: 'student',
  staff: 'staff'
};

exports.getVerifications = async (req, res) => {
  await db.ready;
  const accounts = await db.all(
    `SELECT id, full_name, email, unique_id, role, verification_status, created_at
     FROM users
     WHERE role = 'staff'
     ORDER BY CASE verification_status
       WHEN 'Pending' THEN 0
       WHEN 'Verifying' THEN 1
       WHEN 'Accepted' THEN 2
       ELSE 3
     END, created_at DESC`
  );
  return res.render('admin-verifications', { accounts });
};

exports.postVerification = async (req, res) => {
  const userId = typeof req.params.id === 'string' && /^\d+$/.test(req.params.id)
    ? Number(req.params.id)
    : 0;
  const status = typeof req.body.status === 'string' ? req.body.status : '';
  if (!userId || !VERIFICATION_STATUSES.includes(status)) {
    return res.status(400).render('error', {
      title: 'Invalid verification update',
      message: 'Choose a valid account and verification status.'
    });
  }

  await db.ready;
  const account = await db.get(
    "SELECT id, unique_id, verification_status FROM users WHERE id = ? AND role = 'staff'",
    [userId]
  );
  if (!account) {
    return res.status(404).render('error', {
      title: 'Account not found',
      message: 'That technician account does not exist or cannot be reviewed here.'
    });
  }
  if (status === 'Accepted' && !/^\d{4,32}$/.test(account.unique_id || '')) {
    req.session.notice = {
      type: 'danger',
      message: 'This older account has no campus ID on file. Ask the person to register again with their campus ID before accepting it.'
    };
    return res.redirect('/admin/verifications');
  }

  if (account.verification_status !== status) {
    await db.run(
      "UPDATE users SET verification_status = ? WHERE id = ? AND role = 'staff'",
      [status, userId]
    );
  }
  req.session.notice = {
    type: 'success',
    message: `Account verification status is now ${status.toLowerCase()}.`
  };
  return res.redirect('/admin/verifications');
};

exports.getUsers = async (req, res) => {
  await db.ready;
  const filter = typeof req.query.role === 'string' && Object.hasOwn(USER_FILTERS, req.query.role)
    ? req.query.role
    : '';
  const search = typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 100) : '';
  const conditions = ["role != 'admin'"];
  const params = [];
  if (filter) {
    conditions.push('role = ?');
    params.push(USER_FILTERS[filter]);
  }
  if (search) {
    conditions.push('(full_name LIKE ? OR email LIKE ? OR unique_id LIKE ?)');
    const term = `%${search}%`;
    params.push(term, term, term);
  }
  const users = await db.all(
    `SELECT id, full_name, email, unique_id, role, verification_status, created_at
     FROM users
     WHERE ${conditions.join(' AND ')}
     ORDER BY created_at DESC, full_name`,
    params
  );
  return res.render('admin-users', { title: 'User', users, filter, search });
};

exports.deleteUser = async (req, res) => {
  const userId = typeof req.params.id === 'string' && /^\d+$/.test(req.params.id)
    ? Number(req.params.id)
    : 0;
  if (!userId) {
    return res.status(400).render('error', {
      title: 'Invalid account',
      message: 'Choose a valid user account to delete.'
    });
  }

  await db.ready;
  const removedImages = await db.transaction(async (tx) => {
    const account = await tx.get(
      "SELECT id, profile_image FROM users WHERE id = ? AND role != 'admin'",
      [userId]
    );
    if (!account) return null;

    const ownedRequests = await tx.all(
      'SELECT id, report_image, before_image, after_image FROM maintenance_requests WHERE created_by = ?',
      [userId]
    );
    const requestIds = ownedRequests.map((request) => request.id);
    for (const requestId of requestIds) {
      await tx.run('DELETE FROM request_updates WHERE request_id = ?', [requestId]);
      await tx.run('DELETE FROM request_feedback WHERE request_id = ?', [requestId]);
    }
    await tx.run('DELETE FROM request_updates WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM request_feedback WHERE user_id = ?', [userId]);
    await tx.run('DELETE FROM maintenance_requests WHERE created_by = ?', [userId]);
    await tx.run('UPDATE maintenance_requests SET assigned_to = NULL WHERE assigned_to = ?', [userId]);
    await tx.run('DELETE FROM users WHERE id = ?', [userId]);

    return [
      account.profile_image,
      ...ownedRequests.flatMap((request) => [
        request.report_image,
        request.before_image,
        request.after_image
      ])
    ];
  });
  if (!removedImages) {
    return res.status(404).render('error', {
      title: 'Account not found',
      message: 'That user account does not exist or cannot be deleted here.'
    });
  }
  await removeImages(removedImages);
  req.session.notice = { type: 'success', message: 'The user account was permanently deleted.' };
  return res.redirect('/admin/users');
};

exports.getAnalytics = async (req, res) => {
  const reports = await analytics.getAnalytics();
  return res.render('admin-analytics', { ...reports, currentPage: 'admin-analytics' });
};

function csvCell(value) {
  const text = value == null ? '' : String(value);
  const safeText = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

exports.exportCsv = async (req, res) => {
  const rows = await analytics.getReportRows();
  const columns = [
    ['Request ID', 'id'],
    ['Title', 'title'],
    ['Category', 'category'],
    ['Building', 'building'],
    ['Room', 'room'],
    ['Priority', 'priority'],
    ['Status', 'status'],
    ['Reporter', 'reporter_name'],
    ['Assigned Technician', 'technician_name'],
    ['Created At', 'created_at'],
    ['Service Target', 'due_at'],
    ['Last Updated', 'updated_at'],
    ['Rating', 'rating'],
    ['Feedback', 'feedback']
  ];
  const csv = [
    columns.map(([label]) => csvCell(label)).join(','),
    ...rows.map((row) => columns.map(([, field]) => csvCell(row[field])).join(','))
  ].join('\r\n');
  res.set({
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': 'attachment; filename="unifix-requests.csv"',
    'Cache-Control': 'no-store'
  });
  return res.send(`\uFEFF${csv}`);
};

exports.exportPdf = async (req, res, next) => {
  const [reports, rows] = await Promise.all([
    analytics.getAnalytics(),
    analytics.getReportRows()
  ]);
  const document = new PDFDocument({ margin: 44, size: 'A4', layout: 'landscape' });
  document.on('error', next);
  res.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'attachment; filename="unifix-analytics.pdf"',
    'Cache-Control': 'no-store'
  });
  document.pipe(res);
  document.fontSize(20).fillColor('#173b5e').text('UniFix - Analytics Report');
  document.moveDown(0.4);
  document.fontSize(10).fillColor('#34465a')
    .text(`Generated ${new Date().toLocaleString()}`)
    .text(`Requests: ${reports.summary.total}   Open: ${reports.summary.open}   In progress: ${reports.summary.in_progress}   Resolved: ${reports.summary.resolved}`)
    .text(`User ratings: ${reports.summary.feedback_count}   Average rating: ${Number(reports.summary.average_rating).toFixed(2)} / 5`);
  document.moveDown();
  document.fontSize(13).fillColor('#173b5e').text('Requests');
  document.moveDown(0.35);

  const columns = [
    { label: 'ID', width: 30, key: 'id' },
    { label: 'Priority', width: 45, key: 'priority' },
    { label: 'Status', width: 53, key: 'status' },
    { label: 'Category', width: 58, key: 'category' },
    { label: 'Location', width: 130, key: 'building' },
    { label: 'Title', width: 150, key: 'title' },
    { label: 'Technician', width: 85, key: 'technician_name' },
    { label: 'Rating', width: 35, key: 'rating' },
    { label: 'Feedback', width: 160, key: 'feedback' }
  ];
  const startX = document.x;
  const tableWidth = columns.reduce((total, column) => total + column.width, 0);
  const rowHeight = 24;
  const drawHeader = () => {
    const y = document.y;
    document.rect(startX, y, tableWidth, 20).fill('#eaf0f5');
    document.fillColor('#173b5e').fontSize(8);
    let x = startX;
    for (const column of columns) {
      document.text(column.label, x + 3, y + 6, { width: column.width - 6, lineBreak: false });
      x += column.width;
    }
    document.y = y + 24;
  };
  drawHeader();
  document.fontSize(7).fillColor('#273747');
  for (const row of rows) {
    if (document.y + rowHeight > document.page.height - document.page.margins.bottom) {
      document.addPage();
      drawHeader();
      document.fontSize(7).fillColor('#273747');
    }
    const y = document.y;
    let x = startX;
    for (const column of columns) {
      const value = row[column.key] == null ? '-' : String(row[column.key]);
      const printableValue = value.replace(/[\r\n]+/g, ' ').replace(/[^\x20-\x7E]/g, '?');
      document.text(printableValue, x + 3, y + 5, {
        width: column.width - 6,
        height: rowHeight - 6,
        ellipsis: true,
        lineBreak: false
      });
      x += column.width;
    }
    document.moveTo(startX, y + rowHeight).lineTo(x, y + rowHeight)
      .strokeColor('#e2e7ec').lineWidth(0.4).stroke();
    document.y = y + rowHeight;
  }
  document.end();
};

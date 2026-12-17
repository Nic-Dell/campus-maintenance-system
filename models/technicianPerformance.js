const db = require('../config/db');

function monthStart(date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-01 00:00:00`;
}

async function getTechnicianPerformance(technicianId, now = new Date()) {
  const resolutionHours = db.driver === 'mysql'
    ? 'TIMESTAMPDIFF(SECOND, r.created_at, completion.completed_at) / 3600'
    : '(julianday(completion.completed_at) - julianday(r.created_at)) * 24';

  const summary = await db.get(
    `SELECT COUNT(*) AS total,
            COALESCE(SUM(CASE WHEN r.status = 'Resolved' THEN 1 ELSE 0 END), 0) AS completed,
            COALESCE(SUM(CASE WHEN r.status = 'Open' THEN 1 ELSE 0 END), 0) AS pending,
            COALESCE(SUM(CASE WHEN r.status = 'In Progress' THEN 1 ELSE 0 END), 0) AS ongoing,
            COALESCE(AVG(CASE
              WHEN r.status = 'Resolved' AND completion.completed_at IS NOT NULL
              THEN ${resolutionHours}
            END), 0) AS average_resolution_hours,
            COALESCE(AVG(feedback.rating), 0) AS average_rating,
            COUNT(feedback.rating) AS rating_count,
            COALESCE(SUM(CASE
              WHEN r.status = 'Resolved' AND r.due_at IS NOT NULL
                AND completion.completed_at <= r.due_at THEN 1
              ELSE 0
            END), 0) AS completed_on_time,
            COALESCE(SUM(CASE
              WHEN r.status = 'Resolved' AND r.due_at IS NOT NULL THEN 1
              ELSE 0
            END), 0) AS sla_eligible
       FROM maintenance_requests r
       LEFT JOIN (
         SELECT request_id, MAX(created_at) AS completed_at
           FROM request_updates
          WHERE status = 'Resolved'
          GROUP BY request_id
       ) completion ON completion.request_id = r.id
       LEFT JOIN request_feedback feedback
         ON feedback.request_id = r.id AND r.status = 'Resolved'
      WHERE r.assigned_to = ?`,
    [technicianId]
  );

  const total = Number(summary.total);
  const completed = Number(summary.completed);
  const slaEligible = Number(summary.sla_eligible);
  const completedOnTime = Number(summary.completed_on_time);
  const metrics = {
    total,
    completed,
    pending: Number(summary.pending),
    ongoing: Number(summary.ongoing),
    completionRate: total ? Math.round((completed / total) * 100) : 0,
    averageResolutionHours: Number(summary.average_resolution_hours),
    averageRating: Number(summary.average_rating),
    ratingCount: Number(summary.rating_count),
    completedOnTime,
    slaEligible,
    slaRate: slaEligible ? Math.round((completedOnTime / slaEligible) * 100) : 0
  };

  const months = [];
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));
  for (let offset = 0; offset < 6; offset += 1) {
    const month = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + offset, 1));
    months.push({
      key: `${month.getUTCFullYear()}-${String(month.getUTCMonth() + 1).padStart(2, '0')}`,
      label: new Intl.DateTimeFormat('en', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
      }).format(month),
      count: 0
    });
  }
  const monthExpression = db.driver === 'mysql'
    ? "DATE_FORMAT(completion.completed_at, '%Y-%m')"
    : "strftime('%Y-%m', completion.completed_at)";
  const monthlyRows = await db.all(
    `SELECT ${monthExpression} AS month, COUNT(*) AS count
       FROM maintenance_requests r
       JOIN (
         SELECT request_id, MAX(created_at) AS completed_at
           FROM request_updates
          WHERE status = 'Resolved'
          GROUP BY request_id
       ) completion ON completion.request_id = r.id
      WHERE r.assigned_to = ? AND r.status = 'Resolved'
        AND completion.completed_at >= ?
      GROUP BY month
      ORDER BY month`,
    [technicianId, monthStart(start)]
  );
  const monthlyCounts = new Map(monthlyRows.map((row) => [row.month, Number(row.count)]));
  for (const month of months) month.count = monthlyCounts.get(month.key) || 0;

  const specialties = await db.all(
    `SELECT tc.category, COUNT(r.id) AS total,
            COALESCE(SUM(CASE WHEN r.status = 'Resolved' THEN 1 ELSE 0 END), 0) AS completed
       FROM technician_categories tc
       LEFT JOIN maintenance_requests r
         ON r.assigned_to = tc.user_id AND r.category = tc.category
      WHERE tc.user_id = ?
      GROUP BY tc.category
      ORDER BY tc.category`,
    [technicianId]
  );

  const recent = await db.all(
    `SELECT r.id, r.title, r.category, r.building, r.room, r.status,
            completion.completed_at, feedback.rating, feedback.comment
       FROM maintenance_requests r
       JOIN (
         SELECT request_id, MAX(created_at) AS completed_at
           FROM request_updates
          WHERE status = 'Resolved'
          GROUP BY request_id
       ) completion ON completion.request_id = r.id
       LEFT JOIN request_feedback feedback ON feedback.request_id = r.id
      WHERE r.assigned_to = ? AND r.status = 'Resolved'
      ORDER BY completion.completed_at DESC, r.id DESC
      LIMIT 5`,
    [technicianId]
  );

  const overdue = await db.get(
    `SELECT COUNT(*) AS count
       FROM maintenance_requests
      WHERE assigned_to = ? AND status != 'Resolved'
        AND due_at <= datetime('now')`,
    [technicianId]
  );

  return {
    metrics,
    months,
    specialties: specialties.map((row) => ({
      category: row.category,
      total: Number(row.total),
      completed: Number(row.completed)
    })),
    recent,
    overdue: Number(overdue.count)
  };
}

module.exports = { getTechnicianPerformance };

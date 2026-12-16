const technicianPerformance = require('../models/technicianPerformance');

exports.getDashboard = async (req, res) => {
  const performance = await technicianPerformance.getTechnicianPerformance(req.session.user.id);
  return res.render('technician-performance', {
    performance,
    title: 'Technician performance'
  });
};

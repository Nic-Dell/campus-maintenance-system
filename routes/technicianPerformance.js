const express = require('express');
const technicianPerformanceController = require('../controllers/technicianPerformanceController');
const { hasRole } = require('../middleware/auth');

const router = express.Router();

router.get(
  '/technician/performance',
  hasRole(['staff']),
  technicianPerformanceController.getDashboard
);

module.exports = router;

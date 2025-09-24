const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/ReportController');
const { validate, schemas } = require('../middlewares/validation');

// POST /api/reports/visits - Generate visits report for a date range
router.post('/visits', validate(schemas.visitReport), ReportController.generateVisitReport);

module.exports = router;
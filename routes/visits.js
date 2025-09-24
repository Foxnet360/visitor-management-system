const express = require('express');
const router = express.Router();
const VisitController = require('../controllers/VisitController');
const { validate, schemas } = require('../middlewares/validation');

// POST /api/visits/check-in - Check in a visitor
router.post('/check-in', validate(schemas.checkIn), VisitController.checkIn);

// PUT /api/visits/check-out/:logId - Check out a visitor
router.put('/check-out/:logId', VisitController.checkOut);

// GET /api/visits/active - Get all active visits with visitor details
router.get('/active', VisitController.getActive);

module.exports = router;
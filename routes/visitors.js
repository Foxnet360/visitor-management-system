const express = require('express');
const router = express.Router();
const VisitorController = require('../controllers/VisitorController');
const { validate, schemas } = require('../middlewares/validation');

// POST /api/visitors - Create a new visitor
router.post('/', validate(schemas.createVisitor), VisitorController.create);

// GET /api/visitors - Get all visitors
router.get('/', VisitorController.getAll);

// GET /api/visitors/:idNumber - Get visitor by ID
router.get('/:idNumber', VisitorController.getById);

// PUT /api/visitors/:id - Update visitor
router.put('/:id', validate(schemas.updateVisitor), VisitorController.update);

// DELETE /api/visitors/:id - Delete visitor
router.delete('/:id', VisitorController.delete);

module.exports = router;
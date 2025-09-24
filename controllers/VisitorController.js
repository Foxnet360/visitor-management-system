const Visitor = require('../models/Visitor');
const logger = require('../middlewares/logger');

class VisitorController {
  static async create(req, res, next) {
    try {
      const visitor = await Visitor.create(req.body);
      logger.info(`Visitor created: ${visitor.id}`);
      res.status(201).json({ id: visitor.id, message: 'Visitor created successfully' });
    } catch (error) {
      logger.error(`Error creating visitor: ${error.message}`);
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const visitors = await Visitor.findAll();
      res.json(visitors);
    } catch (error) {
      logger.error(`Error fetching visitors: ${error.message}`);
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const visitor = await Visitor.findById(req.params.idNumber);
      res.json(visitor);
    } catch (error) {
      logger.error(`Error fetching visitor ${req.params.idNumber}: ${error.message}`);
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const visitor = await Visitor.update(req.params.id, req.body);
      logger.info(`Visitor updated: ${visitor.id}`);
      res.json({ message: 'Visitor updated successfully' });
    } catch (error) {
      logger.error(`Error updating visitor ${req.params.id}: ${error.message}`);
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      await Visitor.delete(req.params.id);
      logger.info(`Visitor deleted: ${req.params.id}`);
      res.json({ message: 'Visitor deleted successfully' });
    } catch (error) {
      logger.error(`Error deleting visitor ${req.params.id}: ${error.message}`);
      next(error);
    }
  }
}

module.exports = VisitorController;
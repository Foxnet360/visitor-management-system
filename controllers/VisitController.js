const Visit = require('../models/Visit');
const logger = require('../middlewares/logger');

class VisitController {
  static async checkIn(req, res, next) {
    try {
      const visit = await Visit.checkIn(req.body);
      logger.info(`Check-in successful: ${visit.id}`);
      res.status(201).json({ id: visit.id, message: 'Check-in successful' });
    } catch (error) {
      logger.error(`Error during check-in: ${error.message}`);
      next(error);
    }
  }

  static async checkOut(req, res, next) {
    try {
      await Visit.checkOut(req.params.logId);
      logger.info(`Check-out successful: ${req.params.logId}`);
      res.json({ message: 'Check-out successful' });
    } catch (error) {
      logger.error(`Error during check-out ${req.params.logId}: ${error.message}`);
      next(error);
    }
  }

  static async getActive(req, res, next) {
    try {
      const activeVisits = await Visit.findActive();
      res.json(activeVisits);
    } catch (error) {
      logger.error(`Error fetching active visits: ${error.message}`);
      next(error);
    }
  }
}

module.exports = VisitController;
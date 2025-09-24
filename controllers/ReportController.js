const Report = require('../models/Report');
const logger = require('../middlewares/logger');

class ReportController {
  static async generateVisitReport(req, res, next) {
    try {
      const { start_date, end_date } = req.body;
      const report = await Report.generateVisitReport(start_date, end_date);
      logger.info(`Visit report generated for ${start_date} to ${end_date}`);
      res.json(report);
    } catch (error) {
      logger.error(`Error generating visit report: ${error.message}`);
      next(error);
    }
  }
}

module.exports = ReportController;
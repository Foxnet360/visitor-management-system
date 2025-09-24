const pool = require('../config/db');

class Report {
  static async generateVisitReport(startDate, endDate) {
    const query = `
      SELECT vl.id, vl.visitor_id, vl.check_in_time, vl.check_out_time, vl.purpose,
             v.name, v.email, v.phone, v.company
      FROM visit_logs vl
      JOIN visitors v ON vl.visitor_id = v.id
      WHERE DATE(vl.check_in_time) BETWEEN ? AND ?
      ORDER BY vl.check_in_time DESC
    `;

    const [rows] = await pool.execute(query, [startDate, endDate]);

    return {
      report: rows,
      total_visits: rows.length,
      date_range: { start_date: startDate, end_date: endDate }
    };
  }
}

module.exports = Report;
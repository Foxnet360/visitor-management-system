const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// POST /api/reports/visits - Generate visits report for a date range
router.post('/visits', async (req, res) => {
  try {
    const { start_date, end_date } = req.body;

    // Basic validation: start_date and end_date are required
    if (!start_date || !end_date) {
      return res.status(400).json({ error: 'Start date and end date are required (format: YYYY-MM-DD)' });
    }

    // Query visits within the date range
    const query = `
      SELECT vl.id, vl.visitor_id, vl.check_in_time, vl.check_out_time, vl.purpose,
             v.name, v.email, v.phone, v.company
      FROM visit_logs vl
      JOIN visitors v ON vl.visitor_id = v.id
      WHERE DATE(vl.check_in_time) BETWEEN ? AND ?
      ORDER BY vl.check_in_time DESC
    `;

    const [rows] = await pool.execute(query, [start_date, end_date]);

    // Return report with total count
    res.json({
      report: rows,
      total_visits: rows.length,
      date_range: { start_date, end_date }
    });
  } catch (error) {
    console.error('Error generating visits report:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
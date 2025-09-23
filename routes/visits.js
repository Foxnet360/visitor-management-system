const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// POST /api/visits/check-in - Check in a visitor
router.post('/check-in', async (req, res) => {
  try {
    const { visitor_id, purpose } = req.body;

    // Basic validation: visitor_id is required
    if (!visitor_id) {
      return res.status(400).json({ error: 'Visitor ID is required' });
    }

    // Check if visitor exists
    const [visitor] = await pool.execute('SELECT id FROM visitors WHERE id = ?', [visitor_id]);
    if (visitor.length === 0) {
      return res.status(404).json({ error: 'Visitor not found' });
    }

    // Check if visitor already has an active visit (no check-out)
    const [active] = await pool.execute('SELECT id FROM visit_logs WHERE visitor_id = ? AND check_out_time IS NULL', [visitor_id]);
    if (active.length > 0) {
      return res.status(409).json({ error: 'Visitor already has an active visit' });
    }

    // Insert new visit log
    const [result] = await pool.execute(
      'INSERT INTO visit_logs (visitor_id, purpose) VALUES (?, ?)',
      [visitor_id, purpose || null]
    );

    res.status(201).json({ id: result.insertId, message: 'Check-in successful' });
  } catch (error) {
    console.error('Error during check-in:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/visits/check-out/:logId - Check out a visitor
router.put('/check-out/:logId', async (req, res) => {
  try {
    const { logId } = req.params;

    // Update only if check_out_time is null (active visit)
    const [result] = await pool.execute(
      'UPDATE visit_logs SET check_out_time = NOW() WHERE id = ? AND check_out_time IS NULL',
      [logId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Active visit not found' });
    }

    res.json({ message: 'Check-out successful' });
  } catch (error) {
    console.error('Error during check-out:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/visits/active - Get all active visits with visitor details
router.get('/active', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT vl.id, vl.visitor_id, vl.check_in_time, vl.purpose,
             v.name, v.email, v.phone, v.company
      FROM visit_logs vl
      JOIN visitors v ON vl.visitor_id = v.id
      WHERE vl.check_out_time IS NULL
      ORDER BY vl.check_in_time DESC
    `);

    res.json(rows);
  } catch (error) {
    console.error('Error fetching active visits:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
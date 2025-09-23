const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// POST /api/visitors - Create a new visitor
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;

    // Basic validation: name and email are required
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    // Check if email already exists
    const [existing] = await pool.execute('SELECT id FROM visitors WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    // Insert new visitor
    const [result] = await pool.execute(
      'INSERT INTO visitors (name, email, phone, company) VALUES (?, ?, ?, ?)',
      [name, email, phone || null, company || null]
    );

    res.status(201).json({ id: result.insertId, message: 'Visitor created successfully' });
  } catch (error) {
    console.error('Error creating visitor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/visitors - Get all visitors
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM visitors ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching visitors:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/visitors/:idNumber - Get visitor by ID (assuming idNumber refers to the visitor's ID)
router.get('/:idNumber', async (req, res) => {
  try {
    const { idNumber } = req.params;
    const [rows] = await pool.execute('SELECT * FROM visitors WHERE id = ?', [idNumber]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Visitor not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching visitor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// PUT /api/visitors/:id - Update visitor
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company } = req.body;

    // Basic validation: name and email are required
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    // Check if email exists for another visitor
    const [existing] = await pool.execute('SELECT id FROM visitors WHERE email = ? AND id != ?', [email, id]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already exists' });
    }

    // Update visitor
    const [result] = await pool.execute(
      'UPDATE visitors SET name = ?, email = ?, phone = ?, company = ? WHERE id = ?',
      [name, email, phone || null, company || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Visitor not found' });
    }

    res.json({ message: 'Visitor updated successfully' });
  } catch (error) {
    console.error('Error updating visitor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// DELETE /api/visitors/:id - Delete visitor
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.execute('DELETE FROM visitors WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Visitor not found' });
    }

    res.json({ message: 'Visitor deleted successfully' });
  } catch (error) {
    console.error('Error deleting visitor:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
const pool = require('../config/db');
const { ConflictError, NotFoundError } = require('../errors');

class Visitor {
  static async create(visitorData) {
    const { name, email, phone, company } = visitorData;

    // Check if email already exists
    const [existing] = await pool.execute('SELECT id FROM visitors WHERE email = ?', [email]);
    if (existing.length > 0) {
      throw new ConflictError('Email already exists');
    }

    // Insert new visitor
    const [result] = await pool.execute(
      'INSERT INTO visitors (name, email, phone, company) VALUES (?, ?, ?, ?)',
      [name, email, phone || null, company || null]
    );

    return { id: result.insertId, ...visitorData };
  }

  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM visitors ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM visitors WHERE id = ?', [id]);
    if (rows.length === 0) {
      throw new NotFoundError('Visitor not found');
    }
    return rows[0];
  }

  static async update(id, visitorData) {
    const { name, email, phone, company } = visitorData;

    // Check if email exists for another visitor
    const [existing] = await pool.execute('SELECT id FROM visitors WHERE email = ? AND id != ?', [email, id]);
    if (existing.length > 0) {
      throw new ConflictError('Email already exists');
    }

    // Update visitor
    const [result] = await pool.execute(
      'UPDATE visitors SET name = ?, email = ?, phone = ?, company = ? WHERE id = ?',
      [name, email, phone || null, company || null, id]
    );

    if (result.affectedRows === 0) {
      throw new NotFoundError('Visitor not found');
    }

    return { id, ...visitorData };
  }

  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM visitors WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      throw new NotFoundError('Visitor not found');
    }
    return true;
  }
}

module.exports = Visitor;
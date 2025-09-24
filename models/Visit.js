const pool = require('../config/db');
const { NotFoundError, ConflictError } = require('../errors');

class Visit {
  static async checkIn(visitData) {
    const { visitor_id, purpose } = visitData;

    // Check if visitor exists
    const [visitor] = await pool.execute('SELECT id FROM visitors WHERE id = ?', [visitor_id]);
    if (visitor.length === 0) {
      throw new NotFoundError('Visitor not found');
    }

    // Check if visitor already has an active visit
    const [active] = await pool.execute('SELECT id FROM visit_logs WHERE visitor_id = ? AND check_out_time IS NULL', [visitor_id]);
    if (active.length > 0) {
      throw new ConflictError('Visitor already has an active visit');
    }

    // Insert new visit log
    const [result] = await pool.execute(
      'INSERT INTO visit_logs (visitor_id, purpose) VALUES (?, ?)',
      [visitor_id, purpose || null]
    );

    return { id: result.insertId, visitor_id, purpose };
  }

  static async checkOut(logId) {
    // Update only if check_out_time is null (active visit)
    const [result] = await pool.execute(
      'UPDATE visit_logs SET check_out_time = NOW() WHERE id = ? AND check_out_time IS NULL',
      [logId]
    );

    if (result.affectedRows === 0) {
      throw new NotFoundError('Active visit not found');
    }

    return true;
  }

  static async findActive() {
    const [rows] = await pool.execute(`
      SELECT vl.id, vl.visitor_id, vl.check_in_time, vl.purpose,
             v.name, v.email, v.phone, v.company
      FROM visit_logs vl
      JOIN visitors v ON vl.visitor_id = v.id
      WHERE vl.check_out_time IS NULL
      ORDER BY vl.check_in_time DESC
    `);

    return rows;
  }
}

module.exports = Visit;
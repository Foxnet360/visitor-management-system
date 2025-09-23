const mysql = require('mysql2/promise');

// Create a connection pool for MySQL database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Update with your MySQL password if set
  database: 'visitor_management', // Ensure this database exists and tables are created using setup.sql
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
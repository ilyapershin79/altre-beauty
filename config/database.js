const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'pershin79_db',
  password: process.env.DB_PASSWORD || 'ilkus_0142008',
  database: process.env.DB_NAME || 'pershin79_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
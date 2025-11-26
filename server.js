const express = require('express');
const mysql = require('mysql2/promise'); // Use mysql2/promise for async/await

const app = express();
const PORT = 80;

// CORS Middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); // Allow all origins for now
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// Handle OPTIONS requests for CORS preflight
/*app.options('*', (req, res) => {
  res.sendStatus(200);
});*/

// Database connection pool
const pool = mysql.createPool({
  host: 'localhost', // Assuming database is on the same host
  user: 'data-backend',
  password: 'EwUrk9Q46',
  database: 'nsapool',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// GET /user endpoint
app.get('/user', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM users');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

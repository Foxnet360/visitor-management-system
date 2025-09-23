const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Initialize Express app
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Enable CORS for cross-origin requests
app.use(bodyParser.json()); // Parse JSON request bodies

// API Routes
// Visitor routes
app.use('/api/visitors', require('./routes/visitors'));
// Visit routes
app.use('/api/visits', require('./routes/visits'));
// Report routes
app.use('/api/reports', require('./routes/reports'));

// Basic health check endpoint
app.get('/', (req, res) => {
  res.send('Visitor Management System API is running');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app; // For testing purposes
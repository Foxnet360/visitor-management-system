require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const logger = require('./middlewares/logger');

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

const errorHandler = require('./middlewares/errorHandler');

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(port, () => {
  logger.info(`Server running on port ${port}`);
});

module.exports = app; // For testing purposes
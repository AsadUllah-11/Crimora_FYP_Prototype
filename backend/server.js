const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Import routes
const firRoutes = require('./routes/firRoutes');
const areasRoutes = require('./routes/areasRoutes');

// Use routes
app.use('/api/firs', firRoutes);
app.use('/api/areas', areasRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Crimora Backend running on http://localhost:${PORT}`);
});

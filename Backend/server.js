require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'API running' });
});

// Authentication routes (prepared for future implementation)
app.use('/api/auth', require('./routes/authRoutes'));

// Todo routes (existing)
app.use('/api/todos', require('./routes/todoRoutes'));

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'FocusFlow API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

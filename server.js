require("dotenv").config();
// ==============================
// IMPORTS
// ==============================
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// ==============================
// APP INITIALIZATION
// ==============================
const app = express();

// ==============================
// GLOBAL MIDDLEWARE
// ==============================

// Enable CORS
app.use(cors());

// Parse JSON requests
app.use(express.json());

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// ==============================
// ROUTES IMPORT
// ==============================
const postRoutes = require('./src/routes/postRoutes');
const authRoutes = require('./src/routes/authRoutes');
const commentRoutes = require('./src/routes/commentRoutes');

// ==============================
// ROUTES MOUNTING
// ==============================
app.use('/api/posts', postRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/comments', commentRoutes);

// ==============================
// HEALTH CHECK ROUTE
// ==============================
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog API is running successfully 🚀',
    timestamp: new Date().toISOString()
  });
});

// ==============================
// 404 NOT FOUND HANDLER
// ==============================
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// ==============================
// GLOBAL ERROR HANDLER
// ==============================
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ==============================
// SERVER START
// ==============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

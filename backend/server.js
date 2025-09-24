// (Backend/config/mongoose.js) or (server.js) - consolidated

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRouter = require('./routes/user'); // Import the user routes

// Create Express app
const app = express();

// Middleware
app.use(express.json()); // Parse incoming JSON requests
app.use(cors()); // Enable CORS for all origins

// --------------------
// MongoDB setup
// --------------------
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/grovemedics';
const PORT = process.env.PORT || 3000;
// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,  // Use the new URL parser (recommended by mongoose)
  useUnifiedTopology: true, // Use the new connection logic (recommended)
})
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// --------------------
// Routes
// --------------------

// Health check route for API sanity test
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// User-related routes (mounted on /api/users)
app.use('/api/users', userRouter);

// --------------------
// Start server
// --------------------
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

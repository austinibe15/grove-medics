// Backend/config/mongoose.js
const mongoose = require('mongoose');

const connectMongo = async () => {
  try {
    // Get the URI from the environment variable (or default to a local database)
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/grovemedics';

    // Connect to MongoDB using the URI
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1); // Ensures the app stops if DB connection fails
  }
};

module.exports = { connectMongo };

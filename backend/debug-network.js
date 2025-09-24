// debug-network.js
// A drop-in diagnostic script to verify MongoDB Atlas connectivity using MONGODB_URI
// It prints stage-by-stage logs to help pinpoint auth vs network issues.

require('dotenv').config({ path: __dirname + '/.env' }); // load from backend/.env if run from backend directory
// If you run from another location, adjust path to the actual .env or remove path option.

const { MongoClient } = require('mongodb');

// Read URI from environment
const MONGODB_URI = process.env.MONGODB_URI;

// Optional: a hard-coded fallback (comment out if not desired)
const FALLBACK_URI = "mongodb+srv://grovemedics-user:Advance10%3F@grovemedics.m8ikng3.mongodb.net/grovemedics?retryWrites=true&w=majority&appName=Grovemedics";

async function testConnection(uri) {
  console.log("Starting MongoDB connection test...");
  console.log("Using URI:", uri ? uri.replace(/:([^:@]+)@/g, ':***@') : 'undefined'); // mask password for logs

  const client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  try {
    console.log("Connecting to MongoDB Atlas...");
    await client.connect();
    console.log("Connected to MongoDB Atlas.");

    // Optional quick command to verify access
    // Use the grovemedics database if you provided one in the URI
    const adminDbName = client.db().databaseName;
    console.log("Database specified in URI (or default):", adminDbName || '(none)');

    // Ping the server to confirm
    const admin = client.db().admin();
    const ping = await admin.ping();
    console.log("Ping result:", ping);

    console.log("Authentication and connection appear healthy.");
  } catch (err) {
    console.error("Error during MongoDB connection test:");
    // Print a helpful snippet with common fields
    if (err.name) console.error("Error name:", err.name);
    if (err.message) console.error("Error message:", err.message);
    if (err.stack) console.error("Stack:", err.stack);
  } finally {
    await client?.close();
    console.log("Connection closed.");
  }
}

// Prefer environment URI if present
if (MONGODB_URI && MONGODB_URI.trim() !== '') {
  testConnection(MONGODB_URI).catch((e) => {
    console.error("Unhandled error in testConnection:", e);
  });
} else {
  console.warn("MONGODB_URI not found in environment. Falling back to a default/test URI (if you want to test).");
  // You can uncomment the next line to test with the known-good fallback
  testConnection(FALLBACK_URI).catch((e) => {
    console.error("Unhandled error in testConnection (fallback):", e);
  });
}
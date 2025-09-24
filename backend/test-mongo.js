require('dotenv').config();  
const { MongoClient, ServerApiVersion } = require('mongodb');  

const uri = process.env.MONGODB_URI;  
if (!uri) {  
  console.error('Missing MONGODB_URI in backend/.env');  
  process.exit(1);  
}  

const client = new MongoClient(uri, {  
  serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }  
});  

async function run() {  
  try {  
    await client.connect();  

    // Basic health check  
    await client.db('admin').command({ ping: 1 });  
    console.log('Pinged deployment. Connected to MongoDB!');  

    // Use configurable db/collection with safe defaults  
    const dbName = process.env.DB_NAME || 'grovemedics';  
    const collectionName = process.env.COLLECTION_NAME || 'users';  

    const col = client.db(dbName).collection(collectionName);  

    // Lightweight sample: count documents and fetch one (limit to 1 for safety)  
    const count = await col.countDocuments({});  
    console.log(`Collection ${dbName}.${collectionName} has ${count} document(s).`);  

    const doc = await col.findOne({});  
    if (doc) {  
      const email = doc.email ?? '(no email field)';  
      console.log('Sample document:', { _id: doc._id, email });  
    } else {  
      console.log('No documents found in sample collection.');  
    }  
  } catch (err) {  
    // Distinguish common error classes for better debugging  
    if (err.name === 'MongoNetworkError') {  
      console.error('Network error while connecting to MongoDB:', err.message);  
    } else if (err.name === 'MongoParseError') {  
      console.error('URI parsing error. Check MONGODB_URI in backend/.env:', err.message);  
    } else if (err.name === 'MongoServerError' && err.code === 8000) {  
      console.error('Authentication failed. Check credentials and user permissions.');  
    } else {  
      console.error('MongoDB error:', err);  
    }  
  } finally {  
    await client.close();  
  }  
}

run().catch(console.dir);

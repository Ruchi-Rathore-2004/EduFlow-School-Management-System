const { MongoMemoryServer } = require('mongodb-memory-server');

async function startDB() {
  try {
    console.log("[Local DB] Initializing in-memory MongoDB server...");
    const mongoServer = await MongoMemoryServer.create({
      instance: {
        port: 27017,
        dbName: 'smsproject'
      }
    });
    console.log(`[Local DB] In-memory MongoDB running successfully at ${mongoServer.getUri()}`);
  } catch (err) {
    console.error("[Local DB] Error starting in-memory MongoDB:", err.message);
  }
}

startDB();

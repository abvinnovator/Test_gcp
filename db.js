// db.js - MongoDB connection helper
const { MongoClient } = require("mongodb");

let db = null;

async function connectDB(uri, dbName) {
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  console.log("Connected to MongoDB:", dbName);
  return db;
}

function getDB() {
  if (!db) {
    throw new Error("Database not connected. Call connectDB() first.");
  }
  return db;
}

module.exports = { connectDB, getDB };

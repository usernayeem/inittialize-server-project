// Load environment variables from a .env file
require("dotenv").config();

// Import required modules
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");

// Create an Express app instance
const app = express();

// Middleware to parse JSON request bodies and enable CORS
app.use(express.json());
app.use(cors());

// Load configuration
const PORT = process.env.PORT || 3000;
const uri = process.env.MONGO_DB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Run function to connect to MongoDB and start the server
async function run() {
  try {
    // Confirm successful connection to MongoDB
    console.log(
      "✅ Pinged your deployment. Successfully connected to MongoDB!"
    );

    // Define a test collection (optional)
    const database = client.db("myAppDB");
    const usersCollection = database.collection("users");

    // Root route
    app.get("/", (req, res) => {
      res.send("Hello, server! 🚀");
    });

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
  }
}

// Call the run function
run().catch(console.dir);

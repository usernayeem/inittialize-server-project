// Load environment variables from a .env file
require("dotenv").config();

// Import required modules
const express = require("express");
const cors = require("cors");

// Create an Express app instance
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Define a port number
const PORT = process.env.PORT || 3000;

// Define a simple route
app.get("/", (req, res) => {
  res.send("Hello, server! 🚀");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

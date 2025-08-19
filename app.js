// તમારું API અહીંથી start થાય છે. બધું import થાય છે અહીંથી.

const express = require("express");
const app = express();
const connectDB=require("./db/connect");
require('dotenv').config();

const PORT = process.env.PORT || 3000;

// Import routes
const products_routes = require("./routes/products");

// Root route
app.get("/", (req, res) => {
  res.send("hello I am live");
});

// Middleware to set up routes
app.use("/api/products", products_routes);

// Start the server
const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);
    app.listen(PORT, () => {
      console.log(`${PORT} Yes I am connected`);
    });
  } catch (error) {
    console.log("Error starting server:", error);
  }
};

start();

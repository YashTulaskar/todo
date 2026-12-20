
/*
 * Name: TODO-App-Backend
 * Description: TODO-App-Backend with Node.js, Express, MongoDB
 * Author: Md. Samiur Rahman (Mukul)
 * Version: v1.0.0
 * Date: 14/6/2022
 * Last Modified: 14/6/2022
 * test 123
 */

// Imports modules & dependencies
const express = require("express");
const env = require("dotenv");
const favicon = require("serve-favicon");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

// Imports routes, middleware, and configs
const todos = require("./src/routes/todos.route");
const {
  notFoundRoute,
  errorHandler,
} = require("./src/configs/errorHandler");

const connectDatabase = require("./src/db/connect");

// Loads environment variables from .env file
env.config();

// Initializes Express app
const app = express();

// CORS middleware
app.use(cors());

// Favicon
app.use(favicon(path.join(__dirname, "public", "favicon.ico")));

// Static folder
app.use(express.static(path.join(__dirname, "public")));

// Parse JSON requests
app.use(express.json());

// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Default route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to TODO Node.js application backend.",
  });
});

// Health check
app.get("/health", (req, res) => {
  if (mongoose.connection.readyState === 1) {
    return res.status(200).json({
      status: "healthy",
      database: "connected",
    });
  }

  return res.status(500).json({
    status: "unhealthy",
    database: "disconnected",
  });
});

// TODO API routes
app.use(process.env.APP_API_PREFIX, todos);

// 404 handler
app.use(notFoundRoute);

// Error handler
app.use(errorHandler);

// Start application only after database connection
const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(process.env.APP_PORT, () => {
      console.log(
        "TODO-App backend server running on: " +
        process.env.APP_BASE_URL
      );
    });
  } catch (error) {
    console.error("Failed to start application:", error.message);
    process.exit(1);
  }
};

startServer();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const extensionRoutes = require("./routes/extensionRoutes");
const keywordRoutes = require("./routes/keywordRoutes");
const scraperRoutes = require("./routes/scraperRoutes");
const auditLogRoutes = require("./routes/auditLogRoutes");
const config = require("./config/env");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/extensions", extensionRoutes);
app.use("/api/keywords", keywordRoutes);
app.use("/api/refresh", scraperRoutes);
app.use("/api/audit", auditLogRoutes);

// Basic route
app.get("/", (req, res) => {
  res.send("Browser Extension Monitor API");
});

module.exports = app;

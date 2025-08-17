import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.APP_PORT ?? 8000;

// Basic middleware
app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Test auth route
app.get("/api/auth/test", (req, res) => {
  res.json({ message: "Auth route working!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Test server running at http://localhost:${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/health`);
  console.log(`🔗 Test auth: http://localhost:${PORT}/api/auth/test`);
});

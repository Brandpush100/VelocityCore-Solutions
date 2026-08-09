import express from "express";
import cors from "cors";
import { testConnection } from "./db";
import authRoutes from "./routes/auth";
import opportunityRoutes from "./routes/opportunities";
import adminRoutes from "./routes/admin";
import paymentRoutes from "./routes/payments";

const app = express();
const PORT = parseInt(process.env.API_PORT || "3001", 10);

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payments", paymentRoutes);

// Start server
async function start() {
  console.log("Testing Supabase connection...");
  await testConnection();

  app.listen(PORT, () => {
    console.log(`BOI API server running on port ${PORT}`);
  });
}

start();

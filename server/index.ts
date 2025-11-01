import express from "express";
import cors from "cors";
import { config } from "dotenv";
import { handleDemo } from "./routes/demo";
import contactRouter from "./routes/contact";
import visitRouter from "./routes/visit";

// Load environment variables
config();

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);
  // Contact route
  app.use('/api', contactRouter);
  // Visit tracking route
  app.use('/api', visitRouter);

  return app;
}

import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { listWorks, getWorkBySlug, createWork, deleteWork } from "./routes/works";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Works API
  app.get("/api/works", listWorks);
  app.get("/api/works/:slug", getWorkBySlug);
  app.post("/api/works", createWork);
  app.delete("/api/works/:id", deleteWork);

  return app;
}

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import healthRoutes from "./routes/health.routes.js";
import pasteRoutes from "./routes/paste.routes.js";
import viewRoutes from "./routes/view.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();

const app = express();
app.set("trust proxy", 1);
// Disable unnecessary headers
app.disable("x-powered-by");
app.disable("etag");

// Middleware
app.use(cors());

// Disable API caching
app.use("/api", (req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

// Parse JSON
app.use(express.json({ limit: "1mb" }));

// Base API route
app.get("/api", (req, res) => {
    return res.status(200).json({
        message: "PasteShare API is running",
    });
});

// API routes
app.use("/api/healthz", healthRoutes);
app.use("/api/pastes", pasteRoutes);

// Browser-accessible paste route
app.use("/p", viewRoutes);

// Unknown API routes
app.use("/api", (req, res) => {
    return res.status(404).json({
        error: "API endpoint not found",
    });
});

// Global error handler
app.use(errorHandler);

export default app;
import express from "express";
import {
  createPaste,
  getPaste,
} from "../controllers/paste.controller.js";

const router = express.Router();

// Create a paste
router.post("/", createPaste);

// Prevent HEAD requests from consuming views
router.head("/:id", (req, res) => {
  return res.sendStatus(405);
});

// Retrieve a paste
router.get("/:id", getPaste);

export default router;
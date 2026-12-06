import express from "express";
import { viewPaste } from "../controllers/view.controller.js";

const router = express.Router();

// HEAD requests should not consume a view
router.head("/:id", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.sendStatus(405);
});

// View shared paste
router.get("/:id", viewPaste);

export default router;
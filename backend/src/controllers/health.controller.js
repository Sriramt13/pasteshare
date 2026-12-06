import pool from "../config/db.js";

export const healthCheck = async (req, res) => {
  try {
    await pool.query("SELECT 1");

    return res.status(200).json({
      ok: true,
    });
  } catch (error) {
    console.error("Health check failed:", error.message);

    return res.status(503).json({
      ok: false,
    });
  }
};
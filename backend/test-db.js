import pool from "./src/config/db.js";

try {
  const result = await pool.query("SELECT NOW()");

  console.log("Database connected successfully!");
  console.log("Database time:", result.rows[0].now);

  const pastes = await pool.query("SELECT * FROM pastes");

  console.log("Pastes table verified successfully!");
  console.log("Total pastes:", pastes.rowCount);

} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
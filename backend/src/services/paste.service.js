import { nanoid } from "nanoid";
import pool from "../config/db.js";

// CREATE PASTE
export const createPaste = async ({
  content,
  ttl_seconds,
  max_views,
}) => {
  const id = nanoid(21);

  const createdAt = new Date();

  const expiresAt =
    ttl_seconds !== undefined
      ? new Date(createdAt.getTime() + ttl_seconds * 1000)
      : null;

  const query = `
    INSERT INTO pastes (
      id,
      content,
      created_at,
      expires_at,
      max_views
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id;
  `;

  const values = [
    id,
    content,
    createdAt,
    expiresAt,
    max_views ?? null,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
};

// RETRIEVE PASTE
export const getPaste = async (id) => {
  const query = `
    UPDATE pastes
    SET view_count = view_count + 1
    WHERE id = $1
      AND (
        expires_at IS NULL
        OR expires_at > NOW()
      )
      AND (
        max_views IS NULL
        OR view_count < max_views
      )
    RETURNING
      content,
      expires_at,
      max_views,
      view_count;
  `;

  const result = await pool.query(query, [id]);

  if (result.rowCount === 0) {
    return null;
  }

  const paste = result.rows[0];

  return {
    content: paste.content,
    remaining_views:
      paste.max_views === null
        ? null
        : paste.max_views - paste.view_count,
    expires_at: paste.expires_at,
  };
};
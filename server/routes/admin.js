import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { pool } from "../index.js";

const router = Router();
router.use(auth("admin"));

router.get("/emergencies", async (req, res) => {
  const { _start = 0, _end = 10 } = req.query;
  const limit = _end - _start;
  const offset = _start;
  const { rows, rowCount } = await pool.query(
    `SELECT * FROM emergencies ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  res.set("X-Total-Count", rowCount);
  res.json(rows);
});

/* same pattern for ambulances & users */
router.get("/ambulances", async (req, res) => {
  const { _start = 0, _end = 10 } = req.query;
  const limit = _end - _start;
  const offset = _start;
  const { rows, rowCount } = await pool.query(
    `SELECT * FROM ambulances ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  res.set("X-Total-Count", rowCount);
  res.json(rows);
});
router.get("/users", async (req, res) => {
  const { _start = 0, _end = 10 } = req.query;
  const limit = _end - _start;
  const offset = _start;
  const { rows, rowCount } = await pool.query(
    `SELECT * FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  res.set("X-Total-Count", rowCount);
  res.json(rows);
});

export default router;

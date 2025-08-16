import { Router } from "express";
import { pool } from "../index.js";

const router = Router();

router.get("/", async (_req, res) => {
  const { rows } = await pool.query(`SELECT * FROM ambulances ORDER BY plate`);
  res.json(rows);
});

export default router;
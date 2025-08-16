import { Router } from "express";
import { pool } from "../index.js";
import { v4 as uuid } from "uuid";

const router = Router();

import { auth } from "../middleware/auth.js";

router.post("/", auth("student"), async (req, res) => {
  const { matNo, type, lat, lng, address } = req.body;
  try {
    // create emergency
    const { rows } = await pool.query(
      `INSERT INTO emergencies(mat_no,type,lat,lng,address,status)
       VALUES($1,$2,$3,$4,$5,'pending') RETURNING *`,
      [matNo, type, lat, lng, address]
    );
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query(
    `SELECT * FROM emergencies WHERE id=$1`,
    [id]
  );
  res.json(rows[0]);
});

export default router;
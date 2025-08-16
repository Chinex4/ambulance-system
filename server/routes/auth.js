import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../index.js";

const router = Router();

router.post("/register", async (req, res) => {
  const { student_id, full_name, email, password, role = "student" } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try {
    const { rows } = await pool.query(
      `INSERT INTO users(student_id, full_name, email, password_hash, role)
       VALUES($1,$2,$3,$4,$5) RETURNING id, student_id, role`,
      [student_id, full_name, email, hash, role]
    );
    res.json(rows[0]);
  } catch (e) {
    res.status(400).json({ error: e.detail });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const { rows } = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);
  if (!rows.length) return res.status(401).json({ error: "Invalid email" });
  const ok = await bcrypt.compare(password, rows[0].password_hash);
  if (!ok) return res.status(401).json({ error: "Invalid password" });
  const token = jwt.sign(
    { id: rows[0].id, role: rows[0].role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
  res.json({ token });
});

export default router;

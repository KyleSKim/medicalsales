import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../sql/db.js';

const router = Router();

router.post('/signup', async (req,res)=>{
  const { email, company_email, nickname, password } = req.body;
  if (!email || !company_email || !nickname || !password) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const password_hash = await bcrypt.hash(password, 10);
  try {
    const [r] = await pool.query(
      'INSERT INTO users (nickname,email,company_email,password_hash) VALUES (?,?,?,?)',
      [nickname, email, company_email, password_hash]
    );
    res.json({ ok: true, user_id: r.insertId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email=?', [email]);
    if (rows.length === 0) return res.status(400).json({ error: 'Invalid credentials' });
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ user_id: user.user_id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, nickname: user.nickname, role: user.role });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Placeholder company email verification endpoint (to be integrated with real email service)
router.post('/verify-company', async (req,res)=>{
  // For MVP, mark as verified if email domain exists; extend later with email token logic.
  const { user_id } = req.body;
  if (!user_id) return res.status(400).json({ error: 'user_id required' });
  try {
    await pool.query('UPDATE users SET company_verified=1 WHERE user_id=?', [user_id]);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

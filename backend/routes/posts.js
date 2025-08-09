import { Router } from 'express';
import { pool } from '../sql/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req,res)=>{
  const { dept_id, product_cat_id } = req.query;
  let sql = 'SELECT * FROM posts WHERE 1=1';
  const params = [];
  if (dept_id) { sql += ' AND dept_id=?'; params.push(dept_id); }
  if (product_cat_id) { sql += ' AND product_cat_id=?'; params.push(product_cat_id); }
  sql += ' ORDER BY created_at DESC LIMIT 100';
  const [rows] = await pool.query(sql, params);
  res.json(rows);
});

router.get('/:id', async (req,res)=>{
  const [rows] = await pool.query('SELECT * FROM posts WHERE post_id=?',[req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

router.post('/', requireAuth, async (req,res)=>{
  const { hospital_id, dept_id, product_cat_id, title, content, is_anonymous } = req.body;
  try {
    const [r] = await pool.query(
      'INSERT INTO posts (user_id, hospital_id, dept_id, product_cat_id, title, content, is_anonymous) VALUES (?,?,?,?,?,?,?)',
      [req.user.user_id, hospital_id || null, dept_id || null, product_cat_id || null, title, content, is_anonymous ?? true]
    );
    res.json({ ok: true, post_id: r.insertId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', requireAuth, async (req,res)=>{
  try {
    const [r] = await pool.query('DELETE FROM posts WHERE post_id=? AND user_id=?', [req.params.id, req.user.user_id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Not found or not owner' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

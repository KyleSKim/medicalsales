import { Router } from 'express';
import { pool } from '../sql/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, async (req,res)=>{
  const { post_id, content, is_anonymous } = req.body;
  if (!post_id || !content) return res.status(400).json({ error: 'Missing fields' });
  try {
    const [r] = await pool.query(
      'INSERT INTO comments (post_id, user_id, content, is_anonymous) VALUES (?,?,?,?)',
      [post_id, req.user.user_id, content, is_anonymous ?? true]
    );
    res.json({ ok: true, comment_id: r.insertId });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', requireAuth, async (req,res)=>{
  try {
    const [r] = await pool.query('DELETE FROM comments WHERE comment_id=? AND user_id=?', [req.params.id, req.user.user_id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Not found or not owner' });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;

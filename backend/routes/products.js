import { Router } from 'express';
import { pool } from '../sql/db.js';
const router = Router();

router.get('/', async (req,res)=>{
  const { dept_id } = req.query;
  let sql = 'SELECT * FROM product_categories';
  const params = [];
  if (dept_id) { sql += ' WHERE dept_id=?'; params.push(dept_id); }
  const [rows] = await pool.query(sql, params);
  res.json(rows);
});

export default router;

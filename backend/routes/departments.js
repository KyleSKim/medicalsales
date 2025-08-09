import { Router } from 'express';
import { pool } from '../sql/db.js';
const router = Router();

router.get('/', async (req,res)=>{
  const [rows] = await pool.query('SELECT * FROM departments ORDER BY category_type, dept_name');
  res.json(rows);
});

export default router;

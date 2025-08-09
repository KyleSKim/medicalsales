import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { pool } from './sql/db.js';
import authRoutes from './routes/auth.js';
import deptRoutes from './routes/departments.js';
import prodRoutes from './routes/products.js';
import postRoutes from './routes/posts.js';
import commentRoutes from './routes/comments.js';
import uploadRoutes from './routes/uploads.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 10000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS
const corsOrigin = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*';
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json({ limit: '2mb' }));

// Health
app.get('/health', async (req,res)=>{
  try {
    const [rows] = await pool.query('SELECT 1 as ok');
    res.json({ ok: true, db: rows[0].ok === 1 });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Routes
app.use('/auth', authRoutes);
app.use('/departments', deptRoutes);
app.use('/products', prodRoutes);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);
app.use('/upload', uploadRoutes);

// Start
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});

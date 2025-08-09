import fs from 'fs';
import { pool } from './db.js';

async function run() {
  try {
    const schema = fs.readFileSync(new URL('./schema.sql', import.meta.url), 'utf-8');
    const seed = fs.readFileSync(new URL('./seed.sql', import.meta.url), 'utf-8');
    await pool.query(schema);
    await pool.query(seed);
    console.log('Schema and seed executed.');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
run();

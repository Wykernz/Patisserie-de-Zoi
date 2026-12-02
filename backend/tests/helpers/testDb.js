import { pool } from '../../src/config/database.js';

export async function closeTestDb() {
  await pool.end();
}
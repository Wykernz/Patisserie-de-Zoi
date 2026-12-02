import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import { pool } from '../../config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runSeed() {
  try {
    // 1. Create default owner account if not exists
    const passwordHash = await bcrypt.hash('password123', 10);
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING`,
      ['Zoie (Owner)', 'zoie@patisseriedezoi.local', passwordHash, 'owner'],
    );

    // 2. Run sample SQL data
    const sampleSqlPath = path.join(__dirname, 'sample-data.sql');
    const sampleSql = fs.readFileSync(sampleSqlPath, 'utf8');
    await pool.query(sampleSql);

    // 3. Link sample recipe ingredients to Classic Banana Cake Loaf
    const productRes = await pool.query(
      `SELECT id FROM products WHERE name = 'Classic Banana Cake Loaf' LIMIT 1`,
    );

    if (productRes.rows.length > 0) {
      const productId = productRes.rows[0].id;
      const ingredientsRes = await pool.query(
        `SELECT id, name FROM ingredients WHERE name IN ('All-Purpose Flour', 'Ripe Lakatan Bananas', 'Brown Sugar', 'Large Eggs')`,
      );

      const recipeAmounts = {
        'All-Purpose Flour': 250,
        'Ripe Lakatan Bananas': 350,
        'Brown Sugar': 150,
        'Large Eggs': 2,
      };

      for (const ing of ingredientsRes.rows) {
        const qty = recipeAmounts[ing.name];
        if (qty) {
          await pool.query(
            `INSERT INTO recipes (product_id, ingredient_id, quantity)
             VALUES ($1, $2, $3)
             ON CONFLICT (product_id, ingredient_id) DO NOTHING`,
            [productId, ing.id, qty],
          );
        }
      }
    }

    console.log('Seed completed! Default login: zoie@patisseriedezoi.local / password123');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

runSeed();
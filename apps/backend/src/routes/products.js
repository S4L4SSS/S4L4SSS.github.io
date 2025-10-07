import { Router } from 'express';
import { pool } from '../server.js';

const router = Router();

router.get('/', async (_req, res) => {
  const [rows] = await pool.query('SELECT id, name, description, price_cents, image_url, stock FROM products ORDER BY id DESC');
  res.json({ products: rows });
});

router.get('/:id', async (req, res) => {
  const [rows] = await pool.query('SELECT id, name, description, price_cents, image_url, stock FROM products WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json({ product: rows[0] });
});

export default router;

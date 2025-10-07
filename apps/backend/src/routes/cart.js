import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { pool } from '../server.js';

const router = Router();

function requireAuth(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ message: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    next();
  } catch (_e) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

router.get('/', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const [rows] = await pool.query(
    `SELECT ci.product_id as productId, p.name, p.image_url as imageUrl, p.price_cents as priceCents, ci.quantity
     FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.user_id = ?`,
    [userId]
  );
  res.json({ items: rows });
});

router.post('/add', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity } = req.body || {};
  if (!productId || !quantity) return res.status(400).json({ message: 'Missing fields' });
  await pool.query(
    `INSERT INTO cart_items (user_id, product_id, quantity)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
    [userId, productId, quantity]
  );
  res.json({ ok: true });
});

router.post('/remove', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body || {};
  if (!productId) return res.status(400).json({ message: 'Missing productId' });
  await pool.query('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [userId, productId]);
  res.json({ ok: true });
});

export default router;

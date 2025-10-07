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

router.post('/create', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { method } = req.body || {};
  if (!['card', 'plin', 'yape'].includes(method)) return res.status(400).json({ message: 'Invalid method' });

  const [items] = await pool.query(
    `SELECT p.id, p.name, p.price_cents, ci.quantity FROM cart_items ci
     JOIN products p ON p.id = ci.product_id WHERE ci.user_id = ?`,
    [userId]
  );
  if (!items.length) return res.status(400).json({ message: 'Cart is empty' });
  const amountCents = items.reduce((sum, it) => sum + it.price_cents * it.quantity, 0);

  // Mock payment session
  const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2)}`;

  res.json({ sessionId, method, amountCents, redirectUrl: `/checkout/${method}/${sessionId}` });
});

router.post('/confirm', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { sessionId } = req.body || {};
  if (!sessionId) return res.status(400).json({ message: 'Missing sessionId' });

  // In a real app, verify payment provider webhook/confirmation here
  const [items] = await pool.query(
    `SELECT p.id, p.price_cents, ci.quantity FROM cart_items ci
     JOIN products p ON p.id = ci.product_id WHERE ci.user_id = ?`,
    [userId]
  );
  if (!items.length) return res.status(400).json({ message: 'Cart is empty' });

  const [orderResult] = await pool.query(
    'INSERT INTO orders (user_id, status, total_cents) VALUES (?, ?, ?)',
    [userId, 'paid', items.reduce((s, it) => s + it.price_cents * it.quantity, 0)]
  );

  const orderId = orderResult.insertId;
  const values = items.map(it => [orderId, it.id, it.quantity, it.price_cents]);
  await pool.query(
    'INSERT INTO order_items (order_id, product_id, quantity, price_cents) VALUES ?',[values]
  );
  await pool.query('DELETE FROM cart_items WHERE user_id = ?', [userId]);

  res.json({ ok: true, orderId });
});

export default router;

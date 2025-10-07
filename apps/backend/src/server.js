import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { createPool } from 'mysql2/promise';

const app = express();

const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

export const pool = createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'petuser',
  password: process.env.DB_PASSWORD || 'petpassword',
  database: process.env.DB_NAME || 'petstore',
  connectionLimit: 10
});

app.get('/api/health', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    res.json({ ok: true, db: rows[0].result });
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

app.use('/api/auth', (await import('./routes/auth.js')).default);
app.use('/api/products', (await import('./routes/products.js')).default);
app.use('/api/cart', (await import('./routes/cart.js')).default);
app.use('/api/checkout', (await import('./routes/checkout.js')).default);

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${PORT}`);
});

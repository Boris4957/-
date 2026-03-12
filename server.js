import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createPool } from './db.js';
import { hashPassword, verifyPassword } from './bgscrypt.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const pool = createPool();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const sampleProducts = [
  { id: 1, name: 'Смарт телефон', brand: 'TechCo', price: 899, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop' },
  { id: 2, name: 'Лаптоп Ултрабук', brand: 'ComputeX', price: 1499, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop' },
  { id: 3, name: 'Безжични слушалки', brand: 'Soundly', price: 199, image: 'https://images.unsplash.com/photo-1518440025965-7f2c969f9f0f?q=80&w=1200&auto=format&fit=crop' },
  { id: 4, name: '4K телевизор', brand: 'VisionMax', price: 999, image: 'https://images.unsplash.com/photo-1593359677875-2cf6ab9b7d49?q=80&w=1200&auto=format&fit=crop' }
];

app.get('/api/products', async (req, res) => {
  res.json(sampleProducts);
});

app.post('/api/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).json({ error: 'Липсват полета' });
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT id FROM users WHERE email = ?', [email]);
    if (rows.length) {
      conn.release();
      return res.status(409).json({ error: 'Имейлът вече съществува' });
    }
    const hashed = await hashPassword(password);
    await conn.query('CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(255) UNIQUE, name VARCHAR(255), password_hash VARCHAR(255), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)');
    await conn.query('INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)', [email, name, hashed]);
    conn.release();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Сървърна грешка' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Липсват полета' });
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT id, password_hash, name FROM users WHERE email = ?', [email]);
    conn.release();
    if (!rows.length) return res.status(404).json({ error: 'Потребителят не е намерен' });
    const ok = await verifyPassword(password, rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: 'Грешна парола' });
    res.json({ ok: true, user: { id: rows[0].id, email, name: rows[0].name } });
  } catch (e) {
    res.status(500).json({ error: 'Сървърна грешка' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const port = process.env.PORT || 5173;
app.listen(port, () => {
  process.stdout.write(`Server running on http://localhost:${port}\n`);
});

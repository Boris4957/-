import 'dotenv/config';
import mysql from 'mysql2/promise';

export function createPool() {
  const host = process.env.DB_HOST || 'localhost';
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASS || '';
  const database = process.env.DB_NAME || 'electronics_shop';
  const port = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;
  return mysql.createPool({ host, user, password, database, port, waitForConnections: true, connectionLimit: 10 });
}

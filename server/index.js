import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

const dbConfig = {
  host: process.env.MYSQL_HOST || '127.0.0.1',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'vetcare'
};

let pool;

const ensureDatabaseAndTable = async () => {
  const adminConnection = await mysql.createConnection({
    host: dbConfig.host,
    port: dbConfig.port,
    user: dbConfig.user,
    password: dbConfig.password
  });

  await adminConnection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``);
  await adminConnection.end();

  pool = mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_state (
      id INT PRIMARY KEY,
      data JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
};

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, error: 'Database unreachable' });
  }
});

app.get('/api/state', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT data, updated_at FROM app_state WHERE id = 1');
    if (!rows.length) {
      res.status(404).json({ data: null });
      return;
    }

    const row = rows[0];
    const parsedData = typeof row.data === 'string' ? JSON.parse(row.data) : row.data;
    res.json({ data: parsedData, updatedAt: row.updated_at });
  } catch (error) {
    console.error('GET /api/state error:', error);
    res.status(500).json({ error: 'Failed to fetch app state' });
  }
});

app.put('/api/state', async (req, res) => {
  try {
    const state = req.body;
    await pool.query(
      `
        INSERT INTO app_state (id, data)
        VALUES (1, CAST(? AS JSON))
        ON DUPLICATE KEY UPDATE data = CAST(? AS JSON)
      `,
      [JSON.stringify(state), JSON.stringify(state)]
    );

    res.json({ ok: true });
  } catch (error) {
    console.error('PUT /api/state error:', error);
    res.status(500).json({ error: 'Failed to save app state' });
  }
});

const start = async () => {
  try {
    await ensureDatabaseAndTable();
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Startup error:', error);
    process.exit(1);
  }
};

start();

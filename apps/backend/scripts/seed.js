import 'dotenv/config';
import { createPool } from 'mysql2/promise';
import fs from 'fs/promises';
import path from 'path';

async function run() {
  const pool = createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'petuser',
    password: process.env.DB_PASSWORD || 'petpassword',
    database: process.env.DB_NAME || 'petstore',
    multipleStatements: true
  });

  const schemaPath = path.resolve(process.cwd(), 'db/schema.sql');
  const seedPath = path.resolve(process.cwd(), 'db/seed.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf8');
  const seedSql = await fs.readFile(seedPath, 'utf8');
  await pool.query(schemaSql);
  await pool.query(seedSql);
  await pool.end();
  console.log('Schema and seed executed successfully');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

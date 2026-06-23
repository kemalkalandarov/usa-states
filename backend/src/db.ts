import { Pool } from "pg";

const db = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT!),
  max: parseInt(process.env.DB_POOL_MAX!),
  idleTimeoutMillis: parseInt(process.env.DB_IDLE_TIMEOUT_MS!),
});

export default db;

import dotenv from 'dotenv';

dotenv.config();

const toInt = (value, fallback) => {
  const n = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(n) ? n : fallback;
};

const toBool = (value, fallback = false) => {
  if (value === undefined || value === null || value === '') return fallback;
  return String(value).toLowerCase() === 'true';
};

const toString = (value, fallback) => {
  if (value === undefined || value === null || value === '') return fallback;
  // Trim whitespace, remove trailing commas, and remove surrounding quotes
  let result = String(value).trim().replace(/,$/, '');
  // Remove surrounding quotes (both single and double)
  if ((result.startsWith('"') && result.endsWith('"')) || 
      (result.startsWith("'") && result.endsWith("'"))) {
    result = result.slice(1, -1);
  }
  return result;
};

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: toInt(process.env.PORT, 4000),
  db: Object.freeze({
    host: toString(process.env.DB_HOST, 'localhost'),
    port: toInt(process.env.DB_PORT, 5432),
    username: toString(process.env.DB_USERNAME, 'postgres'),
    password: toString(process.env.DB_PASSWORD, 'root'),
    database: toString(process.env.DB_DATABASE, 'cheche_pos'),
    ssl: toBool(process.env.DB_SSL, false),
    logging: toBool(process.env.DB_LOGGING, false)
  })
});

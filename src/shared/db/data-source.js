import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from '@/config/env.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Determine if we're running from dist or src
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const isRunningFromDist = __dirname.includes('dist');

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: env.db.host,
  port: env.db.port,
  username: env.db.username,
  password: env.db.password,
  database: env.db.database,
  ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
  logging: env.db.logging,

  // synchronize: process.env.NODE_ENV === 'production' ? false : true,
  synchronize: false,
  entities: [isRunningFromDist ? 'dist/modules/**/**.entity.js' : 'src/modules/**/**.entity.js'],
  migrationsTableName: 'migrations',
  migrations: [isRunningFromDist ? 'dist/shared/db/migrations/*.js' : 'src/shared/db/migrations/*.js']
});

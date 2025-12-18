import "reflect-metadata";
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from "swagger-ui-express";

import { env } from '@/config/env.js';
import { AppDataSource } from '@/shared/db/data-source.js';
import { buildOpenApiSpec } from "@/config/swagger.js";
import { logger } from '@/shared/logger/logger.js';
import { notFoundMiddleware } from '@/shared/middleware/not-found.middleware.js';
import { errorMiddleware } from '@/shared/middleware/error.middleware.js';
import { registerRoutes } from '@/route.js';

const bootstrap = async () => {
  // Initialize database
  try {
    await AppDataSource.initialize();
    logger.info('Database connected successfully');
  } catch (err) {
    logger.error('Failed to connect to database');
    process.exit(1);
  }

  // Create Express app
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Swagger documentation
  const openApiSpec = buildOpenApiSpec();
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

  // Register all routes 
  registerRoutes(app, AppDataSource, '/api/v1');

  // Error handling middleware (must be last)
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  // Start server
  const server = app.listen(env.port, () => {
    const url = `http://localhost:${env.port}`;
    logger.info(`click here to open the swagger documentation: ${url}/docs`, { 
      apiUrl: `${url}/api/v1/`,
    });
  });

  // Graceful shutdown
  const shutdown = async (signal) => {
    logger.info(`Received ${signal}, shutting down gracefully...`);

    server.close(async () => {
      try {
        if (AppDataSource.isInitialized) {
          await AppDataSource.destroy();
          logger.info('Database connection closed');
        }
      } catch (err) {
        logger.error('Error during shutdown', { error: err.message, stack: err.stack });
      } finally {
        logger.info('Shutdown complete');
        process.exit(0);
      }
    });

    setTimeout(() => {
      logger.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10_000).unref();
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
};

bootstrap();

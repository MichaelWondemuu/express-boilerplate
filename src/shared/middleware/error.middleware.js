import { HttpError } from '@/shared/utils/http-error.js';
import { logger } from '@/shared/logger/logger.js';

export const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const isProd = (process.env.NODE_ENV ?? 'development') === 'production';
  const statusCode = err instanceof HttpError ? err.statusCode : 500;

  const payload = {
    error: {
      message: err?.message ?? 'Internal Server Error',
      code: err instanceof HttpError ? err.code : 'INTERNAL_SERVER_ERROR'
    }
  };

  if (!isProd) {
    payload.error.stack = err?.stack;
    if (err?.details) payload.error.details = err.details;
  }

  // Log error with Winston
  const logData = {
    statusCode,
    method: req.method,
    url: req.url,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('user-agent'),
    error: {
      message: err?.message,
      code: err instanceof HttpError ? err.code : 'INTERNAL_SERVER_ERROR',
      stack: err?.stack
    }
  };

  if (statusCode >= 500) {
    logger.error('Server Error', logData);
  } else if (statusCode >= 400) {
    logger.warn('Client Error', logData);
  } else {
    logger.info('Error Handled', logData);
  }

  res.status(statusCode).json(payload);
};

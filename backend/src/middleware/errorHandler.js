import { AppError } from '../utils/AppError.js';
import { isProd } from '../config.js';

export const notFound = (req, _res, next) => next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let status = err.status ?? 500;
  let message = err.message;
  if (err.type === 'entity.parse.failed') { status = 400; message = 'Invalid JSON in request body.'; }
  if (err.type === 'entity.too.large') { status = 413; message = 'Request body is too large.'; }
  if (status >= 500) {
    console.error(`[error] ${req.method} ${req.originalUrl}`, err);
    if (isProd && !(err instanceof AppError)) message = 'Something went wrong on our side.';
  }
  res.status(status).json({ error: { message, status, fields: err.details } });
}

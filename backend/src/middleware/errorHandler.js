import { logger } from '../config/logger.js';
import { AppError } from '../shared/AppError.js';
import { fail } from '../shared/response.js';

export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return fail(res, err.statusCode, err.code, err.message, err.details);
  }

  // PostgreSQL unique constraint violation (duplicate email, product, etc.)
  if (err && err.code === '23505') {
    return fail(res, 409, 'DUPLICATE_RECORD', 'A record with that value already exists.');
  }

  // PostgreSQL foreign key constraint violation
  if (err && err.code === '23503') {
    return fail(
      res,
      400,
      'REFERENCE_IN_USE',
      'This record is referenced by other data and cannot be modified or deleted.',
    );
  }

  logger.error({ err }, 'Unhandled server error');
  return fail(res, 500, 'INTERNAL_ERROR', 'Something went wrong on the server.');
}
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../shared/AppError.js';

export function requireAuth(req, _res, next) {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    return next(new AppError('Authentication token is required.', 401, 'UNAUTHORIZED'));
  }

  const token = authHeader.slice(7).trim();

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };
    return next();
  } catch (_error) {
    return next(new AppError('Invalid or expired authentication token.', 401, 'INVALID_TOKEN'));
  }
}

export function requireRole(...allowedRoles) {
  return function roleGuard(req, _res, next) {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError('You do not have permission for this action.', 403, 'FORBIDDEN'));
    }

    return next();
  };
}
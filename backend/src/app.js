import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import authRoutes from './modules/auth/auth.routes.js';
import customerRoutes from './modules/customers/customer.routes.js';
import dashboardRoutes from './modules/dashboard/dashboard.routes.js';
import expenseRoutes from './modules/expenses/expense.routes.js';
import inventoryRoutes from './modules/inventory/inventory.routes.js';
import orderRoutes from './modules/orders/order.routes.js';
import productRoutes from './modules/products/product.routes.js';
import { ok } from './shared/response.js';

export function createApp() {
  const app = express();

  // Security & request parsing middleware
  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(pinoHttp({ logger }));
  app.use('/api', apiRateLimiter);

  // Health check
  app.get('/api/v1/health', (_req, res) => {
    return ok(res, { status: 'healthy', service: 'patissiere-de-zoi-api' });
  });

  // Feature routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/dashboard', dashboardRoutes);
  app.use('/api/v1/products', productRoutes);
  app.use('/api/v1/orders', orderRoutes);
  app.use('/api/v1/expenses', expenseRoutes);
  app.use('/api/v1', inventoryRoutes);
  app.use('/api/v1/customers', customerRoutes);

  // 404 & centralized error handling
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

const app = createApp();

export default app;
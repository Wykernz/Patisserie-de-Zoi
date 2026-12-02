import { createApp } from './app.js';
import { pool } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

const app = createApp();

const server = app.listen(env.port, () => {
  logger.info(`Patisserie de Zoi API running on http://localhost:${env.port}`);
});

async function shutdown(signal) {
  logger.info(`${signal} received. Closing server and database pool...`);
  server.close(async () => {
    await pool.end();
    logger.info('Shutdown complete.');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
import pino from 'pino';
import { env } from './env.js';

export const logger = pino({
  level: env.nodeEnv === 'test' ? 'silent' : 'info',
});
import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as dashboardController from './dashboard.controller.js';
import { dashboardQuerySchema } from './dashboard.schema.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/summary',
  validate(dashboardQuerySchema, 'query'),
  asyncHandler(dashboardController.getSummary),
);

export default router;
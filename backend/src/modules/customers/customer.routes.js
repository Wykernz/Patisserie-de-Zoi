import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as customerController from './customer.controller.js';
import { createCustomerSchema, listCustomersQuerySchema } from './customer.schema.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/',
  validate(listCustomersQuerySchema, 'query'),
  asyncHandler(customerController.list),
);

router.get('/:id', asyncHandler(customerController.getOne));

router.post('/', validate(createCustomerSchema), asyncHandler(customerController.create));

export default router;
import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as orderController from './order.controller.js';
import {
  createOrderSchema,
  listOrdersQuerySchema,
  updateOrderStatusSchema,
} from './order.schema.js';

const router = Router();

router.use(requireAuth);

router.get('/', validate(listOrdersQuerySchema, 'query'), asyncHandler(orderController.list));

router.get('/:id', asyncHandler(orderController.getOne));

router.post('/', validate(createOrderSchema), asyncHandler(orderController.create));

router.patch(
  '/:id/status',
  validate(updateOrderStatusSchema),
  asyncHandler(orderController.updateStatus),
);

export default router;
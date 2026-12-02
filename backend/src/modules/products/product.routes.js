import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as productController from './product.controller.js';
import {
  createProductSchema,
  listProductsQuerySchema,
  updateProductSchema,
} from './product.schema.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/',
  validate(listProductsQuerySchema, 'query'),
  asyncHandler(productController.list),
);

router.get('/:id', asyncHandler(productController.getOne));

router.post('/', validate(createProductSchema), asyncHandler(productController.create));

router.patch('/:id', validate(updateProductSchema), asyncHandler(productController.update));

export default router;
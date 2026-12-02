import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as inventoryController from './inventory.controller.js';
import { adjustStockSchema, createIngredientSchema } from './inventory.schema.js';

const router = Router();

router.use(requireAuth);

// /api/v1/ingredients
router.get('/ingredients', asyncHandler(inventoryController.getIngredients));
router.post(
  '/ingredients',
  validate(createIngredientSchema),
  asyncHandler(inventoryController.createIngredient),
);
router.post(
  '/ingredients/:id/adjust',
  validate(adjustStockSchema),
  asyncHandler(inventoryController.adjustStock),
);

// /api/v1/inventory
router.get('/inventory/low-stock', asyncHandler(inventoryController.getLowStock));
router.get('/inventory/movements', asyncHandler(inventoryController.getMovements));

export default router;
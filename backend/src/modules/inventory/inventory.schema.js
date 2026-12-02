import { z } from 'zod';

export const createIngredientSchema = z.object({
  name: z.string().trim().min(2, 'Ingredient name is required').max(150),
  unit: z.enum(['g', 'ml', 'pcs']),
  stockQty: z.coerce.number().min(0).default(0),
  reorderLevel: z.coerce.number().min(0).default(0),
  costPerUnitCents: z.coerce.number().min(0).default(0),
});

export const adjustStockSchema = z.object({
  movementType: z.enum(['restock', 'adjustment', 'wastage']),
  quantityChange: z.coerce
    .number()
    .refine((val) => val !== 0, 'Quantity change cannot be zero'),
  reason: z.string().trim().max(300).optional().nullable(),
});
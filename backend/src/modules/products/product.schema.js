import { z } from 'zod';

const recipeItemSchema = z.object({
  ingredientId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().positive('Recipe quantity must be greater than 0'),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2, 'Product name is required').max(150),
  category: z.enum(['cake', 'pastry', 'bread', 'custom']).default('cake'),
  description: z.string().trim().max(500).optional().nullable(),
  priceCents: z.coerce.number().int().min(0, 'Price cannot be negative'),
  costMode: z.enum(['manual', 'recipe']).default('manual'),
  manualCostCents: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
  recipeItems: z.array(recipeItemSchema).optional().default([]),
});

export const updateProductSchema = createProductSchema.partial();

export const listProductsQuerySchema = z.object({
  search: z.string().trim().optional(),
  category: z.enum(['cake', 'pastry', 'bread', 'custom']).optional(),
  activeOnly: z
    .enum(['true', 'false'])
    .transform((val) => val === 'true')
    .optional(),
});
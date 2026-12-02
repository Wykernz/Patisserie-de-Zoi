import { z } from 'zod';

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'in_production',
  'ready',
  'delivered',
  'cancelled',
];

const orderItemInputSchema = z.object({
  productId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().positive('Quantity must be at least 1'),
});

export const createOrderSchema = z.object({
  customerId: z.coerce.number().int().positive().optional().nullable(),
  customerName: z.string().trim().min(2, 'Customer name is required').max(150),
  deliveryDate: z.string().trim().optional().nullable(),
  notes: z.string().trim().max(500).optional().nullable(),
  discountCents: z.coerce.number().int().min(0).default(0),
  items: z.array(orderItemInputSchema).min(1, 'At least one item is required'),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

export const listOrdersQuerySchema = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
});
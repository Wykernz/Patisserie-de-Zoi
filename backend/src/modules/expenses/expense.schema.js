import { z } from 'zod';

export const EXPENSE_CATEGORIES = [
  'rent',
  'utilities',
  'packaging',
  'salaries',
  'marketing',
  'other',
];

export const createExpenseSchema = z.object({
  category: z.enum(EXPENSE_CATEGORIES),
  description: z.string().trim().min(2, 'Description is required').max(255),
  amountCents: z.coerce.number().int().positive('Amount must be greater than 0'),
  expenseDate: z.string().trim().optional(),
  notes: z.string().trim().max(500).optional().nullable(),
});

export const listExpensesQuerySchema = z.object({
  category: z.enum(EXPENSE_CATEGORIES).optional(),
  from: z.string().trim().optional(),
  to: z.string().trim().optional(),
});
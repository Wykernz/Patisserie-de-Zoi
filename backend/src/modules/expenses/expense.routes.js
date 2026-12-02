import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import * as expenseController from './expense.controller.js';
import { createExpenseSchema, listExpensesQuerySchema } from './expense.schema.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/',
  validate(listExpensesQuerySchema, 'query'),
  asyncHandler(expenseController.list),
);

router.post('/', validate(createExpenseSchema), asyncHandler(expenseController.create));

router.delete('/:id', asyncHandler(expenseController.remove));

export default router;
import { AppError } from '../../shared/AppError.js';
import * as expenseRepo from './expense.repository.js';

export async function listExpenses(filters) {
  return expenseRepo.findAll(filters);
}

export async function createExpense(input, userId) {
  return expenseRepo.create({
    ...input,
    createdBy: userId,
  });
}

export async function deleteExpense(id) {
  const deleted = await expenseRepo.removeById(id);
  if (!deleted) {
    throw new AppError('Expense record not found.', 404, 'EXPENSE_NOT_FOUND');
  }
}
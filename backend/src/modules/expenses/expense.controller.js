import { ok } from '../../shared/response.js';
import * as expenseService from './expense.service.js';

export async function list(req, res) {
  const expenses = await expenseService.listExpenses(req.query);
  return ok(res, expenses);
}

export async function create(req, res) {
  const expense = await expenseService.createExpense(req.body, req.user.id);
  return ok(res, expense, null, 201);
}

export async function remove(req, res) {
  await expenseService.deleteExpense(Number(req.params.id));
  return ok(res, { deleted: true });
}
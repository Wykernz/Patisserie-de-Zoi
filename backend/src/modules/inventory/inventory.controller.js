import { ok } from '../../shared/response.js';
import * as inventoryService from './inventory.service.js';

export async function getIngredients(_req, res) {
  const data = await inventoryService.listIngredients();
  return ok(res, data.items, { totalStockValueCents: data.totalStockValueCents });
}

export async function getLowStock(_req, res) {
  const items = await inventoryService.listLowStock();
  return ok(res, items);
}

export async function createIngredient(req, res) {
  const ingredient = await inventoryService.createIngredient(req.body, req.user.id);
  return ok(res, ingredient, null, 201);
}

export async function adjustStock(req, res) {
  const result = await inventoryService.adjustStock(
    Number(req.params.id),
    req.body,
    req.user.id,
  );
  return ok(res, result);
}

export async function getMovements(req, res) {
  const ingredientId = req.query.ingredientId ? Number(req.query.ingredientId) : null;
  const movements = await inventoryService.listMovements(ingredientId);
  return ok(res, movements);
}
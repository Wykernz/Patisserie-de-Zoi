import { ok } from '../../shared/response.js';
import * as orderService from './order.service.js';

export async function list(req, res) {
  const { items, meta } = await orderService.listOrders(req.query);
  return ok(res, items, meta);
}

export async function getOne(req, res) {
  const order = await orderService.getOrderById(Number(req.params.id));
  return ok(res, order);
}

export async function create(req, res) {
  const order = await orderService.createOrder(req.body);
  return ok(res, order, null, 201);
}

export async function updateStatus(req, res) {
  const order = await orderService.updateOrderStatus(
    Number(req.params.id),
    req.body.status,
    req.user.id,
  );
  return ok(res, order);
}
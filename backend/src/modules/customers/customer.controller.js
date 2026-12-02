import { ok } from '../../shared/response.js';
import * as customerService from './customer.service.js';

export async function list(req, res) {
  const customers = await customerService.listCustomers(req.query.search);
  return ok(res, customers);
}

export async function getOne(req, res) {
  const customer = await customerService.getCustomerById(Number(req.params.id));
  return ok(res, customer);
}

export async function create(req, res) {
  const customer = await customerService.createCustomer(req.body);
  return ok(res, customer, null, 201);
}
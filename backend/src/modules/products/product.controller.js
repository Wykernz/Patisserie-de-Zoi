import { ok } from '../../shared/response.js';
import * as productService from './product.service.js';

export async function list(req, res) {
  const products = await productService.listProducts(req.query);
  return ok(res, products);
}

export async function getOne(req, res) {
  const product = await productService.getProductById(Number(req.params.id));
  return ok(res, product);
}

export async function create(req, res) {
  const product = await productService.createProduct(req.body);
  return ok(res, product, null, 201);
}

export async function update(req, res) {
  const product = await productService.updateProduct(Number(req.params.id), req.body);
  return ok(res, product);
}
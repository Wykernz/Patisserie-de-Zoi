import { ok } from '../../shared/response.js';
import * as authService from './auth.service.js';

export async function register(req, res) {
  const result = await authService.registerUser(req.body);
  return ok(res, result, null, 201);
}

export async function login(req, res) {
  const result = await authService.loginUser(req.body);
  return ok(res, result);
}

export async function me(req, res) {
  const user = await authService.getCurrentUser(req.user.id);
  return ok(res, { user });
}
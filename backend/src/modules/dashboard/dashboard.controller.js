import { ok } from '../../shared/response.js';
import * as dashboardService from './dashboard.service.js';

export async function getSummary(req, res) {
  const period = req.query.period || '30d';
  const summary = await dashboardService.getDashboardSummary(period);
  return ok(res, summary);
}
import { withTransaction } from '../../config/database.js';
import { AppError } from '../../shared/AppError.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { deductInventoryForOrder } from './order.inventory.js';
import * as orderRepo from './order.repository.js';

const ALLOWED_TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['in_production', 'cancelled'],
  in_production: ['ready', 'cancelled'],
  ready: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};

export function isValidStatusTransition(currentStatus, nextStatus) {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  return allowed.includes(nextStatus);
}

function generateOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${datePart}-${randomPart}`;
}

export async function listOrders(queryParams) {
  const { page, limit, offset } = parsePagination(queryParams);
  const { rows, total } = await orderRepo.findAll({
    status: queryParams.status,
    limit,
    offset,
  });

  return {
    items: rows,
    meta: buildPaginationMeta(page, limit, total),
  };
}

export async function getOrderById(id) {
  const order = await orderRepo.findById(id);
  if (!order) {
    throw new AppError('Order not found.', 404, 'ORDER_NOT_FOUND');
  }
  return order;
}

export async function createOrder(input) {
  const createdOrderId = await withTransaction(async (client) => {
    const productIds = input.items.map((item) => item.productId);
    const productsRes = await client.query(
      `SELECT id, name, price_cents, unit_cost_cents, is_active
       FROM products
       WHERE id = ANY($1::int[])`,
      [productIds],
    );

    const productMap = new Map();
    for (const product of productsRes.rows) {
      productMap.set(product.id, product);
    }

    let subtotalCents = 0;
    let totalCostCents = 0;
    const preparedItems = [];

    // Snapshot product names, prices, and unit costs at the time of ordering
    for (const item of input.items) {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new AppError(`Product ID ${item.productId} not found.`, 400, 'INVALID_PRODUCT');
      }
      if (!product.is_active) {
        throw new AppError(`${product.name} is currently inactive.`, 400, 'INACTIVE_PRODUCT');
      }

      const lineTotalCents = product.price_cents * item.quantity;
      const lineCostCents = product.unit_cost_cents * item.quantity;

      subtotalCents += lineTotalCents;
      totalCostCents += lineCostCents;

      preparedItems.push({
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        unitPriceCents: product.price_cents,
        unitCostCents: product.unit_cost_cents,
        lineTotalCents,
        lineCostCents,
      });
    }

    const discountCents = Math.min(subtotalCents, input.discountCents || 0);
    const totalCents = subtotalCents - discountCents;
    const orderNumber = generateOrderNumber();

    const orderInsert = await client.query(
      `INSERT INTO orders
         (order_number, customer_id, customer_name, status, delivery_date, notes,
          subtotal_cents, discount_cents, total_cents, total_cost_cents)
       VALUES ($1, $2, $3, 'pending', $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        orderNumber,
        input.customerId || null,
        input.customerName,
        input.deliveryDate || null,
        input.notes || null,
        subtotalCents,
        discountCents,
        totalCents,
        totalCostCents,
      ],
    );

    const orderId = orderInsert.rows[0].id;

    for (const line of preparedItems) {
      await client.query(
        `INSERT INTO order_items
           (order_id, product_id, product_name, quantity, unit_price_cents,
            unit_cost_cents, line_total_cents, line_cost_cents)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          orderId,
          line.productId,
          line.productName,
          line.quantity,
          line.unitPriceCents,
          line.unitCostCents,
          line.lineTotalCents,
          line.lineCostCents,
        ],
      );
    }

    return orderId;
  });

  return getOrderById(createdOrderId);
}

export async function updateOrderStatus(orderId, nextStatus, userId) {
  await withTransaction(async (client) => {
    const orderRes = await client.query(
      'SELECT id, status, inventory_deducted FROM orders WHERE id = $1 FOR UPDATE',
      [orderId],
    );

    if (orderRes.rows.length === 0) {
      throw new AppError('Order not found.', 404, 'ORDER_NOT_FOUND');
    }

    const order = orderRes.rows[0];

    if (!isValidStatusTransition(order.status, nextStatus)) {
      throw new AppError(
        `Cannot change order status from "${order.status}" to "${nextStatus}".`,
        400,
        'INVALID_STATUS_TRANSITION',
      );
    }

    // Automatically deduct recipe ingredients once when delivered
    if (nextStatus === 'delivered' && !order.inventory_deducted) {
      await deductInventoryForOrder(client, orderId, userId);

      await client.query(
        `UPDATE orders
         SET status = $1, inventory_deducted = TRUE, delivered_at = NOW(), updated_at = NOW()
         WHERE id = $2`,
        [nextStatus, orderId],
      );
    } else {
      await client.query(
        `UPDATE orders
         SET status = $1, updated_at = NOW()
         WHERE id = $2`,
        [nextStatus, orderId],
      );
    }
  });

  return getOrderById(orderId);
}
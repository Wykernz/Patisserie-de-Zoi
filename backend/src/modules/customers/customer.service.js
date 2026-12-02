import { AppError } from '../../shared/AppError.js';
import * as customerRepo from './customer.repository.js';

export async function listCustomers(search) {
  return customerRepo.findAll(search);
}

export async function getCustomerById(id) {
  const customer = await customerRepo.findByIdWithOrders(id);
  if (!customer) {
    throw new AppError('Customer not found.', 404, 'CUSTOMER_NOT_FOUND');
  }
  return customer;
}

export async function createCustomer(input) {
  return customerRepo.create(input);
}
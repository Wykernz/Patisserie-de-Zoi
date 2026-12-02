import { useState } from 'react';
import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { Select } from '../../../components/ui/Select.jsx';
import { Spinner } from '../../../components/ui/Spinner.jsx';
import { formatPeso, pesosToCents } from '../../../lib/formatters.js';
import { useCustomers } from '../../customers/hooks/useCustomers.js';
import { useProducts } from '../../products/hooks/useProducts.js';
import { OrderItemsEditor } from './OrderItemsEditor.jsx';

export function OrderForm({ onSubmit, onCancel, isSubmitting }) {
  const productsQuery = useProducts({ activeOnly: 'true' });
  const customersQuery = useCustomers('');

  const products = productsQuery.data || [];
  const customers = customersQuery.data || [];

  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [discountPesos, setDiscountPesos] = useState('0');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState([{ productId: '', quantity: 1 }]);
  const [formError, setFormError] = useState('');

  if (productsQuery.isLoading || customersQuery.isLoading) {
    return <Spinner label="Loading menu and customers..." />;
  }

  // Ensure first row gets a default product once loaded
  const effectiveItems = items.map((row) => ({
    productId: row.productId || (products[0] ? String(products[0].id) : ''),
    quantity: row.quantity,
  }));

  function handleCustomerSelect(customerIdValue) {
    setSelectedCustomerId(customerIdValue);
    if (!customerIdValue) return;
    const found = customers.find((c) => String(c.id) === customerIdValue);
    if (found) {
      setCustomerName(found.name);
    }
  }

  let subtotalCents = 0;
  for (const row of effectiveItems) {
    const product = products.find((p) => String(p.id) === String(row.productId));
    if (product) {
      subtotalCents += product.price_cents * (Number(row.quantity) || 0);
    }
  }
  const discountCents = Math.min(subtotalCents, pesosToCents(discountPesos));
  const totalCents = subtotalCents - discountCents;

  function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('Please enter or select a customer name.');
      return;
    }

    const validItems = effectiveItems
      .filter((row) => row.productId && Number(row.quantity) > 0)
      .map((row) => ({
        productId: Number(row.productId),
        quantity: Number(row.quantity),
      }));

    if (validItems.length === 0) {
      setFormError('Please add at least one product to the order.');
      return;
    }

    onSubmit({
      customerId: selectedCustomerId ? Number(selectedCustomerId) : null,
      customerName: customerName.trim(),
      deliveryDate: deliveryDate || null,
      notes: notes.trim() || null,
      discountCents,
      items: validItems,
    });
  }

  const customerOptions = customers.map((c) => ({
    value: String(c.id),
    label: c.phone ? `${c.name} (${c.phone})` : c.name,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formError && (
        <div className="rounded-lg bg-red-50 p-3 text-xs font-medium text-red-700">
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Select
          label="Saved Customer (Optional)"
          placeholder="Walk-in / New Customer"
          options={customerOptions}
          value={selectedCustomerId}
          onChange={(e) => handleCustomerSelect(e.target.value)}
        />
        <Input
          label="Customer Name"
          placeholder="e.g., Tita Sarah"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Delivery / Pickup Date"
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
        />
        <Input
          label="Discount (PHP)"
          type="number"
          step="0.01"
          min="0"
          value={discountPesos}
          onChange={(e) => setDiscountPesos(e.target.value)}
        />
      </div>

      <OrderItemsEditor items={effectiveItems} products={products} onChange={setItems} />

      <Input
        label="Order Notes / Cake Dedication (Optional)"
        placeholder="e.g., Happy Birthday greeting on top"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="rounded-lg bg-stone-50 p-3.5 text-sm">
        <div className="flex justify-between text-stone-600">
          <span>Subtotal</span>
          <span>{formatPeso(subtotalCents)}</span>
        </div>
        <div className="mt-1 flex justify-between text-stone-600">
          <span>Discount</span>
          <span>- {formatPeso(discountCents)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900">
          <span>Total Due</span>
          <span>{formatPeso(totalCents)}</span>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating Order...' : 'Place Order'}
        </Button>
      </div>
    </form>
  );
}
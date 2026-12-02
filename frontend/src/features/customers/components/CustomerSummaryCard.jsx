import { Mail, MapPin, Phone } from 'lucide-react';
import { Card } from '../../../components/ui/Card.jsx';
import { formatDate, formatPeso } from '../../../lib/formatters.js';

export function CustomerSummaryCard({ customer }) {
  return (
    <Card
      title={customer.name}
      subtitle={`Customer since ${formatDate(customer.createdAt)}`}
    >
      <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
        <div className="space-y-1.5">
          <p className="flex items-center gap-2 text-stone-600">
            <Phone className="h-4 w-4 text-stone-400" />
            <span>{customer.phone || 'No phone recorded'}</span>
          </p>
          <p className="flex items-center gap-2 text-stone-600">
            <Mail className="h-4 w-4 text-stone-400" />
            <span>{customer.email || 'No email recorded'}</span>
          </p>
          <p className="flex items-center gap-2 text-stone-600">
            <MapPin className="h-4 w-4 text-stone-400" />
            <span>{customer.address || 'No address recorded'}</span>
          </p>
        </div>

        <div className="rounded-lg bg-stone-50 p-3.5">
          <p className="text-xs text-stone-500">Total Completed / Active Orders</p>
          <p className="mt-1 text-2xl font-bold text-stone-900">{customer.orderCount}</p>
        </div>

        <div className="rounded-lg bg-emerald-50 p-3.5">
          <p className="text-xs text-emerald-700">Lifetime Spend</p>
          <p className="mt-1 text-2xl font-bold text-emerald-800">
            {formatPeso(customer.totalSpentCents)}
          </p>
        </div>
      </div>

      {customer.notes && (
        <div className="mt-4 rounded-lg bg-amber-50/70 p-3 text-xs text-stone-700">
          <strong>Customer Notes:</strong> {customer.notes}
        </div>
      )}
    </Card>
  );
}
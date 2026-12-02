import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { ROUTES } from '../constants/routes.js';
import { CustomerOrderHistory } from '../features/customers/components/CustomerOrderHistory.jsx';
import { CustomerSummaryCard } from '../features/customers/components/CustomerSummaryCard.jsx';
import { useCustomer } from '../features/customers/hooks/useCustomer.js';

export default function CustomerDetailPage() {
  const { id } = useParams();
  const customerQuery = useCustomer(id);

  const customer = customerQuery.data;

  return (
    <PageLayout title="Customer Profile">
      <div className="space-y-5">
        <Link
          to={ROUTES.CUSTOMERS}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Customers</span>
        </Link>

        {customerQuery.isLoading && <Spinner label="Loading customer profile..." />}

        {customerQuery.isError && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {customerQuery.error.message}
          </div>
        )}

        {customer && (
          <>
            <CustomerSummaryCard customer={customer} />
            <CustomerOrderHistory orders={customer.orders || []} />
          </>
        )}
      </div>
    </PageLayout>
  );
}
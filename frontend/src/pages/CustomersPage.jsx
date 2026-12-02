import { Plus, Users } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { CustomerForm } from '../features/customers/components/CustomerForm.jsx';
import { CustomerTable } from '../features/customers/components/CustomerTable.jsx';
import { useCreateCustomer } from '../features/customers/hooks/useCreateCustomer.js';
import { useCustomers } from '../features/customers/hooks/useCustomers.js';

export default function CustomersPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const customersQuery = useCustomers(search);
  const createCustomerMutation = useCreateCustomer();

  const customers = customersQuery.data || [];

  function handleCreate(payload) {
    createCustomerMutation.mutate(payload, {
      onSuccess: () => {
        showToast('Customer added.');
        setIsModalOpen(false);
      },
      onError: (err) => showToast(err.message, 'error'),
    });
  }

  return (
    <PageLayout title="Customers">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-80">
            <Input
              placeholder="Search by customer name or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>Add Customer</span>
          </Button>
        </div>

        {customersQuery.isLoading ? (
          <Spinner label="Loading customers..." />
        ) : customers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No customers found"
            description="Save regular customers to keep their phone numbers, addresses, and order history handy."
            action={
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="h-4 w-4" />
                <span>Add First Customer</span>
              </Button>
            }
          />
        ) : (
          <CustomerTable customers={customers} />
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Add New Customer"
        >
          <CustomerForm
            onSubmit={handleCreate}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createCustomerMutation.isPending}
          />
        </Modal>
      </div>
    </PageLayout>
  );
}
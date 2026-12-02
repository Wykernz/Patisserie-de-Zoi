import { CakeSlice, Plus } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useToast } from '../components/ui/Toast.jsx';
import { ProductFilterBar } from '../features/products/components/ProductFilterBar.jsx';
import { ProductForm } from '../features/products/components/ProductForm.jsx';
import { ProductTable } from '../features/products/components/ProductTable.jsx';
import { useCreateProduct } from '../features/products/hooks/useCreateProduct.js';
import { useProducts } from '../features/products/hooks/useProducts.js';
import { useUpdateProduct } from '../features/products/hooks/useUpdateProduct.js';

export default function ProductsPage() {
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const productsQuery = useProducts({ search, category });
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();

  function openCreateModal() {
    setEditingProduct(null);
    setIsModalOpen(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setIsModalOpen(true);
  }

  function handleSaveProduct(payload) {
    if (editingProduct) {
      updateMutation.mutate(
        { id: editingProduct.id, payload },
        {
          onSuccess: () => {
            showToast('Product updated.');
            setIsModalOpen(false);
          },
          onError: (err) => showToast(err.message, 'error'),
        },
      );
    } else {
      createMutation.mutate(payload, {
        onSuccess: () => {
          showToast('New product added to menu.');
          setIsModalOpen(false);
        },
        onError: (err) => showToast(err.message, 'error'),
      });
    }
  }

  const products = productsQuery.data || [];

  return (
    <PageLayout title="Products & Menu">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ProductFilterBar
            search={search}
            category={category}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
          />
          <Button onClick={openCreateModal}>
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </Button>
        </div>

        {productsQuery.isLoading ? (
          <Spinner label="Loading menu..." />
        ) : products.length === 0 ? (
          <EmptyState
            icon={CakeSlice}
            title="No products found"
            description="Add your cakes, pastries, and custom menu items with manual or recipe-based costing."
            action={
              <Button onClick={openCreateModal}>
                <Plus className="h-4 w-4" />
                <span>Add First Product</span>
              </Button>
            }
          />
        ) : (
          <ProductTable products={products} onEdit={openEditModal} />
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingProduct ? `Edit ${editingProduct.name}` : 'Add New Product'}
          maxWidth="max-w-2xl"
        >
          <ProductForm
            initialProduct={editingProduct}
            onSubmit={handleSaveProduct}
            onCancel={() => setIsModalOpen(false)}
            isSubmitting={createMutation.isPending || updateMutation.isPending}
          />
        </Modal>
      </div>
    </PageLayout>
  );
}
import { Input } from '../../../components/ui/Input.jsx';
import { Select } from '../../../components/ui/Select.jsx';
import { PRODUCT_CATEGORIES } from '../../../constants/productCategories.js';

export function ProductFilterBar({ search, category, onSearchChange, onCategoryChange }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-2/3">
      <Input
        placeholder="Search menu items..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select
        placeholder="All Categories"
        options={PRODUCT_CATEGORIES}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      />
    </div>
  );
}
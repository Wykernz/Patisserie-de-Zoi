import { Select } from '../../../components/ui/Select.jsx';
import { EXPENSE_CATEGORIES } from '../../../constants/expenseCategories.js';

export function ExpenseCategorySelect({
  label = 'Category',
  value,
  onChange,
  includeAllOption = false,
}) {
  return (
    <Select
      label={label}
      placeholder={includeAllOption ? 'All Categories' : undefined}
      options={EXPENSE_CATEGORIES}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
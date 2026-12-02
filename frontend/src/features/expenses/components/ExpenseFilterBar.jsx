import { Button } from '../../../components/ui/Button.jsx';
import { Input } from '../../../components/ui/Input.jsx';
import { ExpenseCategorySelect } from './ExpenseCategorySelect.jsx';

export function ExpenseFilterBar({
  category,
  fromDate,
  toDate,
  onCategoryChange,
  onFromDateChange,
  onToDateChange,
  onReset,
}) {
  const hasFilters = Boolean(category || fromDate || toDate);

  return (
    <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <ExpenseCategorySelect
        label="Filter by Category"
        value={category}
        onChange={onCategoryChange}
        includeAllOption
      />
      <Input
        label="From Date"
        type="date"
        value={fromDate}
        onChange={(e) => onFromDateChange(e.target.value)}
      />
      <Input
        label="To Date"
        type="date"
        value={toDate}
        onChange={(e) => onToDateChange(e.target.value)}
      />
      <div>
        {hasFilters && (
          <Button variant="outline" onClick={onReset} className="w-full sm:w-auto">
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
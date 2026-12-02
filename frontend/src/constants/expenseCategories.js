export const EXPENSE_CATEGORIES = [
  { value: 'rent', label: 'Rent & Space' },
  { value: 'utilities', label: 'Utilities (LPG, Electricity, Water)' },
  { value: 'packaging', label: 'Packaging & Boxes' },
  { value: 'salaries', label: 'Staff & Helper Pay' },
  { value: 'marketing', label: 'Marketing & Ads' },
  { value: 'other', label: 'Other Expenses' },
];

export function getExpenseCategoryLabel(value) {
  const found = EXPENSE_CATEGORIES.find((item) => item.value === value);
  return found ? found.label : value;
}
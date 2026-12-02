export const PRODUCT_CATEGORIES = [
  { value: 'cake', label: 'Cake' },
  { value: 'pastry', label: 'Pastry' },
  { value: 'bread', label: 'Bread' },
  { value: 'custom', label: 'Custom Order' },
];

export function getProductCategoryLabel(value) {
  const found = PRODUCT_CATEGORIES.find((item) => item.value === value);
  return found ? found.label : value;
}
import { Badge } from '../../../components/ui/Badge.jsx';

export function StockLevelBadge({ stockQty, reorderLevel }) {
  const isOut = Number(stockQty) <= 0;
  const isLow = Number(stockQty) <= Number(reorderLevel);

  if (isOut) {
    return <Badge variant="danger">Out of Stock</Badge>;
  }
  if (isLow) {
    return <Badge variant="warning">Low Stock</Badge>;
  }
  return <Badge variant="success">In Stock</Badge>;
}
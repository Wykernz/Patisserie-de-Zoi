import { Badge } from '../../../components/ui/Badge.jsx';
import { ORDER_STATUS_META } from '../../../constants/orderStatus.js';

export function OrderStatusBadge({ status }) {
  const meta = ORDER_STATUS_META[status] || { label: status, variant: 'neutral' };
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}
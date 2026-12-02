import { Button } from '../../../components/ui/Button.jsx';
import { ORDER_STATUS_META } from '../../../constants/orderStatus.js';

export function OrderStatusActions({ currentStatus, onChangeStatus, isUpdating }) {
  const meta = ORDER_STATUS_META[currentStatus];
  const nextStatuses = meta?.nextStatuses || [];

  if (nextStatuses.length === 0) {
    return (
      <p className="text-xs text-stone-500">
        This order is <strong>{meta?.label || currentStatus}</strong> and has no further status
        steps.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {nextStatuses.map((nextStatus) => {
        const nextMeta = ORDER_STATUS_META[nextStatus];
        const isCancel = nextStatus === 'cancelled';
        return (
          <Button
            key={nextStatus}
            size="sm"
            variant={isCancel ? 'danger' : 'primary'}
            disabled={isUpdating}
            onClick={() => onChangeStatus(nextStatus)}
          >
            {isCancel ? 'Cancel Order' : `Mark as ${nextMeta?.label || nextStatus}`}
          </Button>
        );
      })}
    </div>
  );
}
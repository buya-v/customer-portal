import { OrderStatus } from '../../types';
import { cn } from '../../lib/utils';

interface StatusBadgeProps {
  status: OrderStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    shipped: 'bg-sky-100 text-sky-800 border-sky-200',
    delivered: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-slate-100 text-slate-800 border-slate-200',
  };

  const labels = {
    pending: 'Processing',
    shipped: 'In-Transit',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };

  return (
    <span 
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        styles[status]
      )}
      role="status"
      aria-label={`Order status is ${labels[status]}`}
    >
      {labels[status]}
    </span>
  );
};
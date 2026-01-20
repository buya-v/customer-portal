import { OrderStatus } from '../types';
import { clsx } from 'clsx';

interface StatusBadgeProps {
  status: OrderStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const styles = {
    delivered: 'bg-green-100 text-green-800 border-green-200',
    shipped: 'bg-blue-100 text-blue-800 border-blue-200',
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <span 
      className={clsx(
        'px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize',
        styles[status]
      )}
    >
      {status}
    </span>
  );
};
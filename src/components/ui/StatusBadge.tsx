import { cn } from '../../lib/utils';
import { OrderStatus } from '../../types';

interface StatusBadgeProps {
  status: OrderStatus | string;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const normalizedStatus = status.toLowerCase();
  
  const styles: Record<string, string> = {
    pending: 'bg-brand-warning/10 text-brand-warning border-brand-warning/20',
    shipped: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    'in-transit': 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    delivered: 'bg-brand-success/10 text-brand-success border-brand-success/20',
    cancelled: 'bg-red-50 text-red-600 border-red-200',
  };

  const defaultStyle = 'bg-slate-100 text-slate-600 border-slate-200';

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize',
        styles[normalizedStatus] || defaultStyle,
        className
      )}
    >
      {status.replace('-', ' ')}
    </span>
  );
};
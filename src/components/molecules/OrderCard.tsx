import { Order } from '../../types';
import { StatusBadge } from '../atoms/StatusBadge';
import { Button } from '../atoms/Button';
import { formatCurrency, formatDate } from '../../lib/utils';
import { FileText, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface OrderCardProps {
  order: Order;
  onDownloadInvoice: (id: string) => void;
}

export const OrderCard = ({ order, onDownloadInvoice }: OrderCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-card p-5 border border-slate-100 hover:border-sky-100 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-slate-900">{order.id}</h3>
            <StatusBadge status={order.status} />
          </div>
          <p className="text-sm text-slate-500">Placed on {formatDate(order.createdAt)}</p>
        </div>
        <p className="text-lg font-bold text-slate-900">{formatCurrency(order.totalAmount)}</p>
      </div>

      <div className="space-y-2 mb-6">
        {order.items.slice(0, 2).map((item) => (
          <div key={item.id} className="flex justify-between text-sm text-slate-600">
            <span>{item.quantity}x {item.name}</span>
          </div>
        ))}
        {order.items.length > 2 && (
          <p className="text-xs text-slate-400">+ {order.items.length - 2} more items</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
        <Link 
          to={`/orders/${order.id}`} 
          className="flex-1"
          tabIndex={-1}
        >
          <Button variant="outline" className="w-full">
            <Truck className="w-4 h-4 mr-2" />
            Track Shipment
          </Button>
        </Link>
        <Button 
          variant="secondary" 
          className="flex-1" 
          onClick={() => onDownloadInvoice(order.id)}
          aria-label={`Download invoice for order ${order.id}`}
        >
          <FileText className="w-4 h-4 mr-2" />
          Invoice
        </Button>
      </div>
    </div>
  );
};
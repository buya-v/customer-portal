import { Order } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { Download, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { useState } from 'react';

interface OrderCardProps {
  order: Order;
  onTrackClick: (orderId: string) => void;
}

export const OrderCard = ({ order, onTrackClick }: OrderCardProps) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadInvoice = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDownloading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsDownloading(false);
    alert(`Invoice PDF for Order #${order.id} downloaded!`);
  };

  return (
    <div className="bg-white rounded-xl shadow-card border border-slate-100 p-6 hover:border-brand-primary/30 transition-all">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-lg font-bold text-slate-900">Order #{order.id}</h3>
            <StatusBadge status={order.status} />
          </div>
          <p className="text-slate-500 text-sm">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-900">
            {formatCurrency(order.totalAmount)}
          </p>
          <p className="text-slate-500 text-sm">{order.items.length} Items</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-slate-50">
        <Button 
          variant="outline" 
          className="flex-1 sm:flex-none"
          onClick={handleDownloadInvoice}
          isLoading={isDownloading}
        >
          <Download className="w-4 h-4" />
          Invoice
        </Button>
        
        {order.status !== 'cancelled' && (
          <Button 
            className="flex-1 sm:flex-none"
            onClick={() => onTrackClick(order.id)}
          >
            Track Shipment
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
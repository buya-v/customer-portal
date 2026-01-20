import React, { useState } from 'react';
import { Order } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { Package, Download, ChevronRight } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onTrack: (order: Order) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onTrack }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadInvoice = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDownloading(true);
    // Simulate PDF generation delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsDownloading(false);
    alert(`Invoice for ${order.id} downloaded!`);
  };

  return (
    <div className="bg-white rounded-lg shadow-card border border-slate-200 overflow-hidden hover:border-primary/50 transition-colors">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-slate-900">{order.id}</h3>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-sm text-slate-500">Placed on {order.date}</p>
          </div>
          <p className="text-lg font-bold text-slate-900">
            ${order.total.toFixed(2)}
          </p>
        </div>

        <div className="space-y-2 mb-6">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-slate-600">
              <span>{item.quantity}x {item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
          {order.status !== 'pending' && order.status !== 'cancelled' && (
            <Button
              onClick={() => onTrack(order)}
              variant="outline"
              className="flex-1 sm:flex-none"
            >
              <Package className="w-4 h-4 mr-2" />
              Track Shipment
            </Button>
          )}
          
          <Button
            onClick={handleDownloadInvoice}
            variant="ghost"
            isLoading={isDownloading}
            className="flex-1 sm:flex-none text-primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Invoice
          </Button>

          <div className="ml-auto hidden sm:block">
             <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

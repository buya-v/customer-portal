import React, { useState } from 'react';
import { Order } from '../types';
import { StatusBadge } from './StatusBadge';
import { TrackingTimeline } from './TrackingTimeline';
import { Download, ChevronDown, ChevronUp, Package, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { useStore } from '../store/store';

interface OrderCardProps {
  order: Order;
}

export const OrderCard = ({ order }: OrderCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { downloadInvoice } = useStore();

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDownloading(true);
    await downloadInvoice(order.id);
    setIsDownloading(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-card border border-slate-100 overflow-hidden transition-all hover:shadow-md">
      <div 
        className="p-4 sm:p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
        role="button"
        aria-expanded={isExpanded}
        tabIndex={0}
      >
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-slate-900">{order.id}</span>
              <StatusBadge status={order.status} />
            </div>
            <span className="text-sm text-slate-500">
              Placed on {format(new Date(order.created_at), 'MMMM d, yyyy')}
            </span>
          </div>
          
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="font-mono font-bold text-lg text-slate-900">
              ${order.total_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            {isExpanded ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 sm:px-6 pb-6 border-t border-slate-100 bg-slate-50/50">
          {/* Order Items */}
          <div className="mt-4">
            <h4 className="text-sm font-medium text-slate-700 mb-2">Items</h4>
            <ul className="space-y-2">
              {order.items.map(item => (
                <li key={item.id} className="text-sm flex justify-between">
                  <span className="text-slate-600">{item.quantity}x {item.name}</span>
                  <span className="text-slate-900 font-medium">${item.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions Bar */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors h-touch"
            >
              {isDownloading ? (
                <span className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <Download className="w-4 h-4" />
              )}
              {isDownloading ? 'Generating...' : 'Download Invoice'}
            </button>

            {order.status === 'shipped' && (
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-sky-700 transition-colors h-touch shadow-sm">
                <MapPin className="w-4 h-4" />
                Track Shipment
              </button>
            )}
          </div>

          {/* Tracking Module */}
          {order.shipment && (
            <div className="mt-6 bg-white p-4 rounded-md border border-slate-200">
               <div className="flex items-center gap-2 mb-2">
                 <Package className="w-5 h-5 text-primary" />
                 <span className="font-semibold text-slate-900">Carrier: {order.shipment.carrier}</span>
                 <span className="text-sm text-slate-500">({order.shipment.tracking_number})</span>
               </div>
               <TrackingTimeline milestones={order.shipment.milestones} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

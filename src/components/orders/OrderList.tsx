import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { OrderCard } from './OrderCard';
import { Search, Filter } from 'lucide-react';
import { OrderStatus } from '../../types';

interface OrderListProps {
  onTrackOrder: (id: string) => void;
}

export const OrderList: React.FC<OrderListProps> = ({ onTrackOrder }) => {
  const { orders, statusFilter, setStatusFilter, searchQuery, setSearchQuery } = useStore();

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  const handleDownload = (id: string) => {
    alert(`Downloading invoice for ${id}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search orders by ID or item..."
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {(['all', 'pending', 'shipped', 'delivered'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status as OrderStatus | 'all')}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                statusFilter === status 
                  ? 'bg-primary text-white' 
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status === 'all' ? 'All Orders' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredOrders.length > 0 ? (
          filteredOrders.map(order => (
            <OrderCard 
              key={order.id} 
              order={order} 
              onTrackClick={onTrackOrder}
              onDownloadInvoice={handleDownload}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500">
            <Filter className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No orders found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
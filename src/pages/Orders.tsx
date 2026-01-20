import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { OrderCard } from '../components/orders/OrderCard';
import { Button } from '../components/ui/Button';
import { OrderStatus } from '../types';
import { Search } from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const { orders, filterOrders, setView } = useStore();
  const [activeFilter, setActiveFilter] = useState<OrderStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleTrack = (id: string) => {
    // In a real app, set the active shipment by order ID here
    console.log(`Tracking order ${id}`);
    setView('tracking');
  };

  const handleDownload = (id: string) => {
    alert(`Downloading invoice for ${id}...`);
  };

  // Combine status filter and fuzzy text search
  const displayOrders = orders.filter(order => {
    const matchesStatus = activeFilter === 'all' || order.status === activeFilter;
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Order History</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search Order ID..."
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none w-full sm:w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2 pb-2">
        {(['all', 'pending', 'shipped', 'delivered', 'cancelled'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setActiveFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${ 
              activeFilter === status 
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {displayOrders.length > 0 ? (
          displayOrders.map(order => (
            <OrderCard 
              key={order.id} 
              order={order} 
              onTrack={handleTrack}
              onDownload={handleDownload}
            />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-lg border border-dashed border-slate-300">
            No orders found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};
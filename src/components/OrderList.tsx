import { Search } from 'lucide-react';
import { useOrderStore } from '../store/useOrderStore';
import { OrderCard } from './OrderCard';
import { OrderStatus } from '../types';

export const OrderList = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    statusFilter, 
    setStatusFilter, 
    filteredOrders 
  } = useOrderStore();

  const orders = filteredOrders();

  return (
    <div className="space-y-6">
      {/* Controls Area */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search by Order ID or Item Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none h-touch text-base"
            aria-label="Search orders"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
          className="h-touch px-4 py-2 border border-slate-300 rounded-md bg-white text-slate-700 font-medium focus:ring-2 focus:ring-primary outline-none min-w-[200px]"
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Grid */}
      {orders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
          <p className="text-slate-500 text-lg">No orders found matching your criteria.</p>
          <button 
            onClick={() => { setSearchQuery(''); setStatusFilter('all'); }}
            className="mt-4 text-primary font-medium hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
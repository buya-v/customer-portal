import { useEffect, useState } from 'react';
import { useStore } from '../store/store';
import { OrderCard } from './OrderCard';
import { LogOut, Filter, RefreshCw } from 'lucide-react';
import { OrderStatus } from '../types';
import { clsx } from 'clsx';

export const Dashboard = () => {
  const { user, orders, logout, fetchOrders, isLoading } = useStore();
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const filters: (OrderStatus | 'all')[] = ['all', 'pending', 'shipped', 'delivered', 'cancelled'];

  return (
    <div className="min-h-screen bg-site">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <h1 className="font-bold text-xl text-slate-900 hidden sm:block">Customer Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600 hidden sm:block">Welcome, {user?.name}</span>
            <button 
              onClick={logout}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Your Orders</h2>
            <p className="text-slate-500">Manage shipments and download invoices</p>
          </div>
          
          <button 
            onClick={() => fetchOrders()}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-sky-700 self-start sm:self-auto"
          >
            <RefreshCw className={clsx("w-4 h-4", isLoading && "animate-spin")} />
            Refresh Data
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0 mr-1" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                filter === f 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Order Grid */}
        {isLoading && orders.length === 0 ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map(order => (
                <OrderCard key={order.id} order={order} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
                <p className="text-slate-500">No orders found matching this filter.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
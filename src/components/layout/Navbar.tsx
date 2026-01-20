import { Package, LayoutDashboard, Truck, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

export const Navbar = () => {
  const { activeTab, setTab, user, logout } = useStore();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'tracking', label: 'Live Map', icon: Truck },
  ] as const;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
             <div className="bg-brand-primary text-white p-1.5 rounded-lg">
               <Package className="w-6 h-6" />
             </div>
             <span className="font-bold text-xl tracking-tight text-slate-900">Portal</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  activeTab === item.id 
                    ? 'bg-brand-primary/10 text-brand-primary' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
             <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                <p className="text-xs text-slate-500">Customer</p>
             </div>
             <button 
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="Sign Out"
             >
               <LogOut className="w-5 h-5" />
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Nav Bar (Bottom on smaller screens usually, but simpler here for strict spec compliance on responsive grids) */}
      <div className="md:hidden border-t border-slate-100 flex justify-around p-2 bg-white">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'flex flex-col items-center p-2 rounded-lg text-xs font-medium',
              activeTab === item.id ? 'text-brand-primary bg-brand-primary/5' : 'text-slate-500'
            )}
          >
            <item.icon className="w-5 h-5 mb-1" />
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};
import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut, LayoutGrid, UserCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export const Layout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-bg-site flex flex-col md:flex-row">
      {/* Sidebar / Mobile Header */}
      <aside className="bg-white border-r border-slate-200 md:w-64 flex-shrink-0">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-primary">Portal</h1>
        </div>
        
        <nav className="p-4 space-y-1">
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 text-primary font-medium rounded-lg">
            <LayoutGrid size={20} />
            Orders
          </div>
          <div className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg cursor-pointer">
            <UserCircle size={20} />
            Profile
          </div>
        </nav>

        <div className="p-4 mt-auto border-t border-slate-100 md:absolute md:bottom-0 md:w-full">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
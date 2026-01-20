import React from 'react';
import { useStore } from '../../store/useStore';
import { LogOut, Menu, UserCircle } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useStore();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center px-4 justify-between sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
          aria-label="Open Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="font-bold text-xl text-brand-primary flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
            CP
          </div>
          <span className="hidden sm:inline">CustomerPortal</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-medium text-slate-900">{user?.name}</span>
          <span className="text-xs text-slate-500">{user?.role}</span>
        </div>
        <UserCircle className="w-8 h-8 text-slate-400 md:hidden" />
        <Button variant="ghost" onClick={logout} className="text-slate-600" aria-label="Sign Out">
          <LogOut className="w-5 h-5 md:mr-2" />
          <span className="hidden md:inline">Sign Out</span>
        </Button>
      </div>
    </header>
  );
};
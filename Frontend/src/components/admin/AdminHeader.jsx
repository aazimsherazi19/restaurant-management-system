/**
 * Admin Top Header — Redesigned for Desi Zaika
 * Breadcrumbs, database connection indicator, admin profile, and responsive mobile toggle.
 */

import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ROUTE_NAMES = {
  '/admin': 'Executive Analytics Overview',
  '/admin/orders': 'Live Kitchen & Order Queue',
  '/admin/menu': 'Menu Dishes & Pricing',
  '/admin/categories': 'Food Catalog Categories',
};

const AdminHeader = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const currentTitle = ROUTE_NAMES[location.pathname] || 'Administration Portal';

  return (
    <header className="bg-white border-b border-stone-200/90 h-18 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Mobile Sidebar Hamburger Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl border border-stone-200 text-slate-700 hover:bg-stone-50 transition"
          aria-label="Open sidebar"
        >
          <span className="text-lg leading-none">☰</span>
        </button>

        <div>
          <h2 className="text-sm sm:text-base font-black text-slate-900 font-serif leading-tight">
            {currentTitle}
          </h2>
          <div className="flex items-center space-x-2 mt-0.5 text-[11px] text-slate-500 font-medium">
            <span className="inline-flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>MySQL:</span>
              <code className="text-primary-900 font-bold bg-stone-100 px-1 py-0.2 rounded">
                restaurant_db
              </code>
            </span>
            <span className="hidden sm:inline text-stone-300">•</span>
            <span className="hidden sm:inline">Currency: PKR (Rs.)</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Admin Profile Pill */}
        <div className="flex items-center space-x-2.5 pl-3 border-l border-stone-200">
          <div className="w-9 h-9 rounded-xl bg-primary-900 text-amber-300 font-black text-sm flex items-center justify-center shadow-2xs">
            {user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="hidden sm:block text-right">
            <span className="block text-xs font-bold text-slate-900 leading-tight">
              {user?.name || 'Tariq Mehmood'}
            </span>
            <span className="inline-block text-[10px] font-extrabold text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.2 rounded uppercase">
              {user?.role || 'admin'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="text-xs font-bold px-3 py-1.5 rounded-xl border border-stone-200 text-slate-600 hover:text-rose-700 hover:border-rose-300 hover:bg-rose-50 transition shadow-2xs"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;

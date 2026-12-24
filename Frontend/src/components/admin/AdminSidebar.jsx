/**
 * Admin Sidebar Navigation — Redesigned for Desi Zaika
 * Professional SaaS sidebar, active indicators, responsive mobile drawer support, and logout.
 */

import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();

  const navLinkClass = ({ isActive }) =>
    `flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-sm'
        : 'text-stone-300 hover:bg-white/10 hover:text-white'
    }`;

  const sidebarContent = (
    <div className="w-64 bg-[#1e050d] text-white min-h-screen flex flex-col border-r border-[#3a0b1b]">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#3a0b1b]">
        <Link to="/admin" onClick={onClose} className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center text-xl font-black shadow-xs">
            🍲
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight text-white leading-tight font-serif">
              Desi Zaika
            </h1>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 block">
              Admin Portal (PKR)
            </span>
          </div>
        </Link>
      </div>

      {/* Nav Menu Links */}
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/admin" end onClick={onClose} className={navLinkClass}>
          <span className="text-base">📊</span>
          <span>Analytics Overview</span>
        </NavLink>

        <NavLink to="/admin/orders" onClick={onClose} className={navLinkClass}>
          <span className="text-base">📦</span>
          <span>Live Orders Queue</span>
        </NavLink>

        <NavLink to="/admin/menu" onClick={onClose} className={navLinkClass}>
          <span className="text-base">🍽️</span>
          <span>Menu Dishes</span>
        </NavLink>

        <NavLink to="/admin/categories" onClick={onClose} className={navLinkClass}>
          <span className="text-base">📑</span>
          <span>Food Categories</span>
        </NavLink>
      </nav>

      {/* Footer Navigation */}
      <div className="p-4 border-t border-[#3a0b1b] space-y-2">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center space-x-2 text-xs font-semibold text-amber-200 hover:text-white px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition"
        >
          <span>←</span>
          <span>Return to Customer Site</span>
        </Link>

        <button
          type="button"
          onClick={() => {
            if (onClose) onClose();
            logout();
          }}
          className="w-full flex items-center space-x-2 text-xs font-semibold text-rose-300 hover:text-rose-100 px-3.5 py-2.5 rounded-xl hover:bg-rose-950/40 transition"
        >
          <span>🚪</span>
          <span>Sign Out Admin</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onClose}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-[#1e050d] animate-in slide-in-from-left duration-200 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;

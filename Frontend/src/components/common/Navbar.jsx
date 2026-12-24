/**
 * Customer Navigation Bar — Redesigned for Desi Zaika
 * Full-width responsive header, royal Pakistani branding, responsive mobile drawer.
 */

import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../utils/formatCurrency';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount, subtotal, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold tracking-wide transition-all duration-200 relative py-1.5 ${
      isActive
        ? 'text-primary-800 font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-800 after:rounded-full'
        : 'text-slate-600 hover:text-primary-800 hover:after:w-full'
    }`;

  return (
    <>
      {/* Top Pakistani Info Bar (Full-Width) */}
      <div className="w-full bg-[#3d0814] text-amber-100 text-xs py-2 px-4 sm:px-6 lg:px-10 xl:px-16 border-b border-primary-950/40">
        <div className="w-full flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-2 text-[11px] sm:text-xs">
            <span className="text-base leading-none">🇵🇰</span>
            <span className="font-bold tracking-wide text-white">Desi Zaika Restaurant</span>
            <span className="text-amber-400">•</span>
            <span className="text-amber-200/90 hidden sm:inline">Authentic Royal Moghlai & BBQ</span>
            <span className="text-amber-400">•</span>
            <span className="text-amber-300 font-bold">Currency: PKR (Rs.)</span>
          </div>
          <div className="flex items-center space-x-3 text-[11px] sm:text-xs text-amber-200/90 ml-auto sm:ml-0">
            <span className="hidden md:inline">Express Delivery: Karachi, Lahore, Islamabad, Rawalpindi</span>
            <span className="hidden md:inline text-amber-400">•</span>
            <a
              href="tel:+923001122334"
              className="font-bold text-amber-300 hover:text-white transition flex items-center space-x-1"
            >
              <span>📞</span>
              <span>+92-300-1122334</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar (Full-Width) */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-800 to-primary-950 flex items-center justify-center text-2xl shadow-md group-hover:scale-105 transition-transform duration-200">
              🍲
            </div>
            <div>
              <span className="block text-2xl font-black tracking-tight text-slate-900 font-serif leading-none group-hover:text-primary-800 transition-colors">
                Desi Zaika
              </span>
              <span className="block text-[10px] font-extrabold uppercase tracking-widest text-saffron-600 mt-1">
                Royal Pakistani Taste & BBQ
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              Food Menu
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/orders" className={navLinkClass}>
                My Orders
              </NavLink>
            )}
            {isAdmin && (
              <NavLink
                to="/admin"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-primary-50 text-primary-900 border border-primary-200/80 rounded-xl text-xs font-bold hover:bg-primary-100 hover:border-primary-300 transition shadow-2xs"
              >
                <span>📊</span>
                <span>Admin Portal</span>
              </NavLink>
            )}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Cart Trigger Button */}
            <button
              type="button"
              onClick={openCart}
              className="relative flex items-center space-x-2.5 bg-primary-800 hover:bg-primary-900 text-white px-3.5 sm:px-4 py-2.5 rounded-xl font-bold shadow-sm hover:shadow transition-all duration-200 active:scale-95"
              aria-label="Open Cart"
            >
              <span className="text-base sm:text-lg">🛒</span>
              <span className="text-xs sm:text-sm hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="bg-saffron-500 text-slate-950 text-xs font-black rounded-full h-5 min-w-5 px-1.5 flex items-center justify-center shadow-xs">
                  {itemCount}
                </span>
              )}
              {subtotal > 0 && (
                <span className="border-l border-primary-700/80 pl-2 text-xs font-bold text-amber-200 hidden md:inline">
                  {formatPKR(subtotal)}
                </span>
              )}
            </button>

            {/* Desktop Auth Section */}
            <div className="hidden sm:flex items-center space-x-2">
              {isAuthenticated ? (
                <div className="flex items-center space-x-2.5 pl-2 border-l border-stone-200">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-primary-900 font-black text-sm flex items-center justify-center border border-amber-200">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="hidden xl:block text-left">
                    <span className="block text-xs font-bold text-slate-900 leading-tight">
                      {user?.name}
                    </span>
                    <span className="block text-[10px] font-bold text-saffron-700 uppercase">
                      {user?.role}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                    title="Sign Out"
                  >
                    <span className="text-sm">🚪</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-primary-800 rounded-xl hover:bg-stone-100 transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl shadow-xs transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-stone-100 border border-stone-200 transition"
              aria-label="Toggle Navigation Menu"
            >
              <span className="text-xl leading-none">{mobileMenuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 py-4 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
            <nav className="flex flex-col space-y-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-stone-50"
              >
                🏠 Home
              </NavLink>
              <NavLink
                to="/menu"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-stone-50"
              >
                📜 Food Menu
              </NavLink>
              {isAuthenticated && (
                <NavLink
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-bold text-slate-800 hover:bg-stone-50"
                >
                  📦 My Orders
                </NavLink>
              )}
              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-bold text-primary-900 bg-primary-50 border border-primary-200"
                >
                  📊 Admin Dashboard
                </NavLink>
              )}
            </nav>

            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              {isAuthenticated ? (
                <div className="flex items-center justify-between p-2 bg-stone-50 rounded-xl">
                  <div>
                    <span className="block text-xs font-bold text-slate-900">{user?.name}</span>
                    <span className="block text-[10px] text-slate-500">{user?.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-xs font-bold text-rose-600 hover:underline px-2 py-1"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 text-xs font-bold border border-stone-300 rounded-xl text-slate-800 hover:bg-stone-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 text-xs font-bold bg-amber-500 text-slate-950 rounded-xl shadow-xs"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;

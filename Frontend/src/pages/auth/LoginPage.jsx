/**
 * Login Page — Redesigned for Desi Zaika
 * Professional split card layout, password visibility toggle, error handling,
 * and quick autofill test credentials for university evaluators.
 */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await login({ email, password });
      if (res?.data?.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err?.message || 'Login failed. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  // Quick Demo Autofill helpers
  const fillCustomer = () => {
    setEmail('ahmed.khan@example.com');
    setPassword('password123');
    setError('');
  };

  const fillAdmin = () => {
    setEmail('admin@desizaika.pk');
    setPassword('admin123');
    setError('');
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#fdfbf7]">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-stone-200/90 shadow-warm-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Side: Brand Showcase (5 cols) */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#2a040d] via-[#4c0519] to-[#1a0207] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <span className="text-3xl">🍲</span>
              <span className="text-2xl font-black font-serif tracking-tight text-white">
                Desi Zaika
              </span>
            </Link>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-amber-300 bg-amber-400/20 px-2.5 py-0.5 rounded-full border border-amber-300/30">
              Royal Pakistani Taste
            </span>
            <p className="text-xs text-amber-100/80 leading-relaxed font-light">
              Sign in to place food delivery orders, track active orders, or manage the restaurant portal.
            </p>
          </div>

          <div className="relative z-10 pt-10 border-t border-white/10 space-y-2 text-xs text-stone-300">
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>100% Halal certified ingredients</span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>Cash on delivery in Pakistani Rupees</span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>Karachi, Lahore & Islamabad coverage</span>
            </p>
          </div>
        </div>

        {/* Right Side: Form (7 cols) */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 font-serif tracking-tight">
              Welcome Back
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter your email and password to access your account.
            </p>
          </div>

          {/* Quick Demo Credentials Box */}
          <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 text-xs space-y-2">
            <span className="font-extrabold text-amber-950 block">⚡ Quick Demo Test Credentials:</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={fillCustomer}
                className="py-2 px-2.5 bg-white border border-amber-300 rounded-xl font-bold text-amber-900 hover:bg-amber-100 transition text-[11px] text-center shadow-2xs"
              >
                👤 Customer (Ahmed)
              </button>
              <button
                type="button"
                onClick={fillAdmin}
                className="py-2 px-2.5 bg-white border border-amber-300 rounded-xl font-bold text-amber-900 hover:bg-amber-100 transition text-[11px] text-center shadow-2xs"
              >
                👑 Admin (Tariq)
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-bold flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="e.g. ahmed.khan@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-[11px] font-bold text-primary-800 hover:underline"
                >
                  {showPassword ? 'Hide Password' : 'Show Password'}
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-primary-800 hover:bg-primary-900 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider shadow-sm hover:shadow transition-all duration-200 active:scale-98 disabled:opacity-50"
            >
              {submitting ? 'Authenticating...' : 'Sign In to Account'}
            </button>
          </form>

          {/* Register Link */}
          <div className="pt-2 text-center text-xs text-slate-500">
            Don&apos;t have an account yet?{' '}
            <Link to="/register" className="font-bold text-primary-800 hover:underline">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

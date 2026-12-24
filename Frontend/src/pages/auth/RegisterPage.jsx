/**
 * Customer Registration Page — Redesigned for Desi Zaika
 * Professional split card layout, phone validation for Pakistan, and password visibility toggle.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+92-300-');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);

    try {
      await register({ name, email, password, phone });
      navigate('/');
    } catch (err) {
      setError(err?.message || 'Registration failed. Please verify your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#fdfbf7]">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-stone-200/90 shadow-warm-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Side: Brand Banner (5 cols) */}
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
              New Customer Account
            </span>
            <p className="text-xs text-amber-100/80 leading-relaxed font-light">
              Join thousands of foodies across Pakistan enjoying authentic BBQ, Biryanis, and Karahis delivered hot.
            </p>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 space-y-2 text-xs text-stone-300">
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>Fast 1-click checkout with saved address</span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>Real-time delivery order tracking</span>
            </p>
            <p className="flex items-center space-x-2">
              <span className="text-amber-400">✓</span>
              <span>Complete order history & invoices</span>
            </p>
          </div>
        </div>

        {/* Right Side: Registration Form (7 cols) */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 font-serif tracking-tight">
              Create an Account
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Enter your contact details to start ordering authentic Pakistani cuisine.
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-bold flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ali Raza, Hamza Sheikh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="e.g. ali.raza@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number (+92) *
              </label>
              <input
                type="tel"
                required
                placeholder="+92-300-1234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Password (Min. 6 chars) *
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-[11px] font-bold text-primary-800 hover:underline"
                >
                  {showPassword ? 'Hide Password' : 'Show Password'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Choose a secure password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-primary-800 hover:bg-primary-900 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider shadow-sm hover:shadow transition-all duration-200 active:scale-98 disabled:opacity-50"
            >
              {submitting ? 'Registering...' : 'Create Account & Start Ordering'}
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary-800 hover:underline">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

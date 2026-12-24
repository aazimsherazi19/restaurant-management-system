/**
 * Customer Checkout Page — Redesigned for Desi Zaika
 * Full-width 2-column responsive checkout, Pakistani city selectors, transactional order placement,
 * and high-end confirmed order receipt view.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { createOrderApi } from '../../api/orderApi';
import { formatPKR } from '../../utils/formatCurrency';
import { getDishImage } from '../../utils/foodImages';

const PAKISTANI_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Peshawar',
  'Faisalabad',
  'Multan',
  'Hyderabad',
  'Quetta',
  'Gujranwala',
];

const CheckoutPage = () => {
  const { user, isAuthenticated } = useAuth();
  const { cart, total, subtotal, deliveryFee, clearCart } = useCart();

  const [city, setCity] = useState('Karachi');
  const [streetAddress, setStreetAddress] = useState(
    user?.email === 'ahmed.khan@example.com' ? 'House 42, Block 5, Gulshan-e-Iqbal' : ''
  );
  const [phone, setPhone] = useState(user?.phone || '+92-300-1234567');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null);

  // If user is not authenticated
  if (!isAuthenticated) {
    return (
      <div className="w-full py-24 px-4 sm:px-6 lg:px-10 flex items-center justify-center min-h-[70vh]">
        <div className="bg-white p-10 sm:p-14 rounded-3xl border border-stone-200 shadow-sm text-center max-w-md w-full">
          <span className="text-5xl block mb-4">🔐</span>
          <h2 className="text-2xl font-black text-slate-900 font-serif tracking-tight">Login Required</h2>
          <p className="text-xs text-slate-500 mt-2 mb-8 leading-relaxed">
            Please log in or create an account to finalize your order with delivery details.
          </p>
          <div className="flex gap-3">
            <Link
              to="/login"
              state={{ from: { pathname: '/checkout' } }}
              className="flex-1 py-3 bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs rounded-xl shadow-xs text-center transition"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs text-center transition"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If cart is empty and no order just placed
  if (cart.length === 0 && !placedOrder) {
    return (
      <div className="w-full py-24 px-4 sm:px-6 lg:px-10 flex items-center justify-center min-h-[70vh]">
        <div className="bg-white p-10 sm:p-14 rounded-3xl border border-stone-200 shadow-sm text-center max-w-md w-full">
          <span className="text-5xl block mb-4">🛒</span>
          <h2 className="text-2xl font-black text-slate-900 font-serif tracking-tight">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 mt-2 mb-8 leading-relaxed">
            Please select your favorite Pakistani dishes from our menu before proceeding to checkout.
          </p>
          <Link
            to="/menu"
            className="inline-block w-full py-3.5 bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition"
          >
            Explore Menu Now
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError(null);

    if (!streetAddress.trim()) {
      setError('Please provide a complete street delivery address.');
      return;
    }

    setLoading(true);

    const fullAddress = `${streetAddress.trim()}, ${city}${
      specialInstructions ? ` (Note: ${specialInstructions.trim()})` : ''
    }`;

    const payload = {
      delivery_address: fullAddress,
      items: cart.map((item) => ({
        item_id: item.item_id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await createOrderApi(payload);

      if (response?.data) {
        setPlacedOrder(response.data);
        clearCart();
      }
    } catch (err) {
      setError(err?.message || 'Order placement failed. Please verify item availability.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
      {/* 1. Order Confirmed Success Screen */}
      {placedOrder ? (
        <div className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded-3xl border border-emerald-200 shadow-lg text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-800 text-4xl flex items-center justify-center mx-auto mb-5 shadow-xs">
            ✓
          </div>
          <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider mb-2">
            Order Confirmed (Cash on Delivery)
          </span>
          <h1 className="text-3xl font-black text-slate-900 font-serif tracking-tight">
            Order #{placedOrder.order_id} Received!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 mb-8 leading-relaxed max-w-lg mx-auto">
            Shukriya! Our kitchen has received your order and our chefs are preparing your authentic meal fresh. Estimated delivery: <strong>35–45 minutes</strong>.
          </p>

          <div className="bg-stone-50 rounded-2xl p-6 text-left text-xs sm:text-sm space-y-3 mb-8 border border-stone-200/90">
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-slate-500">Customer Name:</span>
              <span className="font-bold text-slate-900">{placedOrder.customer_name || user?.name}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-slate-500">Contact Phone:</span>
              <span className="font-bold text-slate-900">{phone}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-slate-500">Delivery Address:</span>
              <span className="font-bold text-slate-900 max-w-xs text-right truncate">
                {placedOrder.delivery_address}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-slate-600 font-bold">Total Bill (PKR):</span>
              <span className="text-xl font-black text-primary-900">
                {formatPKR(placedOrder.total_amount_pkr)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/orders"
              className="flex-1 py-3.5 bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition"
            >
              Track Order in &apos;My Orders&apos; →
            </Link>
            <Link
              to="/menu"
              className="flex-1 py-3.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition"
            >
              Return to Menu
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Page Title */}
          <div className="w-full mb-8 pb-6 border-b border-stone-200/90">
            <span className="text-xs font-bold uppercase tracking-wider text-primary-800 block mb-1">
              Finalize Delivery
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
              Checkout & Delivery Details
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Provide your delivery address across Pakistan. Pay cash on delivery (COD).
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-8 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs font-bold flex items-center justify-between">
              <span>⚠️ {error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>
          )}

          {/* 2-Column Full-Width Checkout Grid */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column (7 cols): Delivery Form */}
            <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-6">
              {/* Recipient Details Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-2xs space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 font-serif border-b border-stone-100 pb-3 flex items-center space-x-2">
                  <span>👤</span>
                  <span>Recipient Information</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      disabled
                      value={user?.name || ''}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50 text-slate-600 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Account Email
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || ''}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50 text-slate-600 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Phone Number (+92) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92-300-1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Our delivery rider will call this number upon arrival.
                  </span>
                </div>
              </div>

              {/* Delivery Address Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-2xs space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 font-serif border-b border-stone-100 pb-3 flex items-center space-x-2">
                  <span>📍</span>
                  <span>Delivery Address (Pakistan)</span>
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-800 cursor-pointer"
                  >
                    {PAKISTANI_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Street Address / House / Flat / Area *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. House 42, Street 7, Block 5, Gulshan-e-Iqbal"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Special Cooking / Delivery Instructions (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. Extra raita & salad, less spicy, ring the doorbell twice..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                  />
                </div>
              </div>

              {/* Payment Method Badge */}
              <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4 flex items-center space-x-3 text-xs">
                <span className="text-2xl">💵</span>
                <div>
                  <strong className="text-amber-950 block">Payment Method: Cash on Delivery (COD)</strong>
                  <span className="text-amber-900/80 text-[11px]">
                    Pay the total bill in Pakistani Rupees directly upon food handover.
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary-800 hover:bg-primary-900 text-white font-extrabold rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 disabled:opacity-50"
              >
                {loading
                  ? 'Confirming Order with Kitchen...'
                  : `Confirm & Place Order (${formatPKR(total)})`}
              </button>
            </form>

            {/* Right Column (5 cols): Sticky Order Review Card */}
            <div className="lg:col-span-5 sticky top-28 bg-white rounded-3xl border border-stone-200 shadow-2xs p-6 sm:p-8 space-y-6">
              <h3 className="text-base font-extrabold text-slate-900 font-serif border-b border-stone-100 pb-3 flex items-center justify-between">
                <span>Ordered Dishes</span>
                <span className="text-xs text-slate-500 font-sans">
                  {cart.reduce((n, i) => n + i.quantity, 0)} items
                </span>
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.item_id} className="flex items-center justify-between text-xs py-1.5">
                    <div className="flex items-center space-x-3">
                      <img
                        src={getDishImage(item.name)}
                        alt={item.name}
                        className="w-10 h-10 rounded-xl object-cover border border-stone-200"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block truncate max-w-[180px]">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Qty: {item.quantity} × {formatPKR(item.price)}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="border-t border-stone-200 pt-4 space-y-2 text-xs sm:text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Standard Delivery:</span>
                  <span className="font-bold text-slate-900">{formatPKR(deliveryFee)}</span>
                </div>
                <div className="border-t border-stone-200 pt-3 flex justify-between items-baseline text-slate-900">
                  <span className="text-base font-black">Grand Total (PKR):</span>
                  <span className="text-2xl font-black text-primary-900">{formatPKR(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CheckoutPage;

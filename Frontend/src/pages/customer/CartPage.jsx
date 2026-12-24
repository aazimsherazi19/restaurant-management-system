/**
 * Customer Cart Page — Redesigned for Desi Zaika
 * Full-width 2-column layout, item thumbnails, quantity steppers, PKR calculations, and sticky checkout summary.
 */

import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../utils/formatCurrency';
import { getDishImage } from '../../utils/foodImages';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="w-full py-24 px-4 sm:px-6 lg:px-10 flex items-center justify-center min-h-[70vh]">
        <div className="bg-white p-10 sm:p-14 rounded-3xl border border-stone-200 shadow-sm text-center max-w-md w-full">
          <span className="text-6xl block mb-4">🛒</span>
          <h2 className="text-2xl font-black text-slate-900 font-serif tracking-tight">Your Cart is Empty</h2>
          <p className="text-xs text-slate-500 mt-2 mb-8 leading-relaxed">
            You haven&apos;t added any Pakistani delicacies yet. Explore our succulent BBQ, Biryanis, and Karahis!
          </p>
          <Link
            to="/menu"
            className="inline-block w-full py-3.5 bg-primary-800 hover:bg-primary-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-sm"
          >
            Browse Food Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
      {/* Title & Clear Cart Action */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-stone-200/90">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary-800 block mb-1">
            Order Review
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
            Your Food Basket
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review your dishes and specify quantities before proceeding to delivery checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-800 self-start sm:self-auto px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50/50 hover:bg-rose-50 transition"
        >
          🗑️ Clear Entire Basket
        </button>
      </div>

      {/* 2-Column Full-Width Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column (8 cols): Items Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="p-6 sm:p-8 divide-y divide-stone-100">
            {cart.map((item) => (
              <div
                key={item.item_id}
                className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Dish Info with Thumbnail */}
                <div className="flex items-center space-x-4">
                  <img
                    src={getDishImage(item.name)}
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-medium block mt-0.5">
                      Unit Price: <strong className="text-slate-700">{formatPKR(item.price)}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.item_id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-800 mt-2 inline-flex items-center space-x-1"
                    >
                      <span>✕</span>
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                {/* Quantity Controls & Line Subtotal */}
                <div className="flex items-center justify-between sm:justify-end space-x-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                  {/* Stepper */}
                  <div className="flex items-center space-x-2 bg-stone-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.item_id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-2xs text-slate-800 font-bold hover:bg-stone-200 text-sm transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-black text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.item_id, 1)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-2xs text-slate-800 font-bold hover:bg-stone-200 text-sm transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Line Total in PKR */}
                  <div className="text-right min-w-[100px]">
                    <span className="text-base sm:text-lg font-black text-primary-900 block">
                      {formatPKR(item.price * item.quantity)}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Subtotal</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-stone-50/70 p-4 sm:p-5 border-t border-stone-100 flex items-center justify-between text-xs text-slate-600">
            <Link
              to="/menu"
              className="text-primary-800 font-bold hover:underline flex items-center space-x-1"
            >
              <span>←</span>
              <span>Add more Pakistani dishes from the menu</span>
            </Link>
            <span className="text-slate-400 font-medium hidden sm:inline">
              Cash on delivery accepted in Pakistan
            </span>
          </div>
        </div>

        {/* Right Column (4 cols): Sticky Order Summary */}
        <div className="lg:col-span-4 sticky top-28 bg-white rounded-3xl border border-stone-200 shadow-2xs p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-black text-slate-900 font-serif border-b border-stone-100 pb-4">
            Bill Summary
          </h2>

          <div className="space-y-3 text-xs sm:text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Items Subtotal:</span>
              <span className="font-bold text-slate-900">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Standard Delivery (Pakistan):</span>
              <span className="font-bold text-slate-900">{formatPKR(deliveryFee)}</span>
            </div>
            <div className="border-t border-stone-200 pt-3 flex justify-between items-baseline text-slate-900">
              <span className="text-base font-black">Grand Total (PKR):</span>
              <span className="text-2xl font-black text-primary-900">{formatPKR(total)}</span>
            </div>
          </div>

          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-950 space-y-1">
            <span className="font-extrabold flex items-center space-x-1.5 text-amber-900">
              <span>🇵🇰</span>
              <span>Payment: Cash on Delivery (COD)</span>
            </span>
            <p className="text-[11px] text-amber-800/90 leading-relaxed">
              You will pay directly to our delivery courier in Pakistani Rupees upon receiving your hot food.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="w-full py-4 bg-primary-800 hover:bg-primary-900 text-white font-extrabold rounded-2xl text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 active:scale-98"
          >
            Proceed to Checkout ({formatPKR(total)})
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

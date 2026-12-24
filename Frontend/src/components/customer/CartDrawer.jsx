/**
 * Cart Drawer Slide-over Component — Redesigned for Desi Zaika
 * Modern slide-over with dark backdrop, dish thumbnails, PKR pricing breakdown, and checkout CTA.
 */

import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../utils/formatCurrency';
import { getDishImage } from '../../utils/foodImages';

const CartDrawer = () => {
  const {
    isCartOpen,
    closeCart,
    cart,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    total,
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleCheckoutClick = () => {
    closeCart();
    navigate('/checkout');
  };

  const handleViewCartClick = () => {
    closeCart();
    navigate('/cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-[#3d0814] text-white flex items-center justify-between border-b border-primary-950">
            <div className="flex items-center space-x-2.5">
              <span className="text-2xl">🛒</span>
              <div>
                <h2 className="text-lg font-black tracking-tight font-serif">Your Food Basket</h2>
                <span className="text-[11px] text-amber-200/90 font-medium">
                  {cart.reduce((n, i) => n + i.quantity, 0)} items selected
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="text-amber-200 hover:text-white text-lg p-1.5 rounded-xl hover:bg-white/10 transition"
              aria-label="Close cart drawer"
            >
              ✕
            </button>
          </div>

          {/* Drawer Body: Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-stone-100">
            {cart.length === 0 ? (
              <div className="text-center py-20 px-4">
                <span className="text-5xl block mb-4">🍽️</span>
                <h3 className="text-base font-bold text-slate-800">Your basket is empty</h3>
                <p className="text-xs text-slate-500 mt-1 mb-6 leading-relaxed">
                  Add some sizzling BBQ, Biryani, or Karahi from our Pakistani menu to get started.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigate('/menu');
                  }}
                  className="px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white text-xs font-bold rounded-xl transition shadow-xs"
                >
                  Browse Menu Now
                </button>
              </div>
            ) : (
              <div className="space-y-4 py-2">
                {cart.map((item) => (
                  <div key={item.item_id} className="flex items-center space-x-3 py-2">
                    {/* Item Thumbnail */}
                    <img
                      src={getDishImage(item.name)}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-stone-200"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {item.name}
                      </h4>
                      <span className="text-[11px] text-slate-500 block">
                        {formatPKR(item.price)} each
                      </span>
                      <span className="text-xs font-black text-primary-900 sm:hidden">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center space-x-1 bg-stone-100 p-1 rounded-xl shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.item_id, -1)}
                        className="w-6 h-6 flex items-center justify-center bg-white rounded-lg shadow-2xs text-slate-700 font-bold hover:bg-stone-200 text-xs"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-black text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.item_id, 1)}
                        className="w-6 h-6 flex items-center justify-center bg-white rounded-lg shadow-2xs text-slate-700 font-bold hover:bg-stone-200 text-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="text-right shrink-0 min-w-[70px] hidden sm:block">
                      <span className="text-xs font-black text-primary-900 block">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.item_id)}
                        className="text-[10px] text-rose-500 hover:text-rose-700 font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer: Bill Breakdown & Action Buttons */}
          {cart.length > 0 && (
            <div className="p-6 bg-stone-50/90 border-t border-stone-200 space-y-4">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges (Pakistan):</span>
                  <span className="font-bold text-slate-900">{formatPKR(deliveryFee)}</span>
                </div>
                <div className="border-t border-stone-200 pt-2 flex justify-between items-baseline text-slate-900">
                  <span className="text-sm font-black">Total Bill (PKR):</span>
                  <span className="text-lg font-black text-primary-900">{formatPKR(total)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleCheckoutClick}
                  className="w-full py-3 bg-primary-800 hover:bg-primary-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm transition active:scale-98"
                >
                  Proceed to Checkout ({formatPKR(total)})
                </button>
                <button
                  type="button"
                  onClick={handleViewCartClick}
                  className="w-full py-2.5 bg-white border border-stone-300 hover:bg-stone-100 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  View Full Cart & Items
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

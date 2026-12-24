/**
 * Dish Card Component — Redesigned for Desi Zaika
 * Consistent aspect ratio, smooth micro-interactions, distinct PKR price hierarchy, and stock tags.
 */

import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { formatPKR } from '../../utils/formatCurrency';
import { getDishImage, getCategoryIcon } from '../../utils/foodImages';

const DishCard = ({ item }) => {
  const { addToCart } = useCart();
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAdd = () => {
    if (!item.availability) return;
    const success = addToCart(item, 1);
    if (success) {
      setAddedAnimation(true);
      setTimeout(() => setAddedAnimation(false), 900);
    }
  };

  const imgSrc = imageError
    ? 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80'
    : getDishImage(item.name);

  return (
    <div
      className={`bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-2xs hover:shadow-warm transition-all duration-300 flex flex-col group ${
        !item.availability ? 'opacity-75 grayscale-[20%]' : 'hover:-translate-y-1'
      }`}
    >
      {/* Dish Image (Fixed 4:3 Aspect Ratio) */}
      <div className="relative w-full aspect-[4/3] bg-stone-100 overflow-hidden">
        <img
          src={imgSrc}
          alt={item.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

        {/* Stock Status Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span
            className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide backdrop-blur-md shadow-xs ${
              item.availability
                ? 'bg-emerald-600/90 text-white'
                : 'bg-rose-700/90 text-white'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>{item.availability ? 'In Stock' : 'Out of Stock'}</span>
          </span>
        </div>

        {/* Category Pill */}
        {item.category_name && (
          <div className="absolute bottom-3 left-3 z-10">
            <span className="inline-flex items-center space-x-1.5 bg-black/70 backdrop-blur-md text-amber-200 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-amber-400/30 shadow-xs">
              <span>{getCategoryIcon(item.category_name)}</span>
              <span>{item.category_name}</span>
            </span>
          </div>
        )}
      </div>

      {/* Dish Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-primary-800 transition-colors leading-snug">
            {item.name}
          </h3>
          <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {item.description || 'Authentic Pakistani delicacy prepared fresh with traditional herbs & aromatic spices.'}
          </p>
        </div>

        {/* Price & Action Footer */}
        <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
              Price (PKR)
            </span>
            <span className="text-base sm:text-lg font-black text-primary-900">
              {formatPKR(item.price)}
            </span>
          </div>

          <button
            type="button"
            disabled={!item.availability}
            onClick={handleAdd}
            className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95 shadow-2xs ${
              !item.availability
                ? 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200'
                : addedAnimation
                ? 'bg-saffron-500 text-slate-950 font-black shadow-sm scale-105'
                : 'bg-primary-800 hover:bg-primary-900 text-white hover:shadow-xs'
            }`}
          >
            {!item.availability ? 'Unavailable' : addedAnimation ? '✓ In Cart!' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;

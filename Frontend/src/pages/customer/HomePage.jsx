/**
 * Customer Home Page — Redesigned for Desi Zaika
 * Full-width responsive layout, royal Pakistani branding, full desktop screen utilization,
 * real API integration with GET /api/categories and GET /api/menu.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMenuApi } from '../../api/menuApi';
import { getCategoriesApi } from '../../api/categoryApi';
import DishCard from '../../components/customer/DishCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCategoryIcon } from '../../utils/foodImages';

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [featuredDishes, setFeaturedDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, menuRes] = await Promise.allSettled([
          getCategoriesApi(),
          getMenuApi({ available_only: 'true' }),
        ]);

        if (catRes.status === 'fulfilled' && catRes.value?.data) {
          setCategories(catRes.value.data);
        }

        if (menuRes.status === 'fulfilled' && menuRes.value?.data) {
          // Take top 8 popular Pakistani dishes for wide screens
          setFeaturedDishes(menuRes.value.data.slice(0, 8));
        }
      } catch (err) {
        console.error('Failed to load home page data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full overflow-hidden">
      {/* 1. Hero Section (Full-Width Screen Utilization) */}
      <section className="relative w-full bg-gradient-to-br from-[#2a040d] via-[#4c0519] to-[#1a0207] text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 overflow-hidden">
        {/* Subtle royal pattern backdrop */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wider uppercase backdrop-blur-xs">
              <span>🇵🇰</span>
              <span>Royal Moghlai & Authentic Pakistani Cuisine</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black font-serif tracking-tight leading-[1.1] text-white">
              Savor the Royal Tastes of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                Desi Zaika
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-200/90 leading-relaxed max-w-2xl font-light">
              From charcoal-grilled Seekh Kababs and aromatic Sindhi Dum Biryanis to rich Shinwari Karahis simmering with pure spices — prepared fresh in Pakistan and delivered piping hot to your doorstep.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link
                to="/menu"
                className="px-7 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-sm flex items-center space-x-2 active:scale-95"
              >
                <span>Order Food Online (PKR)</span>
                <span>→</span>
              </Link>
              <a
                href="#categories-section"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-bold rounded-xl border border-white/20 transition-all text-sm backdrop-blur-xs"
              >
                Explore Categories
              </a>
            </div>

            {/* Social Proof Stats Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-serif">
                  4.9 ★
                </span>
                <span className="block text-[11px] sm:text-xs text-stone-300">
                  Over 15,000+ Orders
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-white font-serif">
                  100%
                </span>
                <span className="block text-[11px] sm:text-xs text-stone-300">
                  Certified Halal Food
                </span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-serif">
                  45 Min
                </span>
                <span className="block text-[11px] sm:text-xs text-stone-300">
                  Express Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-none aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400/20 group">
              <img
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000&auto=format&fit=crop&q=85"
                alt="Special Pakistani Dum Biryani"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Floating Highlight Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 text-slate-900 border border-amber-200 shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-800 block">
                    Chef&apos;s Masterpiece
                  </span>
                  <h4 className="text-sm sm:text-base font-bold">Special Chicken Biryani</h4>
                  <span className="text-xs text-slate-500 font-medium">Saffron rice with slow-cooked chicken</span>
                </div>
                <div className="text-right">
                  <span className="text-base sm:text-lg font-black text-primary-900 block">
                    Rs. 450
                  </span>
                  <Link
                    to="/menu"
                    className="text-[11px] font-bold text-amber-700 hover:text-amber-900 uppercase tracking-wide inline-block"
                  >
                    Order Now →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Proposition Strip (Full-Width) */}
      <section className="w-full bg-white border-y border-stone-200/80 py-8 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 shadow-2xs">
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center p-3">
            <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 text-2xl flex items-center justify-center mb-2 shadow-2xs">
              🍗
            </span>
            <h4 className="font-extrabold text-sm text-slate-900">Charcoal BBQ & Grills</h4>
            <p className="text-xs text-slate-500 mt-0.5">Smoky Seekh Kababs & Tikka</p>
          </div>

          <div className="flex flex-col items-center p-3">
            <span className="w-12 h-12 rounded-2xl bg-rose-50 text-primary-800 text-2xl flex items-center justify-center mb-2 shadow-2xs">
              🍲
            </span>
            <h4 className="font-extrabold text-sm text-slate-900">Live Handi & Karahi</h4>
            <p className="text-xs text-slate-500 mt-0.5">Clay pots with authentic desi ghee</p>
          </div>

          <div className="flex flex-col items-center p-3">
            <span className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 text-2xl flex items-center justify-center mb-2 shadow-2xs">
              ⚡
            </span>
            <h4 className="font-extrabold text-sm text-slate-900">Piping Hot Delivery</h4>
            <p className="text-xs text-slate-500 mt-0.5">Insulated express packaging</p>
          </div>

          <div className="flex flex-col items-center p-3">
            <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 text-2xl flex items-center justify-center mb-2 shadow-2xs">
              💰
            </span>
            <h4 className="font-extrabold text-sm text-slate-900">Affordable in PKR</h4>
            <p className="text-xs text-slate-500 mt-0.5">Cash on delivery (COD)</p>
          </div>
        </div>
      </section>

      {/* 3. Category Showcase Section (Full-Width) */}
      <section
        id="categories-section"
        className="w-full py-16 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 bg-[#fdfbf7]"
      >
        <div className="w-full mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 block mb-1">
              Explore Our Authentic Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
              Culinary Divisions
            </h2>
          </div>
          <Link
            to="/menu"
            className="text-xs sm:text-sm font-bold text-primary-800 hover:text-primary-900 flex items-center space-x-1"
          >
            <span>View All Categories & Dishes</span>
            <span>→</span>
          </Link>
        </div>

        {/* Categories Grid (Fluid Responsive Columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.category_id}
              to={`/menu?category=${encodeURIComponent(cat.category_name)}`}
              className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-2xs hover:shadow-warm hover:-translate-y-1 transition-all duration-200 flex flex-col items-center text-center group"
            >
              <span className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                {getCategoryIcon(cat.category_name)}
              </span>
              <h3 className="font-bold text-slate-900 text-sm group-hover:text-primary-800 transition-colors">
                {cat.category_name}
              </h3>
              <span className="text-[11px] text-slate-400 mt-1 font-medium">
                {cat.item_count ? `${cat.item_count} items` : 'Authentic'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Dishes Grid (Full-Width Desktop Space Utilization) */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 bg-white border-t border-stone-200/70">
        <div className="w-full mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary-800 block mb-1">
              Popular Pakistani Delicacies
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
              Signature Dishes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Hand-picked best-sellers loved by thousands of patrons across Karachi, Lahore, and Islamabad.
            </p>
          </div>
          <Link
            to="/menu"
            className="px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold shadow-xs transition"
          >
            Explore Complete Menu ({featuredDishes.length > 0 ? '21+ Items' : 'Menu'})
          </Link>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner size="lg" text="Loading signature Pakistani dishes..." />
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-6 sm:gap-8">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.item_id} item={dish} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Restaurant Story & Heritage Section */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 bg-[#fbf9f4] border-t border-stone-200/80">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              Our Culinary Legacy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-serif leading-tight">
              Honoring Generations of Desi Flavors
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              At <strong>Desi Zaika</strong>, cooking is an art rooted in the rich traditions of Lahore&apos;s food streets and Karachi&apos;s coastal grills. Every dish is seasoned with stone-ground spices, cooked in authentic clay handis, and grilled over red-hot charcoal embers to seal in natural aromas and succulent flavors.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
              <div className="bg-white p-4 rounded-xl border border-stone-200">
                <span className="font-bold text-slate-900 text-sm block mb-1">
                  Pure Desi Ingredients
                </span>
                <span className="text-slate-500">
                  Real saffron, whole garam masala, and fresh farm cuts.
                </span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-stone-200">
                <span className="font-bold text-slate-900 text-sm block mb-1">
                  Cash on Delivery
                </span>
                <span className="text-slate-500">
                  Pay with PKR directly upon receipt at your home.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=700&auto=format&fit=crop&q=80"
              alt="Seekh Kabab BBQ"
              className="w-full aspect-[4/5] object-cover rounded-2xl shadow-md border border-stone-200"
            />
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&auto=format&fit=crop&q=80"
              alt="Chicken Karahi Sizzling"
              className="w-full aspect-[4/5] object-cover rounded-2xl shadow-md border border-stone-200 mt-6"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

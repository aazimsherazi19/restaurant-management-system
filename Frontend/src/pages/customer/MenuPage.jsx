/**
 * Customer Menu Page — Redesigned for Desi Zaika
 * Full-width responsive catalog, category filters, live search, sorting, and full screen utilization.
 */

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getMenuApi } from '../../api/menuApi';
import { getCategoriesApi } from '../../api/categoryApi';
import DishCard from '../../components/customer/DishCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCategoryIcon } from '../../utils/foodImages';

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price-asc' | 'price-desc' | 'name'

  // Sync category param if URL changes
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);

  useEffect(() => {
    const fetchMenuAndCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const [catRes, menuRes] = await Promise.all([
          getCategoriesApi(),
          getMenuApi(),
        ]);

        if (catRes?.data) setCategories(catRes.data);
        if (menuRes?.data) setMenuItems(menuRes.data);
      } catch (err) {
        setError(err.message || 'Failed to load menu. Please verify that the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchMenuAndCategories();
  }, []);

  const handleCategoryChange = (categoryName) => {
    setSelectedCategory(categoryName);
    if (categoryName === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryName);
    }
    setSearchParams(searchParams);
  };

  // Filtered & Sorted Dishes
  const filteredItems = useMemo(() => {
    const result = menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category_name === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...result].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === 'price-desc') {
      return [...result].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sortBy === 'name') {
      return [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [menuItems, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="w-full pb-24">
      {/* 1. Header Banner (Full-Width) */}
      <section className="w-full bg-gradient-to-r from-[#2d050e] via-[#4c0519] to-[#20030a] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 border-b border-primary-950">
        <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
              100% Halal Authentic Flavors
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-black font-serif tracking-tight">
              Pakistani Food Menu
            </h1>
            <p className="text-xs sm:text-sm text-stone-200/90 leading-relaxed font-light">
              Charcoal-grilled BBQ, aromatic Dum Biryani, sizzling Shinwari Karahi, and traditional desserts priced in Pakistani Rupees (PKR).
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/15 text-left">
            <span className="text-[11px] uppercase tracking-wider font-extrabold text-amber-300 block">
              Direct Order Hotline
            </span>
            <span className="text-sm sm:text-base font-black text-white block">
              📞 +92-300-1122334
            </span>
            <span className="text-[11px] text-stone-300">Fast home delivery across Pakistan</span>
          </div>
        </div>
      </section>

      {/* 2. Sticky Controls & Filter Bar (Full-Width) */}
      <section className="sticky top-20 z-30 w-full bg-[#fdfbf7]/95 backdrop-blur-md border-b border-stone-200/90 py-4 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 shadow-2xs">
        <div className="w-full flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 shadow-2xs ${
                selectedCategory === 'All'
                  ? 'bg-primary-900 text-white shadow-sm'
                  : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
              }`}
            >
              All Items ({menuItems.length})
            </button>
            {categories.map((c) => {
              const count = menuItems.filter((i) => i.category_id === c.category_id).length;
              const isSelected = selectedCategory === c.category_name;
              return (
                <button
                  key={c.category_id}
                  type="button"
                  onClick={() => handleCategoryChange(c.category_name)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex items-center space-x-1.5 shadow-2xs ${
                    isSelected
                      ? 'bg-primary-900 text-white shadow-sm'
                      : 'bg-white border border-stone-200 text-slate-700 hover:bg-stone-50'
                  }`}
                >
                  <span>{getCategoryIcon(c.category_name)}</span>
                  <span>{c.category_name}</span>
                  <span
                    className={`ml-1 text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                      isSelected ? 'bg-amber-400 text-slate-900' : 'bg-stone-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Live Search Input */}
            <div className="relative flex-1 sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 text-xs">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search Biryani, Karahi, Kabab..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-8 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs font-bold rounded-xl border border-stone-300 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-800 cursor-pointer shrink-0"
            >
              <option value="default">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Dish Name (A-Z)</option>
            </select>
          </div>
        </div>
      </section>

      {/* 3. Menu Grid Content (Full-Width Responsive 1 to 5 Columns) */}
      <section className="w-full pt-10 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20">
        {loading ? (
          <div className="py-28 flex justify-center">
            <LoadingSpinner size="lg" text="Preparing Pakistani culinary menu..." />
          </div>
        ) : error ? (
          <div className="bg-rose-50 border border-rose-200 p-8 rounded-2xl text-center max-w-lg mx-auto">
            <span className="text-4xl block mb-2">⚠️</span>
            <p className="text-rose-700 font-bold text-sm mb-4">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Reload Menu
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center max-w-md mx-auto shadow-sm">
            <span className="text-5xl block mb-4">🔍</span>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No Dishes Found</h3>
            <p className="text-xs text-slate-500 mb-6">
              We couldn&apos;t find any items matching &ldquo;<strong>{searchQuery}</strong>&rdquo; in category{' '}
              <strong>{selectedCategory}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('All');
              }}
              className="px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold transition shadow-xs"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <DishCard key={item.item_id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default MenuPage;

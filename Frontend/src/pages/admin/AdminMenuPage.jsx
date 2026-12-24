/**
 * Admin Menu Dishes Management Page — Redesigned for Desi Zaika
 * Full-screen SaaS interface, food photography thumbnails, PKR prices,
 * online stock availability toggle, add/edit dish modal, and delete protection.
 * APIs:
 * - GET /api/menu
 * - POST /api/menu
 * - PUT /api/menu/:id
 * - PATCH /api/menu/:id/availability
 * - DELETE /api/menu/:id
 * - GET /api/categories
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  getMenuApi,
  addMenuItemApi,
  updateMenuItemApi,
  toggleAvailabilityApi,
  deleteMenuItemApi,
} from '../../api/menuApi';
import { getCategoriesApi } from '../../api/categoryApi';
import { formatPKR } from '../../utils/formatCurrency';
import { getDishImage } from '../../utils/foodImages';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminMenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(0); // 0 = all
  const [searchQuery, setSearchQuery] = useState('');
  const [actionMessage, setActionMessage] = useState(null);

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null); // null if adding new
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
    description: '',
    price: '',
    availability: true,
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [menuRes, catRes] = await Promise.all([getMenuApi(), getCategoriesApi()]);
      setMenuItems(menuRes.data || []);
      setCategories(catRes.data || []);
      if (catRes.data && catRes.data.length > 0 && !formData.category_id) {
        setFormData((prev) => ({ ...prev, category_id: catRes.data[0].category_id }));
      }
    } catch (err) {
      setError(err?.message || 'Failed to load menu dishes.');
    } finally {
      setLoading(false);
    }
  }, [formData.category_id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Open Add Modal
  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category_id: categories[0]?.category_id || '',
      description: '',
      price: '',
      availability: true,
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category_id: item.category_id,
      description: item.description || '',
      price: item.price,
      availability: Boolean(item.availability),
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  // Toggle Stock Availability
  const handleToggleAvailability = async (item) => {
    try {
      const nextStatus = !item.availability;
      await toggleAvailabilityApi(item.item_id, nextStatus);
      setMenuItems((prev) =>
        prev.map((i) => (i.item_id === item.item_id ? { ...i, availability: nextStatus } : i))
      );
      setActionMessage({
        type: 'success',
        text: `"${item.name}" marked as ${nextStatus ? 'In Stock' : 'Out of Stock'}.`,
      });
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err?.message || `Failed to update availability for "${item.name}".`,
      });
    }
  };

  // Delete Dish
  const handleDeleteItem = async (item) => {
    if (!window.confirm(`Are you sure you want to delete "${item.name}"?`)) {
      return;
    }

    try {
      await deleteMenuItemApi(item.item_id);
      setMenuItems((prev) => prev.filter((i) => i.item_id !== item.item_id));
      setActionMessage({
        type: 'success',
        text: `"${item.name}" was deleted successfully.`,
      });
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err?.message || `Failed to delete dish "${item.name}".`,
      });
    }
  };

  // Submit Modal (Add or Edit)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.name.trim()) {
      setFormError('Dish name is required.');
      return;
    }

    const priceNum = parseFloat(formData.price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setFormError('Please enter a valid price in PKR.');
      return;
    }

    try {
      setFormSubmitting(true);
      const payload = {
        name: formData.name.trim(),
        category_id: Number(formData.category_id),
        description: formData.description.trim(),
        price: priceNum,
        availability: Boolean(formData.availability),
      };

      if (editingItem) {
        const res = await updateMenuItemApi(editingItem.item_id, payload);
        const updatedCat = categories.find((c) => c.category_id === Number(formData.category_id));
        setMenuItems((prev) =>
          prev.map((i) =>
            i.item_id === editingItem.item_id
              ? { ...i, ...res.data, category_name: updatedCat?.category_name || i.category_name }
              : i
          )
        );
        setActionMessage({ type: 'success', text: `"${payload.name}" updated successfully.` });
      } else {
        const res = await addMenuItemApi(payload);
        const cat = categories.find((c) => c.category_id === Number(formData.category_id));
        const newItem = {
          ...res.data,
          category_name: cat?.category_name || 'Desi Special',
        };
        setMenuItems((prev) => [newItem, ...prev]);
        setActionMessage({ type: 'success', text: `"${payload.name}" added to the menu!` });
      }

      setIsModalOpen(false);
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err) {
      setFormError(err?.message || 'Operation failed.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 0 || item.category_id === Number(selectedCategory);
      const search = searchQuery.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(search) ||
        (item.description && item.description.toLowerCase().includes(search));
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  return (
    <div className="w-full space-y-6">
      {/* Title & Add Button */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif tracking-tight">
            Menu Dishes Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage authentic Pakistani items, set prices in PKR, and control real-time ordering availability.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold shadow-xs transition self-start sm:self-auto"
        >
          <span>+</span>
          <span>Add New Pakistani Dish</span>
        </button>
      </div>

      {/* Notification Toast */}
      {actionMessage && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold flex items-center justify-between shadow-2xs animate-in fade-in duration-200 ${
            actionMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
              : 'bg-rose-50 text-rose-900 border border-rose-200'
          }`}
        >
          <span>
            {actionMessage.type === 'success' ? '✅' : '⚠️'} {actionMessage.text}
          </span>
          <button
            type="button"
            onClick={() => setActionMessage(null)}
            className="text-slate-400 hover:text-slate-700 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Filters Bar & Live Search (Full-Width) */}
      <div className="w-full bg-white p-4 rounded-3xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCategory(0)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedCategory === 0
                ? 'bg-primary-900 text-white shadow-xs'
                : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
            }`}
          >
            All Items ({menuItems.length})
          </button>
          {categories.map((cat) => {
            const count = menuItems.filter((i) => i.category_id === cat.category_id).length;
            const isSelected = selectedCategory === cat.category_id;
            return (
              <button
                key={cat.category_id}
                type="button"
                onClick={() => setSelectedCategory(cat.category_id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  isSelected
                    ? 'bg-primary-900 text-white shadow-xs'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                }`}
              >
                {cat.category_name} ({count})
              </button>
            );
          })}
        </div>

        {/* Live Search */}
        <div className="relative min-w-[260px]">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 text-xs">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search dish name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
          />
        </div>
      </div>

      {/* Dishes Table (Full-Width Desktop Space Utilization) */}
      {loading ? (
        <div className="py-24 flex justify-center items-center">
          <LoadingSpinner size="lg" text="Loading Pakistani menu dishes..." />
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 p-8 rounded-3xl text-center max-w-lg mx-auto">
          <span className="text-4xl block mb-2">⚠️</span>
          <h3 className="text-base font-bold text-rose-800 mb-2">Error</h3>
          <p className="text-xs text-rose-600 mb-4">{error}</p>
          <button
            type="button"
            onClick={fetchData}
            className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Try Again
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center text-slate-500 text-xs shadow-2xs">
          No menu items found. Click &apos;Add New Pakistani Dish&apos; to create one.
        </div>
      ) : (
        <div className="w-full bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[750px]">
              <thead className="bg-stone-50 text-slate-400 font-bold uppercase text-[10px] border-b border-stone-200">
                <tr>
                  <th className="py-3.5 px-5">ID</th>
                  <th className="py-3.5 px-5">Dish</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Price (PKR)</th>
                  <th className="py-3.5 px-5 text-center">Availability</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredItems.map((item) => (
                  <tr key={item.item_id} className="hover:bg-stone-50/60 transition">
                    <td className="py-4 px-5 font-mono font-bold text-slate-400">
                      #{item.item_id}
                    </td>
                    <td className="py-4 px-5 max-w-md">
                      <div className="flex items-center space-x-3.5">
                        <img
                          src={getDishImage(item.name)}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-stone-200"
                        />
                        <div>
                          <span className="font-extrabold text-slate-900 text-sm block">
                            {item.name}
                          </span>
                          <span className="text-[11px] text-slate-500 line-clamp-1">
                            {item.description || 'Authentic Pakistani delicacy.'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-extrabold text-[10px] border border-amber-200">
                        {item.category_name}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-black text-primary-900 text-sm whitespace-nowrap">
                      {formatPKR(item.price)}
                    </td>
                    <td className="py-4 px-5 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleAvailability(item)}
                        className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold tracking-wide uppercase transition shadow-2xs ${
                          item.availability
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        {item.availability ? '● In Stock' : '○ Out of Stock'}
                      </button>
                    </td>
                    <td className="py-4 px-5 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold rounded-xl text-[11px] transition"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item)}
                        className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-[11px] transition"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Dish Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-4">
              <h3 className="text-lg font-black text-slate-900 font-serif">
                {editingItem ? `Edit Dish #${editingItem.item_id}` : 'Add New Pakistani Dish'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-bold">
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Dish Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chicken Karahi (Full), Beef Seekh Kabab"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800 bg-white cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.category_id} value={c.category_id}>
                        {c.category_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Price in PKR (Rs.) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    placeholder="e.g. 1850"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  placeholder="Authentic spices, fresh tomatoes, green chilies, ginger garnish..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="menu-avail-check"
                  checked={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.checked })}
                  className="w-4 h-4 text-primary-800 rounded border-stone-300 focus:ring-primary-800"
                />
                <label htmlFor="menu-avail-check" className="text-xs font-bold text-slate-700">
                  Available for Online Customer Orders (In Stock)
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-slate-700 rounded-xl text-xs font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="flex-1 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold transition shadow-xs disabled:opacity-50"
                >
                  {formSubmitting
                    ? 'Saving...'
                    : editingItem
                    ? 'Update Dish'
                    : 'Save Dish to Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenuPage;

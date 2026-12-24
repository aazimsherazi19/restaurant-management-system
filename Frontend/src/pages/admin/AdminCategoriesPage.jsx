/**
 * Admin Categories Management Page — Redesigned for Desi Zaika
 * Full-screen SaaS interface, category dish counts, create & edit modals,
 * and referential integrity protection against deleting referenced categories.
 * APIs:
 * - GET /api/categories
 * - POST /api/categories
 * - PUT /api/categories/:id
 * - DELETE /api/categories/:id
 */

import { useState, useEffect, useCallback } from 'react';
import {
  getCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
} from '../../api/categoryApi';
import { getCategoryIcon } from '../../utils/foodImages';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionMessage, setActionMessage] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null if adding new
  const [categoryName, setCategoryName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState(null);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getCategoriesApi();
      setCategories(res.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load categories.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setCategoryName('');
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCategory(cat);
    setCategoryName(cat.category_name);
    setModalError(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (cat) => {
    if (cat.item_count > 0) {
      alert(
        `Cannot delete "${cat.category_name}" because it currently contains ${cat.item_count} active menu dish(es). In accordance with MySQL referential integrity, delete or reassign those dishes first.`
      );
      return;
    }

    if (!window.confirm(`Are you sure you want to delete category "${cat.category_name}"?`)) {
      return;
    }

    try {
      await deleteCategoryApi(cat.category_id);
      setCategories((prev) => prev.filter((c) => c.category_id !== cat.category_id));
      setActionMessage({
        type: 'success',
        text: `Category "${cat.category_name}" deleted successfully.`,
      });
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err?.message || `Failed to delete category "${cat.category_name}".`,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError(null);

    const trimmed = categoryName.trim();
    if (!trimmed) {
      setModalError('Category name is required.');
      return;
    }

    try {
      setSubmitting(true);
      if (editingCategory) {
        const res = await updateCategoryApi(editingCategory.category_id, { category_name: trimmed });
        setCategories((prev) =>
          prev.map((c) =>
            c.category_id === editingCategory.category_id
              ? { ...c, category_name: res.data.category_name }
              : c
          )
        );
        setActionMessage({
          type: 'success',
          text: `Category renamed to "${trimmed}".`,
        });
      } else {
        const res = await createCategoryApi({ category_name: trimmed });
        const newCat = {
          ...res.data,
          item_count: 0,
        };
        setCategories((prev) => [...prev, newCat]);
        setActionMessage({
          type: 'success',
          text: `Category "${trimmed}" created!`,
        });
      }

      setIsModalOpen(false);
      setTimeout(() => setActionMessage(null), 3000);
    } catch (err) {
      setModalError(err?.message || 'Operation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Title & Add Action */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif tracking-tight">
            Menu Categories
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Organize food divisions (BBQ, Biryani & Rice, Karahi & Handi, Fast Food, Desserts, Drinks).
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold shadow-xs transition self-start sm:self-auto"
        >
          <span>+</span>
          <span>Add New Category</span>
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

      {/* Categories Grid (Full-Width Responsive 1-2-3 Columns) */}
      {loading ? (
        <div className="py-24 flex justify-center items-center">
          <LoadingSpinner size="lg" text="Loading categories..." />
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 p-8 rounded-3xl text-center max-w-lg mx-auto">
          <span className="text-4xl block mb-2">⚠️</span>
          <h3 className="text-base font-bold text-rose-800 mb-2">Error</h3>
          <p className="text-xs text-rose-600 mb-4">{error}</p>
          <button
            type="button"
            onClick={fetchCategories}
            className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Try Again
          </button>
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center text-slate-500 text-xs shadow-2xs">
          No categories found. Click &apos;Add New Category&apos; to create one.
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.category_id}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{getCategoryIcon(cat.category_name)}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-50 text-amber-900 border border-amber-200">
                    {cat.item_count || 0} Dishes
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 font-serif mt-1">
                  {cat.category_name}
                </h3>
                <span className="font-mono text-[10px] font-bold text-slate-400 bg-stone-100 px-2 py-0.5 rounded-md inline-block mt-2">
                  Category ID: #{cat.category_id}
                </span>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Referenced by Menu_Items table in database <code className="font-semibold text-primary-900">restaurant_db</code>.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(cat)}
                  className="px-3.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold rounded-xl text-xs transition"
                >
                  ✏️ Rename
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  disabled={cat.item_count > 0}
                  title={
                    cat.item_count > 0
                      ? 'Cannot delete category containing dishes'
                      : 'Delete category'
                  }
                  className={`px-3.5 py-1.5 font-bold rounded-xl text-xs transition ${
                    cat.item_count > 0
                      ? 'bg-stone-100 text-stone-300 cursor-not-allowed'
                      : 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                  }`}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-4">
              <h3 className="text-lg font-black text-slate-900 font-serif">
                {editingCategory ? `Rename "${editingCategory.category_name}"` : 'Add New Category'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>

            {modalError && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-bold">
                {modalError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Traditional Handi, Fresh Beverages"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-primary-800"
                />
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
                  disabled={submitting}
                  className="flex-1 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold transition shadow-xs disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : editingCategory ? 'Update' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategoriesPage;

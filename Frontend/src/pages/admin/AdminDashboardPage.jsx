/**
 * Admin Dashboard Page — Redesigned for Desi Zaika
 * Professional SaaS executive overview, full screen width utilization,
 * key metrics in PKR, recent order queue, and best-selling Pakistani dishes analytics.
 * APIs:
 * - GET /api/dashboard/stats
 * - GET /api/dashboard/recent-orders
 * - GET /api/dashboard/top-selling-items
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getDashboardStatsApi,
  getRecentOrdersApi,
  getTopSellingItemsApi,
} from '../../api/dashboardApi';
import { formatPKR } from '../../utils/formatCurrency';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [topItems, setTopItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsRes, ordersRes, topItemsRes] = await Promise.all([
        getDashboardStatsApi(),
        getRecentOrdersApi(),
        getTopSellingItemsApi(),
      ]);

      setStats(statsRes.data);
      setRecentOrders(ordersRes.data || []);
      setTopItems(topItemsRes.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="py-24 flex justify-center items-center">
        <LoadingSpinner size="lg" text="Loading business analytics..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 p-8 rounded-3xl text-center max-w-lg mx-auto">
        <span className="text-4xl block mb-2">⚠️</span>
        <h3 className="text-base font-bold text-rose-800 mb-2">Dashboard Error</h3>
        <p className="text-xs text-rose-600 mb-4">{error}</p>
        <button
          type="button"
          onClick={fetchDashboardData}
          className="px-5 py-2.5 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-rose-700 transition"
        >
          Retry Fetch
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8">
      {/* Title & Refresh Controls */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif tracking-tight">
            Executive Analytics Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time business performance, kitchen flow, and financial totals in Pakistani Rupees (PKR).
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDashboardData}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white border border-stone-200 hover:border-primary-800 text-slate-700 hover:text-primary-900 rounded-xl text-xs font-bold shadow-2xs transition self-start sm:self-auto"
        >
          <span>🔄</span>
          <span>Refresh Analytics</span>
        </button>
      </div>

      {/* 4 Key Executive Metrics (Full-Width Responsive 4-Column Grid) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Total Revenue */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Delivered Revenue
            </span>
            <span className="w-10 h-10 rounded-2xl bg-rose-50 text-primary-800 text-lg flex items-center justify-center shadow-2xs">
              💰
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-primary-900 mt-3 font-serif">
            {formatPKR(stats?.delivered_revenue_pkr || 0)}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1 block">
            From {stats?.delivered_orders || 0} completed orders
          </span>
        </div>

        {/* Metric 2: Total Orders */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Orders
            </span>
            <span className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 text-lg flex items-center justify-center shadow-2xs">
              📦
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 font-serif">
            {stats?.total_orders || 0}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1 block">
            {stats?.delivered_orders || 0} Delivered • {stats?.cancelled_orders || 0} Cancelled
          </span>
        </div>

        {/* Metric 3: Active Kitchen Pending */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Kitchen Pending Queue
            </span>
            <span className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 text-lg flex items-center justify-center shadow-2xs">
              🍳
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-amber-600 mt-3 font-serif">
            {stats?.pending_orders || 0}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1 block">
            Active Pending & Preparing tickets
          </span>
        </div>

        {/* Metric 4: Average Order Value */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Average Order Value
            </span>
            <span className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 text-lg flex items-center justify-center shadow-2xs">
              📈
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 font-serif">
            {formatPKR(stats?.average_order_value_pkr || 0)}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1 block">
            Average ticket size across Pakistan
          </span>
        </div>
      </div>

      {/* Secondary Metrics Strip */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Registered Customers
            </span>
            <p className="text-xl font-black text-slate-900 mt-1 font-serif">
              {stats?.total_customers || 0} Customers
            </p>
            <span className="text-[11px] text-slate-400">Karachi, Lahore, Islamabad accounts</span>
          </div>
          <span className="text-3xl">👥</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Pakistani Food Catalog
            </span>
            <p className="text-xl font-black text-slate-900 mt-1 font-serif">
              {stats?.total_menu_items || 0} Dishes ({stats?.available_menu_items || 0} In Stock)
            </p>
            <Link
              to="/admin/menu"
              className="text-xs font-bold text-primary-800 hover:text-primary-900 hover:underline mt-0.5 inline-block"
            >
              Manage Dishes & Stock →
            </Link>
          </div>
          <span className="text-3xl">🍽️</span>
        </div>
      </div>

      {/* 2-Column Layout: Live Orders & Top-Selling Dishes */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Recent 5 Orders Queue */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="p-6 border-b border-stone-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 font-serif">
                Recent Customer Orders
              </h2>
              <span className="text-xs text-slate-500">
                Incoming orders from online patrons across Pakistan
              </span>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-bold text-primary-800 hover:text-primary-900 hover:underline"
            >
              View All Orders →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="p-10 text-center text-slate-500 text-xs">No recent orders found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[550px]">
                <thead className="bg-stone-50 text-slate-400 font-bold uppercase text-[10px] border-b border-stone-100">
                  <tr>
                    <th className="py-3 px-5">Order #</th>
                    <th className="py-3 px-5">Customer</th>
                    <th className="py-3 px-5">Date Placed</th>
                    <th className="py-3 px-5">Total (PKR)</th>
                    <th className="py-3 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {recentOrders.map((ord) => (
                    <tr key={ord.order_id} className="hover:bg-stone-50/50 transition">
                      <td className="py-3.5 px-5 font-black text-slate-900">#{ord.order_id}</td>
                      <td className="py-3.5 px-5">
                        <span className="font-bold text-slate-900 block">{ord.customer_name}</span>
                        <span className="text-[10px] text-slate-400">{ord.customer_phone}</span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-500 whitespace-nowrap">
                        {formatDate(ord.order_date)}
                      </td>
                      <td className="py-3.5 px-5 font-black text-primary-900 whitespace-nowrap">
                        {formatPKR(ord.total_amount_pkr)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <StatusBadge status={ord.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Top Selling Dishes Leaderboard */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="p-6 border-b border-stone-100">
            <h2 className="text-base font-extrabold text-slate-900 font-serif">
              Best-Selling Pakistani Dishes
            </h2>
            <span className="text-xs text-slate-500">Ranked by total quantity sold</span>
          </div>

          {topItems.length === 0 ? (
            <div className="p-10 text-center text-slate-500 text-xs">No sales data yet.</div>
          ) : (
            <div className="p-6 space-y-4">
              {topItems.map((item, idx) => (
                <div
                  key={item.item_id}
                  className="flex items-center justify-between pb-3.5 border-b border-stone-100 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center space-x-3">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ${
                        idx === 0
                          ? 'bg-amber-400 text-slate-950 font-black shadow-2xs'
                          : idx === 1
                          ? 'bg-stone-200 text-slate-800'
                          : idx === 2
                          ? 'bg-amber-800 text-white'
                          : 'bg-stone-100 text-slate-500'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">
                        {item.dish_name}
                      </h4>
                      <span className="text-[10px] text-slate-400">{item.category_name}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-black text-slate-900 block">
                      {item.total_units_sold} sold
                    </span>
                    <span className="text-[11px] text-primary-900 font-extrabold">
                      {formatPKR(item.total_revenue_pkr)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;

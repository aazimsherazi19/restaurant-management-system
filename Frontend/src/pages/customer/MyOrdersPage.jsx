/**
 * Customer Order History Page — Redesigned for Desi Zaika
 * Full-width responsive order tracking, status filter pills, item breakdowns, and receipt links.
 * API: GET /api/orders/my-orders
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrdersApi } from '../../api/orderApi';
import { useAuth } from '../../context/AuthContext';
import { formatPKR } from '../../utils/formatCurrency';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const MyOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getMyOrdersApi();
      setOrders(res.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load your orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (statusFilter === 'ALL') return true;
    return order.status.toUpperCase() === statusFilter;
  });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 min-h-screen">
      {/* Page Title & User Header */}
      <div className="w-full mb-8 pb-6 border-b border-stone-200/90 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary-800 block mb-1">
            Order Tracking
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-serif tracking-tight">
            My Orders History
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Live delivery updates and past orders for{' '}
            <strong className="text-slate-800">{user?.name}</strong> ({user?.phone})
          </p>
        </div>

        <Link
          to="/menu"
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-primary-800 hover:bg-primary-900 text-white rounded-xl text-xs font-bold transition shadow-xs self-start md:self-auto"
        >
          <span>+</span>
          <span>Order More Food</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="w-full flex flex-wrap gap-2 mb-8">
        {['ALL', 'PENDING', 'PREPARING', 'READY', 'DELIVERED', 'CANCELLED'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-2xs ${
              statusFilter === st
                ? 'bg-primary-900 text-white shadow-xs'
                : 'bg-white border border-stone-200 text-slate-600 hover:bg-stone-50'
            }`}
          >
            {st === 'ALL' ? `All Orders (${orders.length})` : st}
          </button>
        ))}
      </div>

      {/* Orders List / Empty State */}
      {loading ? (
        <div className="py-24 flex justify-center">
          <LoadingSpinner size="lg" text="Retrieving your orders..." />
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 p-8 rounded-3xl text-center max-w-lg mx-auto">
          <span className="text-3xl block mb-2">⚠️</span>
          <p className="text-rose-800 font-bold text-sm mb-4">{error}</p>
          <button
            type="button"
            onClick={fetchOrders}
            className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Try Again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center max-w-md mx-auto shadow-sm">
          <span className="text-5xl block mb-4">📦</span>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Orders Placed Yet</h3>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            You haven&apos;t placed any orders yet. Check out our authentic Pakistani menu featuring Karahis, Dum Biryanis, and Charcoal BBQ!
          </p>
          <Link
            to="/menu"
            className="inline-block px-6 py-3 bg-primary-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs hover:bg-primary-900 transition"
          >
            Explore Menu Now
          </Link>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center text-slate-500 text-xs">
          No orders match the selected filter <strong>{statusFilter}</strong>.
        </div>
      ) : (
        <div className="w-full space-y-6">
          {filteredOrders.map((order) => (
            <div
              key={order.order_id}
              className="bg-white rounded-3xl border border-stone-200 shadow-2xs hover:shadow-warm transition-all duration-300 overflow-hidden"
            >
              {/* Order Header */}
              <div className="p-5 sm:p-6 bg-stone-50/70 border-b border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🧾</span>
                  <div>
                    <div className="flex items-center space-x-2.5">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 font-serif">
                        Order #{order.order_id}
                      </h3>
                      <StatusBadge status={order.status} />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      Placed on {formatDate(order.order_date)}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/orders/${order.order_id}`}
                  className="px-4 py-2 bg-white border border-stone-200 hover:border-primary-800 text-primary-900 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-2xs"
                >
                  <span>View Full Receipt / Invoice</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Delivery Address Bar */}
              <div className="px-5 sm:px-6 py-3 bg-amber-50/50 border-b border-amber-100/60 text-xs text-slate-700 flex items-center space-x-2">
                <span className="text-amber-700">📍</span>
                <span>
                  <strong>Delivery Address:</strong> {order.delivery_address}
                </span>
              </div>

              {/* Order Items Table */}
              <div className="p-5 sm:p-6 overflow-x-auto">
                <table className="w-full text-xs text-left min-w-[450px]">
                  <thead>
                    <tr className="border-b border-stone-100 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-2.5">Pakistani Dish</th>
                      <th className="pb-2.5 text-center">Quantity</th>
                      <th className="pb-2.5 text-right">Unit Price</th>
                      <th className="pb-2.5 text-right">Line Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-50 text-slate-700">
                    {order.items?.map((item) => (
                      <tr key={item.order_item_id} className="hover:bg-stone-50/40">
                        <td className="py-2.5 font-bold text-slate-900">{item.item_name}</td>
                        <td className="py-2.5 text-center font-bold text-slate-800">
                          {item.quantity}
                        </td>
                        <td className="py-2.5 text-right text-slate-500">
                          {formatPKR(item.unit_price)}
                        </td>
                        <td className="py-2.5 text-right font-black text-primary-900">
                          {formatPKR(item.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Order Footer */}
              <div className="px-5 sm:px-6 py-4 bg-stone-50/80 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-500">
                  Payment Method: <strong className="text-slate-800">Cash on Delivery (COD in PKR)</strong>
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 font-bold">Total Bill:</span>
                  <span className="text-lg sm:text-xl font-black text-primary-900">
                    {formatPKR(order.total_amount)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;

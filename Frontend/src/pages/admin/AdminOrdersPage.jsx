/**
 * Admin Live Orders Management Page — Redesigned for Desi Zaika
 * Full-screen SaaS kitchen queue, filter by status, inline status update dropdowns,
 * and comprehensive line items receipt modal.
 * APIs:
 * - GET /api/orders?status=...
 * - PATCH /api/orders/:id/status
 * - GET /api/orders/:id
 */

import { useState, useEffect, useMemo, useCallback } from 'react';
import { getAllOrdersApi, updateOrderStatusApi, getOrderByIdApi } from '../../api/orderApi';
import { formatPKR } from '../../utils/formatCurrency';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STATUS_OPTIONS = ['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'];

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState(null);
  const [actionMessage, setActionMessage] = useState(null);

  // Selected Order for Modal View
  const [viewingOrder, setViewingOrder] = useState(null);
  const [loadingOrderDetails, setLoadingOrderDetails] = useState(false);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getAllOrdersApi(selectedStatus);
      setOrders(res.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load orders.');
    } finally {
      setLoading(false);
    }
  }, [selectedStatus]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setStatusUpdatingId(orderId);
      setActionMessage(null);
      await updateOrderStatusApi(orderId, newStatus);
      setOrders((prev) =>
        prev.map((ord) => (ord.order_id === orderId ? { ...ord, status: newStatus } : ord))
      );
      setActionMessage({ type: 'success', text: `Order #${orderId} marked as "${newStatus}"` });
      setTimeout(() => setActionMessage(null), 3500);
    } catch (err) {
      setActionMessage({
        type: 'error',
        text: err?.message || `Failed to update order #${orderId}`,
      });
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const handleOpenDetails = async (orderId) => {
    try {
      setLoadingOrderDetails(true);
      const res = await getOrderByIdApi(orderId);
      setViewingOrder(res.data);
    } catch (err) {
      alert(err?.message || 'Failed to load order breakdown.');
    } finally {
      setLoadingOrderDetails(false);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const search = searchTerm.toLowerCase();
      const matchesSearch =
        order.order_id.toString().includes(search) ||
        (order.customer_name && order.customer_name.toLowerCase().includes(search)) ||
        (order.customer_phone && order.customer_phone.includes(search)) ||
        (order.delivery_address && order.delivery_address.toLowerCase().includes(search));
      return matchesSearch;
    });
  }, [orders, searchTerm]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-PK', {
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
    <div className="w-full space-y-6">
      {/* Title & Refresh */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif tracking-tight">
            Order Management & Kitchen Queue
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track and process incoming Pakistani food delivery tickets with real-time status management.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchOrders}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white border border-stone-200 hover:border-primary-800 text-slate-700 hover:text-primary-900 rounded-xl text-xs font-bold shadow-2xs transition self-start sm:self-auto"
        >
          <span>🔄</span>
          <span>Refresh Queue</span>
        </button>
      </div>

      {/* Action Notification Alert */}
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

      {/* Filter Tabs & Search Bar (Full Width) */}
      <div className="w-full bg-white p-4 rounded-3xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <button
            type="button"
            onClick={() => setSelectedStatus('')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedStatus === ''
                ? 'bg-primary-900 text-white shadow-xs'
                : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
            }`}
          >
            All Statuses ({orders.length})
          </button>
          {STATUS_OPTIONS.map((st) => {
            const isSelected = selectedStatus === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  isSelected
                    ? 'bg-primary-900 text-white shadow-xs'
                    : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                }`}
              >
                {st}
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
            placeholder="Search Order #, customer, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-800 transition"
          />
        </div>
      </div>

      {/* Orders Table (Full-Width Responsive Table) */}
      {loading ? (
        <div className="py-24 flex justify-center items-center">
          <LoadingSpinner size="lg" text="Loading kitchen orders queue..." />
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 p-8 rounded-3xl text-center max-w-lg mx-auto">
          <span className="text-4xl block mb-2">⚠️</span>
          <h3 className="text-base font-bold text-rose-800 mb-2">Error Loading Orders</h3>
          <p className="text-xs text-rose-600 mb-4">{error}</p>
          <button
            type="button"
            onClick={fetchOrders}
            className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Try Again
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-16 text-center text-slate-500 text-xs shadow-2xs">
          No orders match the current search or status filter.
        </div>
      ) : (
        <div className="w-full bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[850px]">
              <thead className="bg-stone-50 text-slate-400 font-bold uppercase text-[10px] border-b border-stone-200">
                <tr>
                  <th className="py-3.5 px-5">Order #</th>
                  <th className="py-3.5 px-5">Customer Information</th>
                  <th className="py-3.5 px-5">Delivery Destination</th>
                  <th className="py-3.5 px-5">Date Placed</th>
                  <th className="py-3.5 px-5">Total (PKR)</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-center">Update Status</th>
                  <th className="py-3.5 px-5 text-right">Line Items</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredOrders.map((order) => (
                  <tr key={order.order_id} className="hover:bg-stone-50/60 transition">
                    <td className="py-4 px-5 font-black text-slate-900 text-sm">
                      #{order.order_id}
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-bold text-slate-900 block">{order.customer_name}</span>
                      <span className="text-[11px] text-slate-500 block">📞 {order.customer_phone}</span>
                      <span className="text-[10px] text-slate-400 block">{order.customer_email}</span>
                    </td>
                    <td className="py-4 px-5 max-w-xs truncate text-slate-700 font-medium">
                      {order.delivery_address}
                    </td>
                    <td className="py-4 px-5 text-slate-500 whitespace-nowrap">
                      {formatDate(order.order_date)}
                    </td>
                    <td className="py-4 px-5 font-black text-primary-900 text-sm whitespace-nowrap">
                      {formatPKR(order.total_amount)}
                    </td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="py-4 px-5 text-center">
                      <select
                        disabled={statusUpdatingId === order.order_id}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                        className="text-xs font-bold py-1.5 px-3 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-800 disabled:opacity-50 cursor-pointer shadow-2xs"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleOpenDetails(order.order_id)}
                        className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold rounded-xl text-[11px] transition"
                      >
                        Inspect Breakdown
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Line Items Inspection Modal */}
      {(viewingOrder || loadingOrderDetails) && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setViewingOrder(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {loadingOrderDetails ? (
              <div className="py-16 flex justify-center">
                <LoadingSpinner size="lg" text="Loading receipt details..." />
              </div>
            ) : viewingOrder ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 font-serif">
                      Order #{viewingOrder.order_id} Details
                    </h3>
                    <span className="text-xs text-slate-500">
                      Customer: {viewingOrder.customer_name} ({viewingOrder.customer_phone})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewingOrder(null)}
                    className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-500 font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="text-xs bg-stone-50 p-4 rounded-2xl border border-stone-200/90 space-y-1.5">
                  <p>
                    <strong>Delivery Address:</strong> {viewingOrder.delivery_address}
                  </p>
                  <p>
                    <strong>Order Placed:</strong> {formatDate(viewingOrder.order_date)}
                  </p>
                  <div className="flex items-center space-x-2 pt-1">
                    <strong>Status:</strong>
                    <StatusBadge status={viewingOrder.status} />
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Line Items
                  </h4>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-stone-200 text-slate-500 font-bold uppercase text-[10px]">
                        <th className="text-left pb-2">Dish</th>
                        <th className="text-left pb-2">Category</th>
                        <th className="text-center pb-2">Qty</th>
                        <th className="text-right pb-2">Unit Price</th>
                        <th className="text-right pb-2">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {viewingOrder.items?.map((item) => (
                        <tr key={item.order_item_id}>
                          <td className="py-2.5 font-bold text-slate-900">{item.item_name}</td>
                          <td className="py-2.5 text-slate-500">{item.category_name}</td>
                          <td className="py-2.5 text-center font-bold text-slate-900">
                            {item.quantity}
                          </td>
                          <td className="py-2.5 text-right text-slate-600">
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

                <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-700">Total Bill (PKR):</span>
                  <span className="text-2xl font-black text-primary-900 font-serif">
                    {formatPKR(viewingOrder.total_amount)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrdersPage;

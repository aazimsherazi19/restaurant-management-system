/**
 * Customer Order Details / Receipt Page — Redesigned for Desi Zaika
 * Full-width tax invoice layout, 4-stage tracking pipeline, item breakdown, and print action.
 * API: GET /api/orders/:id
 */

import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getOrderByIdApi } from '../../api/orderApi';
import { formatPKR } from '../../utils/formatCurrency';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STEPS = ['Pending', 'Preparing', 'Ready', 'Delivered'];

const OrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getOrderByIdApi(id);
        setOrder(res.data);
      } catch (err) {
        setError(err?.message || `Failed to load details for order #${id}`);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrder();
    }
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-PK', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const getStepStatus = (stepName) => {
    if (!order) return 'upcoming';
    if (order.status === 'Cancelled') return 'cancelled';
    const currentIndex = STEPS.indexOf(order.status);
    const stepIndex = STEPS.indexOf(stepName);
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'upcoming';
  };

  if (loading) {
    return (
      <div className="w-full py-28 flex justify-center items-center">
        <LoadingSpinner size="lg" text="Loading order receipt..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="w-full py-24 px-4 sm:px-6 lg:px-10 flex justify-center">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl border border-stone-200 shadow-sm text-center">
          <span className="text-4xl block mb-3">⚠️</span>
          <h2 className="text-lg font-bold text-slate-900 mb-2 font-serif">Order Not Found</h2>
          <p className="text-xs text-slate-500 mb-6">{error || 'Unable to retrieve order details.'}</p>
          <button
            type="button"
            onClick={() => navigate('/orders')}
            className="px-5 py-2.5 bg-primary-800 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-primary-900 transition"
          >
            ← Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-20 min-h-screen">
      {/* Navigation & Print Actions */}
      <div className="w-full mb-6 flex items-center justify-between print:hidden">
        <Link
          to="/orders"
          className="text-xs font-bold text-primary-800 hover:text-primary-900 flex items-center space-x-1"
        >
          <span>←</span>
          <span>Back to My Orders</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="text-xs font-bold text-slate-700 hover:text-slate-900 px-4 py-2 bg-white border border-stone-200 rounded-xl shadow-2xs hover:bg-stone-50 transition flex items-center space-x-2"
        >
          <span>🖨️</span>
          <span>Print Tax Invoice</span>
        </button>
      </div>

      {/* Invoice Document (Full-Width Responsive Card) */}
      <div className="w-full bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden print:border-none print:shadow-none">
        {/* Header Banner */}
        <div className="bg-[#2d050e] text-white p-6 sm:p-10 border-b border-primary-950">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🍲</span>
                <span className="text-xs font-extrabold tracking-widest uppercase text-amber-300 font-sans">
                  Desi Zaika Restaurant
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white font-black tracking-tight mt-1 font-serif">
                Official Tax Invoice / Receipt #{order.order_id}
              </h1>
              <p className="text-xs text-amber-100/80 mt-1">
                Order Placed: {formatDate(order.order_date)}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-200 block">
                Current Delivery Status
              </span>
              <div className="mt-1">
                <StatusBadge status={order.status} />
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Progress Tracker (Print Hidden) */}
        {order.status !== 'Cancelled' ? (
          <div className="px-6 sm:px-10 py-6 bg-stone-50 border-b border-stone-100 print:hidden">
            <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block mb-4">
              Live Delivery Pipeline
            </span>
            <div className="grid grid-cols-4 gap-2 relative">
              {STEPS.map((step, idx) => {
                const stepStatus = getStepStatus(step);
                return (
                  <div key={step} className="flex flex-col items-center text-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs mb-2 transition-all ${
                        stepStatus === 'completed'
                          ? 'bg-emerald-700 text-white'
                          : stepStatus === 'current'
                          ? 'bg-amber-500 text-slate-900 ring-4 ring-amber-200 font-black'
                          : 'bg-stone-200 text-slate-500'
                      }`}
                    >
                      {stepStatus === 'completed' ? '✓' : idx + 1}
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        stepStatus === 'current'
                          ? 'text-amber-900 font-black'
                          : stepStatus === 'completed'
                          ? 'text-emerald-900'
                          : 'text-slate-400'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="px-6 sm:px-10 py-4 bg-rose-50 border-b border-rose-100 flex items-center space-x-2 text-rose-800 text-xs font-bold">
            <span>⚠️</span>
            <span>This order has been cancelled.</span>
          </div>
        )}

        {/* Customer & Delivery Information Grid */}
        <div className="p-6 sm:p-10 border-b border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm bg-stone-50/40">
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block mb-2">
              Customer Information
            </span>
            <p className="text-base font-bold text-slate-900">{order.customer_name}</p>
            <p className="text-slate-600 mt-1">📞 {order.customer_phone}</p>
            <p className="text-slate-600 mt-0.5">✉️ {order.customer_email}</p>
          </div>

          <div>
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block mb-2">
              Delivery Destination
            </span>
            <p className="text-slate-800 leading-relaxed font-semibold">📍 {order.delivery_address}</p>
            <p className="text-slate-500 mt-2 font-medium">
              Payment Terms: <strong className="text-slate-800">Cash on Delivery (COD) in PKR</strong>
            </p>
          </div>
        </div>

        {/* Ordered Dishes Table */}
        <div className="p-6 sm:p-10 overflow-x-auto">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Itemized Bill Breakdown
          </h3>
          <table className="w-full text-xs sm:text-sm text-left min-w-[500px]">
            <thead>
              <tr className="border-b border-stone-200 text-slate-500 font-bold uppercase text-[10px]">
                <th className="pb-3">Pakistani Dish</th>
                <th className="pb-3">Category</th>
                <th className="pb-3 text-center">Quantity</th>
                <th className="pb-3 text-right">Unit Price</th>
                <th className="pb-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {order.items?.map((item) => (
                <tr key={item.order_item_id} className="text-slate-700">
                  <td className="py-3 font-bold text-slate-900">{item.item_name}</td>
                  <td className="py-3 text-slate-500">{item.category_name || 'Desi Special'}</td>
                  <td className="py-3 text-center font-bold text-slate-900">{item.quantity}</td>
                  <td className="py-3 text-right text-slate-600">{formatPKR(item.unit_price)}</td>
                  <td className="py-3 text-right font-black text-primary-900">
                    {formatPKR(item.subtotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Grand Total Summary */}
        <div className="p-6 sm:p-10 bg-stone-50 border-t border-stone-200">
          <div className="max-w-xs ml-auto space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Dishes Subtotal:</span>
              <span className="font-semibold text-slate-900">
                {formatPKR(
                  order.items?.reduce((acc, i) => acc + Number(i.subtotal), 0) || order.total_amount
                )}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Standard Delivery:</span>
              <span className="font-semibold text-emerald-800">Included (COD)</span>
            </div>
            <div className="border-t border-stone-300 pt-3 flex justify-between items-center">
              <span className="text-base font-black text-slate-900">Grand Total (PKR):</span>
              <span className="text-2xl font-black text-primary-900">
                {formatPKR(order.total_amount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;

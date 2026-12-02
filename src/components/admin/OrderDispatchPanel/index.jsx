import { useState, useEffect } from "react";
import {
  Printer,
  X,
  User,
  ShoppingBag,
  Truck,
  RefreshCw,
  Send,
  AlertCircle,
  CheckCircle2,
  Barcode,
} from "lucide-react";

const COURIER_PROVIDERS = [
  "Pronto Sri Lanka (Islandwide Air & Van)",
  "Koombiyo Express",
  "Domex Courier",
  "Certis Lanka",
];

const STATUS_BADGE = {
  "Pending Inspection": "bg-rose-50 text-rose-600 border-rose-200",
  Processing: "bg-blue-50 text-blue-600 border-blue-200",
  Dispatched: "bg-purple-50 text-purple-700 border-purple-200",
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function OrderDispatchPanel({
  order,
  onClose,
  onUpdateDispatch,
}) {
  const [courier, setCourier] = useState(
    order?.courier || COURIER_PROVIDERS[0]
  );
  const [waybill, setWaybill] = useState(order?.waybill || "");
  const [sendSms, setSendSms] = useState(true);
  const [sendWhatsapp, setSendWhatsapp] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (!order) return;
    setCourier(order.courier || COURIER_PROVIDERS[0]);
    setWaybill(order.waybill || "");
    setSavedToast(false);
  }, [order]);

  if (!order) return null;

  const subtotal = Math.round(order.unitPrice * order.qty);
  const totalAmount = subtotal + order.deliveryFee;

  const handleGenerateWaybill = () => {
    const prefix = courier.startsWith("Pronto")
      ? "PRN"
      : courier.startsWith("Koombiyo")
      ? "KMB"
      : courier.startsWith("Domex")
      ? "DMX"
      : "CRT";
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    setWaybill(`${prefix}-LK-${randomDigits}-CMB`);
  };

  const handleDispatchSubmit = () => {
    onUpdateDispatch(order.id, {
      courier,
      waybill: waybill.trim() || order.waybill,
      status: "Dispatched",
      sendSms,
      sendWhatsapp,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <section
      id="order-dispatch-panel"
      className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-5"
    >
      {/* Top Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Order Details &amp; Dispatch
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                STATUS_BADGE[order.status] || "bg-slate-100 text-slate-700"
              }`}
            >
              {order.status}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Order ID <strong className="text-slate-900">{order.id}</strong> •{" "}
            {order.date}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print order invoice"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <Printer size={15} />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dispatch panel"
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Customer & Delivery Details */}
      <div className="rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
            <User size={15} className="text-blue-600" />
            Customer &amp; Delivery Details
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
            OTP Verified
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-[11px] text-slate-400">Customer Name</p>
            <p className="font-bold text-slate-900 mt-0.5">{order.customer}</p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Primary Contact</p>
            <p className="font-bold text-slate-900 mt-0.5">{order.phone}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-[11px] text-slate-400">Delivery Address</p>
            <p className="font-semibold text-slate-800 mt-0.5">
              {order.fullAddress}
            </p>
          </div>
        </div>

        {order.specialNote && (
          <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 flex items-start gap-2 text-xs">
            <AlertCircle size={15} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-800 text-[11px]">
                Special Delivery Instruction
              </p>
              <p className="text-amber-900/80 mt-0.5">
                &ldquo;{order.specialNote}&rdquo;
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Item Breakdown */}
      <div className="rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag size={15} className="text-blue-600" />
            Item Breakdown
          </h3>
          <span className="text-[11px] text-slate-400">
            1 Item / {order.qty} {order.qty === 1 ? "Unit" : "Units"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3 min-w-0">
            {order.thumb ? (
              <img
                src={order.thumb}
                alt={order.itemTitle}
                className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 p-1.5 object-contain shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 text-[11px] font-bold flex items-center justify-center shrink-0">
                {order.thumbText || "ITEM"}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {order.itemTitle}
              </p>
              <p className="text-[11px] text-slate-400 font-mono">
                SKU: {order.sku}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Qty: {order.qty} × LKR {order.unitPrice.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm font-extrabold text-slate-900 shrink-0">
            LKR {subtotal.toLocaleString()}
          </p>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span>Subtotal (1 item)</span>
            <span className="font-semibold text-slate-800">
              LKR {subtotal.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Delivery Fee ({order.location})</span>
            <span
              className={`font-semibold ${
                order.deliveryFee === 0 ? "text-emerald-600" : "text-slate-800"
              }`}
            >
              {order.deliveryFee === 0
                ? "FREE (Above Rs. 15,000 promo)"
                : `LKR ${order.deliveryFee.toLocaleString()}`}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Estimated VAT / Tax (8%)</span>
            <span className="font-semibold text-slate-800">Included</span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-extrabold text-slate-900">
            Total Amount
          </span>
          <div className="text-right">
            <p className="text-lg sm:text-xl font-extrabold text-blue-600">
              LKR {totalAmount.toLocaleString()}
            </p>
            <p className="text-[10px] font-semibold text-emerald-600">
              ✓ {order.paymentRef}
            </p>
          </div>
        </div>
      </div>

      {/* Courier Assignment & Dispatch */}
      <div className="rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-4">
        <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
          <Truck size={15} className="text-blue-600" />
          Courier Assignment &amp; Dispatch
        </h3>

        <div>
          <label className="block text-[11px] font-semibold text-slate-600 mb-1.5">
            Assign Courier Service Provider
          </label>
          <select
            value={courier}
            onChange={(e) => setCourier(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {COURIER_PROVIDERS.map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label className="text-[11px] font-semibold text-slate-600">
              Courier Tracking ID / Waybill No
            </label>
            <button
              type="button"
              onClick={handleGenerateWaybill}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
            >
              <RefreshCw size={11} />
              <span>Generate Waybill</span>
            </button>
          </div>

          <div className="relative">
            <input
              type="text"
              value={waybill}
              onChange={(e) => setWaybill(e.target.value)}
              placeholder="PRN-LK-982841-CMB"
              className="w-full rounded-xl border border-slate-200 px-3.5 pr-10 py-2.5 text-base sm:text-xs font-mono text-slate-800 focus:outline-none focus:border-blue-500"
            />
            <Barcode
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-700">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={sendSms}
              onChange={(e) => setSendSms(e.target.checked)}
              className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
            />
            <span>Send automated SMS tracking link to customer</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={sendWhatsapp}
              onChange={(e) => setSendWhatsapp(e.target.checked)}
              className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
            />
            <span>Send WhatsApp invoice &amp; delivery confirmation</span>
          </label>
        </div>

        {savedToast && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <CheckCircle2 size={15} />
            <span>
              Order {order.id} updated to Dispatched ({waybill})!
            </span>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={handleDispatchSubmit}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Send size={14} />
            <span>Update Tracking &amp; Dispatch Package</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print AWB &amp; Shipping Label</span>
          </button>
        </div>
      </div>
    </section>
  );
}
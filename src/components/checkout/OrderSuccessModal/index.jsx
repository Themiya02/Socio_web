import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Check,
  Copy,
  ShieldCheck,
  ShoppingBag,
  MapPin,
  Truck,
  ArrowRight,
  Lock,
} from "lucide-react";

export default function OrderSuccessModal({
  isOpen,
  onClose,
  orderId,
  finalTotal,
  paymentLabel,
  items,
  customerName,
  fullAddress,
  shippingEta,
}) {
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const firstItem = items[0];
  const extraItemsCount = Math.max(0, items.length - 1);

  const handleCopyOrderId = () => {
    navigator.clipboard?.writeText(orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-8 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation modal"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Celebration Header */}
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100/80 flex items-center justify-center mx-auto">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Check size={22} strokeWidth={3} />
            </div>
          </div>

          <h2 className="mt-4 text-xl sm:text-2xl font-extrabold text-slate-900">
            Order Placed Successfully! 🎉
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Thank you for shopping with Socio.lk! We&apos;ve sent an order
            confirmation email and SMS with your invoice.
          </p>

          {/* Order ID Copy Pill */}
          <button
            type="button"
            onClick={handleCopyOrderId}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200/70 border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <span>Order ID:</span>
            <strong className="font-mono text-slate-900">{orderId}</strong>
            {copiedId ? (
              <Check size={14} className="text-emerald-600" />
            ) : (
              <Copy size={14} className="text-slate-400" />
            )}
          </button>
        </div>

        {/* Order Receipt Box */}
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Total Paid
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-blue-600">
                LKR{" "}
                {finalTotal.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
              <ShieldCheck size={13} className="text-emerald-600" />
              {paymentLabel}
            </span>
          </div>

          {firstItem && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ShoppingBag size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {firstItem.name}
                  {extraItemsCount > 0 ? ` + ${extraItemsCount} more` : ""}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Qty: {items.reduce((sum, i) => sum + i.quantity, 0)} • Socio.lk
                  Verified Warranty
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
              <MapPin size={15} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-slate-400">
                Delivery Destination
              </p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">
                {customerName}, {fullAddress}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <Truck size={15} className="shrink-0" />
            <span>{shippingEta}</span>
          </div>
        </div>

        {/* Assistance Note */}
        <p className="mt-4 text-center text-[11px] text-slate-500 leading-relaxed flex items-center justify-center gap-1.5 flex-wrap">
          <Lock size={12} className="text-emerald-600 shrink-0" />
          <span>Need assistance? Call Colombo Dispatch Helpline:</span>
          <a
            href="tel:+94778822391"
            className="font-bold text-slate-800 hover:underline"
          >
            +94 77 882 2391
          </a>
          <span>or</span>
          <a
            href="https://wa.me/94778822391"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-blue-600 hover:underline"
          >
            Track on WhatsApp
          </a>
        </p>

        {/* Bottom Buttons */}
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("/cart");
              window.scrollTo(0, 0);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            Back to Cart
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("/shop");
              window.scrollTo(0, 0);
            }}
            className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight, Lock, ShieldCheck, PhoneCall } from "lucide-react";

export default function CheckoutSummaryCard({
  subtotal,
  discount,
  discountLabel,
  shippingFee,
  shippingLabel,
  finalTotal,
  agreedTerms,
  onToggleTerms,
  termsError,
  onPlaceOrder,
}) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
              5
            </span>
            <h2 className="text-base font-extrabold text-slate-900">
              Final total
            </h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
            Summary
          </span>
        </div>

        {/* Breakdown Lines */}
        <div className="mt-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span>Products Subtotal</span>
            <span className="font-bold text-slate-900">
              Rs. {subtotal.toLocaleString()}
            </span>
          </div>

          {discount > 0 && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200/70 px-2.5 py-2 flex items-center justify-between text-emerald-700 font-semibold">
              <span>{discountLabel}</span>
              <span>- Rs. {discount.toLocaleString()}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-slate-600">
            <span>
              Delivery Fee{" "}
              <span className="text-slate-400">({shippingLabel})</span>
            </span>
            <span className="font-bold text-slate-900">
              {shippingFee === 0 ? "FREE" : `Rs. ${shippingFee.toLocaleString()}`}
            </span>
          </div>
        </div>

        {/* Dark Navy Total Box */}
        <div className="mt-4 rounded-2xl bg-[#0B1220] text-white p-4">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="text-slate-400">Total Amount Due</span>
            <span className="font-semibold text-emerald-400">
              ✓ VAT &amp; TRCSL Included
            </span>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold text-slate-200">
              Final Total:
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-white">
              LKR{" "}
              {finalTotal.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          {discount > 0 && (
            <p className="mt-2 pt-2 border-t border-white/10 text-[10px] text-emerald-300">
              You saved Rs. {discount.toLocaleString()} with promo discount!
            </p>
          )}
        </div>

        {/* Terms Checkbox */}
        <div className="mt-4">
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedTerms}
              onChange={(e) => onToggleTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-blue-600 cursor-pointer shrink-0"
            />
            <span className="text-[11px] text-slate-600 leading-snug">
              I have read and agree to the website{" "}
              <Link
                to="/terms"
                onClick={() => window.scrollTo(0, 0)}
                className="text-blue-600 font-semibold hover:underline"
              >
                Terms and Conditions
              </Link>
              , warranty guidelines, and refund policies.
            </span>
          </label>
          {termsError && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {termsError}
            </p>
          )}
        </div>

        {/* Place Order CTA */}
        <button
          type="button"
          onClick={onPlaceOrder}
          className="mt-4 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <span>PLACE ORDER NOW</span>
          <ArrowRight size={16} />
        </button>

        {/* Security Footnotes */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
          <p className="flex items-center gap-2">
            <Lock size={13} className="text-emerald-600 shrink-0" />
            <span>Bank-grade 256-Bit SSL encrypted secure payment</span>
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={13} className="text-blue-600 shrink-0" />
            <span>100% Genuine product with official serialized warranty</span>
          </p>
        </div>
      </section>

      {/* Support Quick Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-xs flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <PhoneCall size={15} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">
              Have a question before paying?
            </p>
            <p className="text-[10px] text-slate-400">
              Mon–Sat: 9:30 AM – 7:30 PM
            </p>
          </div>
        </div>

        <a
          href="tel:+94112058484"
          className="text-xs font-extrabold text-blue-600 hover:underline shrink-0"
        >
          011 205 8484
        </a>
      </div>
    </div>
  );
}
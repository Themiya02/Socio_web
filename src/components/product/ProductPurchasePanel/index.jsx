import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Star,
  CreditCard,
  ChevronUp,
  ChevronDown,
  CheckCircle2,
  Plug,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  Truck,
  Lock,
} from "lucide-react";

export default function ProductPurchasePanel({
  product,
  onAddToCart,
  onReviewsClick,
}) {
  const navigate = useNavigate();
  const [highlightsOpen, setHighlightsOpen] = useState(true);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || "Phantom Black"
  );
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAdd = () => {
    onAddToCart(quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    onAddToCart(quantity);
    navigate("/cart");
    window.scrollTo(0, 0);
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-7 shadow-xs">
      {/* Top Row: Official Store Badge + SKU */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] sm:text-[11px] font-bold text-blue-700">
          <ShieldCheck size={13} />
          {product.brandStoreLabel}
        </span>

        <span className="text-[11px] font-medium text-slate-400">
          SKU: {product.sku}
        </span>
      </div>

      {/* Title */}
      <h1 className="mt-3 text-xl sm:text-2xl lg:text-[26px] font-extrabold text-slate-900 leading-snug">
        {product.title}
      </h1>

      {/* Rating & Sold Stats */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1 font-bold text-slate-900">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {product.rating}
        </span>
        <span className="text-slate-300">•</span>
        <button
          type="button"
          onClick={onReviewsClick}
          className="font-semibold text-blue-600 hover:underline cursor-pointer"
        >
          {product.reviews} Verified Reviews
        </button>
        <span className="text-slate-300">•</span>
        <span className="text-slate-500">{product.soldLabel}</span>
      </div>

      {/* Pricing */}
      <div className="mt-5">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Rs. {product.price.toLocaleString()}
          </span>

          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}

          {product.saveAmount > 0 && (
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
              Save Rs. {product.saveAmount.toLocaleString()} ({product.discountPercent}% OFF)
            </span>
          )}
        </div>

        <p className="mt-1 text-[11px] text-slate-500">
          Includes all local import taxes, TRCSL approval &amp; VAT.
        </p>
      </div>

      {/* Installment Banner */}
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/70 p-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-extrabold shrink-0">
            0%
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">
              Or 3 x Rs. {product.installment} with{" "}
              <span className="text-blue-600">KOKO / Mintpay</span>
            </p>
            <p className="text-[10px] text-slate-500 truncate">
              0% Interest • Instant Sri Lanka SMS Approval
            </p>
          </div>
        </div>
        <CreditCard size={18} className="text-blue-500 shrink-0" />
      </div>

      {/* Collapsible Key Highlights */}
      <div className="mt-4 rounded-2xl border border-slate-200/80 overflow-hidden">
        <button
          type="button"
          onClick={() => setHighlightsOpen((prev) => !prev)}
          aria-expanded={highlightsOpen}
          className="w-full px-4 py-3 bg-slate-50/70 flex items-center justify-between gap-2 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-900">
              Key Highlights
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
              {product.highlights.length} Key Specs
            </span>
          </div>
          {highlightsOpen ? (
            <ChevronUp size={16} className="text-slate-400" />
          ) : (
            <ChevronDown size={16} className="text-slate-400" />
          )}
        </button>

        {highlightsOpen && (
          <div className="p-4 bg-white border-t border-slate-100 space-y-2.5">
            {product.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
              >
                <CheckCircle2
                  size={14}
                  className="text-blue-600 shrink-0 mt-0.5"
                />
                <span>{item}</span>
              </div>
            ))}
            <p className="pt-1 text-[10px] italic text-slate-400">
              *Note: Product specifications and packaging may slightly vary
              based on regional official distribution.
            </p>
          </div>
        )}
      </div>

      {/* Color Selector */}
      <div className="mt-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
          Color:{" "}
          <span className="text-slate-900">
            {selectedColor.toUpperCase()} (SELECTED)
          </span>
        </p>
        <div className="mt-2 flex items-center gap-2.5">
          {product.colors.map((color) => {
            const isSelected = selectedColor === color.name;
            return (
              <button
                key={color.name}
                type="button"
                aria-label={`Select ${color.name}`}
                onClick={() => setSelectedColor(color.name)}
                className={`w-7 h-7 rounded-full p-0.5 transition-all cursor-pointer ${
                  isSelected
                    ? "ring-2 ring-blue-600 ring-offset-2"
                    : "ring-1 ring-slate-300 hover:ring-slate-400"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Plug Configuration */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] mb-1.5">
          <span className="font-bold uppercase tracking-wider text-slate-700">
            Plug Configuration
          </span>
          <span className="font-semibold text-blue-600">
            Sri Lanka Standard
          </span>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
          <span className="flex items-center gap-2 min-w-0">
            <Plug size={14} className="text-blue-600 shrink-0" />
            <span className="truncate">{product.plugSpec}</span>
          </span>
          <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
        </div>
      </div>

      {/* Urgency Stock Banner */}
      <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 flex items-start sm:items-center gap-2 text-[11px] font-semibold text-amber-900">
        <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1 sm:mt-0 animate-pulse" />
        <span>{product.stockWarning}</span>
      </div>

      {/* Quantity + Add to Cart + Wishlist */}
      <div className="mt-5 flex items-center gap-2.5">
        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50/70 px-1.5 py-1 shrink-0">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white disabled:opacity-40 cursor-pointer"
          >
            <Minus size={14} />
          </button>
          <span className="w-8 text-center text-sm font-bold text-slate-900">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white cursor-pointer"
          >
            <Plus size={14} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            addedFeedback
              ? "border-emerald-500 bg-emerald-50 text-emerald-700"
              : "border-blue-600 bg-white hover:bg-blue-50 text-blue-600"
          }`}
        >
          <ShoppingBag size={15} />
          <span>{addedFeedback ? "Added to Cart!" : "Add to cart"}</span>
        </button>

        <button
          type="button"
          onClick={() => setWishlisted((prev) => !prev)}
          aria-label="Toggle wishlist"
          className={`p-2.5 rounded-xl border transition-colors shrink-0 cursor-pointer ${
            wishlisted
              ? "border-rose-200 bg-rose-50 text-rose-500"
              : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
          }`}
        >
          <Heart size={18} className={wishlisted ? "fill-rose-500" : ""} />
        </button>
      </div>

      {/* Primary Buy Now CTA */}
      <button
        type="button"
        onClick={handleBuyNow}
        className="mt-3 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold tracking-wide shadow-sm transition-colors cursor-pointer"
      >
        BUY NOW
      </button>

      {/* Bottom Trust Bullet List */}
      <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-[11px] sm:text-xs text-slate-600">
        <div className="flex items-start gap-2.5">
          <Truck size={15} className="text-blue-600 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-900">
              Island-wide Express Delivery:
            </strong>{" "}
            24h Delivery for Colombo &amp; Ratnapura. 2–3 days nationwide.
          </span>
        </div>

        <div className="flex items-start gap-2.5">
          <ShieldCheck size={15} className="text-blue-600 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-900">
              1-Year Official Replacement Warranty:
            </strong>{" "}
            Hassle-free claims directly at Socio.lk service hubs.
          </span>
        </div>

        <div className="flex items-start gap-2.5">
          <Lock size={15} className="text-blue-600 shrink-0 mt-0.5" />
          <span>
            <strong className="text-slate-900">100% Secure Checkout:</strong>{" "}
            LankaQR, Visa/Mastercard, Koko, Mintpay &amp; Cash on Delivery.
          </span>
        </div>
      </div>
    </div>
  );
}
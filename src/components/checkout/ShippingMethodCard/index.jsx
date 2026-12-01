import { Truck, Zap, Store } from "lucide-react";

export const SHIPPING_OPTIONS = [
  {
    id: "standard",
    title: "Standard Delivery",
    desc: "3–5 business days nationwide delivery via insured courier.",
    zone: "Island-wide",
    fee: 300,
    priceLabel: "LKR 300",
    icon: Truck,
  },
  {
    id: "express",
    title: "Express Delivery",
    badge: "Fast",
    desc: "Same day or next business day priority delivery in Western Province.",
    zone: "Colombo Area",
    fee: 500,
    priceLabel: "LKR 500",
    icon: Zap,
  },
  {
    id: "pickup",
    title: "Store Pickup",
    desc: "Collect directly from Colombo 03 Lounge or Thimbirigasyaya Lab.",
    zone: "Ready in 2h",
    fee: 0,
    priceLabel: "FREE",
    icon: Store,
  },
];

export default function ShippingMethodCard({ selectedShipping, onSelectShipping }) {
  const activeOption =
    SHIPPING_OPTIONS.find((opt) => opt.id === selectedShipping) ||
    SHIPPING_OPTIONS[0];

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            4
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Select shipping method
            </h2>
            <p className="text-xs text-slate-500">
              Choose island-wide dispatch or direct lounge pickup
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600 shrink-0">
          {activeOption.title.split(" ")[0]} Selected
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {SHIPPING_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selectedShipping === opt.id;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectShipping(opt.id)}
              className={`rounded-2xl border p-4 text-left flex flex-col justify-between transition-all cursor-pointer ${
                isSelected
                  ? "border-2 border-blue-600 bg-blue-50/30 shadow-2xs"
                  : "border-slate-200/80 bg-white hover:border-slate-300"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Icon size={16} />
                  </div>

                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isSelected ? "border-blue-600" : "border-slate-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-blue-600" />
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    {opt.title}
                  </h3>
                  {opt.badge && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">
                      {opt.badge}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                  {opt.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400">{opt.zone}</span>
                <span
                  className={`font-extrabold ${
                    opt.fee === 0 ? "text-emerald-600" : "text-blue-600"
                  }`}
                >
                  {opt.priceLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
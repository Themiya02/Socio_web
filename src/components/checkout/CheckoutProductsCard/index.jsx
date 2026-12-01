export default function CheckoutProductsCard({ items }) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            2
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Your products
          </h2>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600 shrink-0">
          {totalCount} {totalCount === 1 ? "Item" : "Items"} in Cart
        </span>
      </div>

      {/* Product Rows */}
      <div className="space-y-3">
        {items.map((item) => {
          const linePrice = item.price * item.quantity;
          const originalLine = item.originalPrice
            ? item.originalPrice * item.quantity
            : Math.round(linePrice * 1.15);

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-16 h-16 rounded-xl bg-white border border-slate-200/80 p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full w-auto object-contain"
                  />
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                      IN STOCK
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {item.variant || "Official Warranty"}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 mt-1 truncate">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Qty: {item.quantity} • 1-Year Official Socio Warranty
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0 pl-20 sm:pl-0">
                <p className="text-[11px] text-slate-400 line-through">
                  Rs. {originalLine.toLocaleString()}
                </p>
                <p className="text-sm sm:text-base font-extrabold text-slate-900">
                  Rs. {linePrice.toLocaleString()}
                </p>
                <p className="text-[10px] font-bold text-emerald-600">
                  Save 13%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
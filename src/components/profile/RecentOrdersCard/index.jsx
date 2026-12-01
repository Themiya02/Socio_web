import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight, Truck, CheckCircle2 } from "lucide-react";

export default function RecentOrdersCard({ orders }) {
  return (
    <section
      id="profile-recent-orders"
      className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShoppingCart size={17} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Recent Orders Summary
            </h2>
            <p className="text-xs text-slate-500">
              Track your recent authentic gadget purchases &amp; TRCSL
              warranties
            </p>
          </div>
        </div>

        <Link
          to="/shop"
          onClick={() => window.scrollTo(0, 0)}
          className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline shrink-0"
        >
          <span>View All Orders</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* Mobile Cards View (< md) */}
      <div className="mt-4 space-y-3 md:hidden">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-slate-200/80 p-3.5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold text-blue-600">
                  {order.id}
                </p>
                <p className="text-[10px] text-slate-400">{order.date}</p>
              </div>

              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  order.status === "In Transit"
                    ? "bg-blue-50 text-blue-600"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {order.status === "In Transit" ? (
                  <Truck size={11} />
                ) : (
                  <CheckCircle2 size={11} />
                )}
                {order.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={order.image}
                alt={order.title}
                className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-100 p-1 object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">
                  {order.title}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  {order.specs}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold text-slate-900">
                  Rs. {order.total.toLocaleString()}
                </p>
                <p className="text-[10px] text-emerald-600 font-semibold">
                  {order.payment}
                </p>
              </div>

              {order.actionType === "track" ? (
                <Link
                  to="/shipping"
                  onClick={() => window.scrollTo(0, 0)}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold"
                >
                  Track
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Invoice
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop & Tablet Table View (md+) */}
      <div className="mt-4 hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3 pr-4">Order ID</th>
              <th className="py-3 px-4">Purchase Date</th>
              <th className="py-3 px-4">Item Details</th>
              <th className="py-3 px-4">Order Total</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 pl-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50">
                <td className="py-4 pr-4">
                  <p className="font-extrabold text-blue-600">{order.id}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {order.waybill}
                  </p>
                </td>

                <td className="py-4 px-4 whitespace-nowrap">
                  <p className="font-semibold text-slate-800">{order.date}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {order.time}
                  </p>
                </td>

                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={order.image}
                      alt={order.title}
                      className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 p-1 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900">{order.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {order.specs}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-4 px-4 whitespace-nowrap">
                  <p className="font-extrabold text-slate-900">
                    Rs. {order.total.toLocaleString()}
                  </p>
                  <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
                    {order.payment}
                  </p>
                </td>

                <td className="py-4 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      order.status === "In Transit"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {order.status === "In Transit" ? (
                      <Truck size={11} />
                    ) : (
                      <CheckCircle2 size={11} />
                    )}
                    {order.status}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {order.statusNote}
                  </p>
                </td>

                <td className="py-4 pl-4 text-right whitespace-nowrap">
                  {order.actionType === "track" ? (
                    <Link
                      to="/shipping"
                      onClick={() => window.scrollTo(0, 0)}
                      className="inline-block px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                    >
                      Track
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Invoice
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
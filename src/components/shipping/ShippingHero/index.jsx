import { Truck, Search, X, Zap, ShieldCheck, Map } from "lucide-react";
import Container from "../../common/Container";
import { QUICK_SHIPPING_SEARCHES } from "../../../data/shippingData";

export default function ShippingHero({ searchQuery, onSearchChange }) {
  return (
    <section className="pt-8 sm:pt-10 pb-6 sm:pb-8">
      <Container>
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-600">
            <Truck size={12} />
            Logistics &amp; Dispatch Portal
          </span>

          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
            Shipping &amp; Delivery Policy
          </h1>

          <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
            Fast, Trackable, and Reliable Delivery Across Sri Lanka.
            Authoritative dispatch standards, transit insurance, and doorstep
            guarantees for all 25 districts.
          </p>

          {/* Search Bar */}
          <div className="mt-5 max-w-xl print:hidden">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search shipping options, timelines, courier info..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-white text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-slate-400 font-medium">Quick search:</span>
              {QUICK_SHIPPING_SEARCHES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSearchChange(item)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 hover:border-blue-400 hover:text-blue-600 text-slate-700 font-semibold transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Highlight Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Zap size={18} />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900">
                Same-Day Dispatch
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Orders confirmed before 11:00 AM
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900">
                100% Insured Delivery
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Tamper-evident seals on all devices
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Map size={18} />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900">
                Islandwide Coverage
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Direct fulfillment to all 25 districts
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
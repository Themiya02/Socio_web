import { Link } from "react-router-dom";
import {
  Shield,
  Truck,
  ClipboardList,
  Scale,
  Map,
  Users,
  Download,
  AlertTriangle,
  Headphones,
} from "lucide-react";
import { SHIPPING_SECTIONS } from "../../../data/shippingData";

const SECTION_ICONS = {
  "shipping-tiers": Truck,
  "order-processing": ClipboardList,
  "delivery-rules": Scale,
  "islandwide-coverage": Map,
  "courier-partners": Users,
};

export default function ShippingSidebar({ activeSection, onSelectSection }) {
  return (
    <>
      {/* Mobile & Tablet Horizontal Quick-Jump Bar */}
      <div className="lg:hidden mb-5 print:hidden">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SHIPPING_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:border-blue-400"
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 print:hidden">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Shield size={16} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Logistics Portal
              </h2>
              <p className="text-[10px] text-slate-400">
                Shipping &amp; Delivery Index
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            {SHIPPING_SECTIONS.map((section) => {
              const Icon = SECTION_ICONS[section.id] || Truck;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => onSelectSection(section.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    size={14}
                    className={isActive ? "text-white shrink-0" : "text-slate-400 shrink-0"}
                  />
                  <span className="truncate">{section.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="my-4 border-t border-slate-100" />

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download size={14} />
            <span>Download Policy PDF</span>
          </button>

          {/* Dispatch Hot-Desk Box */}
          <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              Dispatch Hot-Desk
            </p>
            <a
              href="tel:+94778822391"
              className="mt-1 block text-xs font-extrabold text-slate-900 hover:text-blue-600 transition-colors"
            >
              +94 77 882 2391
            </a>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Mon–Sat (8:30 AM – 7:30 PM)
            </p>
          </div>

          {/* Bottom Quick Links */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="flex items-center gap-2 hover:text-rose-600 transition-colors"
            >
              <AlertTriangle size={13} />
              <span>Report Issue</span>
            </Link>
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="flex items-center gap-2 hover:text-blue-600 transition-colors"
            >
              <Headphones size={13} />
              <span>Support Desk</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
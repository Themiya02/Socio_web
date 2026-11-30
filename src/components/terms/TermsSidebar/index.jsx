import { Link } from "react-router-dom";
import {
  BookOpen,
  UserCheck,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  Scale,
  Flag,
  HelpCircle,
  Phone,
  MessageCircle,
} from "lucide-react";
import { TERMS_CLAUSES } from "../../../data/termsData";

const CLAUSE_ICONS = {
  "clause-1": BookOpen,
  "clause-2": UserCheck,
  "clause-3": ShoppingBag,
  "clause-4": CreditCard,
  "clause-5": Truck,
  "clause-6": RotateCcw,
  "clause-7": Scale,
};

export default function TermsSidebar({ activeClause, onSelectClause }) {
  return (
    <>
      {/* Mobile & Tablet Horizontal Quick-Jump Bar */}
      <div className="lg:hidden mb-5 print:hidden">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {TERMS_CLAUSES.map((clause) => {
            const isActive = activeClause === clause.id;
            return (
              <button
                key={clause.id}
                type="button"
                onClick={() => onSelectClause(clause.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:border-blue-400"
                }`}
              >
                {clause.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Table of Contents */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-4 print:hidden">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-800">
                Table of Contents
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Version 4.2 • Effective Nov 2024
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold shrink-0">
              7 Clauses
            </span>
          </div>

          <nav className="space-y-1">
            {TERMS_CLAUSES.map((clause) => {
              const Icon = CLAUSE_ICONS[clause.id] || BookOpen;
              const isActive = activeClause === clause.id;

              return (
                <button
                  key={clause.id}
                  type="button"
                  onClick={() => onSelectClause(clause.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold border-l-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      isActive ? "text-blue-600 shrink-0" : "text-slate-400 shrink-0"
                    }
                  />
                  <span className="truncate">{clause.title}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="w-full py-2.5 px-3 rounded-xl border border-rose-200 bg-rose-50/40 hover:bg-rose-50 text-rose-600 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Flag size={13} />
              <span>Report a Violation</span>
            </Link>
          </div>
        </div>

        {/* Legal Help Card */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700">
            <HelpCircle size={14} />
            <span>Questions on our terms?</span>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Our Colombo-based legal compliance desk is available Monday through
            Saturday.
          </p>

          <div className="pt-1 space-y-1.5 text-xs font-semibold">
            <a
              href="tel:+94778822391"
              className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Phone size={13} className="text-blue-600 shrink-0" />
              <span>+94 77 882 2391</span>
            </a>

            <a
              href="https://wa.me/94778822391"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              <MessageCircle size={13} className="text-emerald-600 shrink-0" />
              <span>WhatsApp Legal Desk</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
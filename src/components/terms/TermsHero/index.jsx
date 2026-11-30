import { Link } from "react-router-dom";
import { Clock, ShieldCheck, Printer, Mail, Search, X } from "lucide-react";
import Container from "../../common/Container";
import { COMMON_TERMS_QUERIES } from "../../../data/termsData";

export default function TermsHero({ searchQuery, onSearchChange }) {
  return (
    <section className="pt-8 sm:pt-10 pb-6 sm:pb-8 border-b border-slate-200/80 bg-white">
      <Container>
        {/* Top Meta Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-medium text-slate-600">
            <Clock size={12} className="text-slate-500" />
            Last updated: October 2026
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold text-blue-600">
            <ShieldCheck size={12} />
            Version 4.2 Legal Standard
          </span>
        </div>

        {/* Title & Action Buttons */}
        <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
              Terms of Service
            </h1>
            <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
              Please read these terms carefully before accessing Socio.lk
              services, ordering electronic devices, or activating manufacturer
              warranty protections across Sri Lanka.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>Print Version</span>
            </button>

            <Link
              to="/contact"
              onClick={() => window.scrollTo(0, 0)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-blue-500 hover:text-blue-600 text-xs font-semibold text-slate-700 inline-flex items-center gap-2 transition-colors"
            >
              <Mail size={14} />
              <span>Contact Legal Team</span>
            </Link>
          </div>
        </div>

        {/* Search Clauses Input */}
        <div className="mt-6 max-w-2xl print:hidden">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search terms, clauses, refunds, TRCSL warranties, Koko BNPL..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 focus:bg-white transition-all"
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

          {/* Common Query Quick Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="text-slate-400 font-medium">Common queries:</span>
            {COMMON_TERMS_QUERIES.map((query) => (
              <button
                key={query}
                type="button"
                onClick={() => onSearchChange(query)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 font-semibold transition-colors cursor-pointer"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
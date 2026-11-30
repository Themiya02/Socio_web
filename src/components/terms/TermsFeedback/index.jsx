import { useState } from "react";
import { ThumbsUp, AlertCircle, CheckCircle2 } from "lucide-react";

export default function TermsFeedback() {
  const [feedback, setFeedback] = useState(null);

  return (
    <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <ThumbsUp size={16} />
        </div>
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-slate-900">
            Was this documentation clear and helpful?
          </h3>
          <p className="text-[11px] text-slate-500">
            Your feedback helps our legal engineering team enhance
            transparency.
          </p>
        </div>
      </div>

      {feedback ? (
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 shrink-0">
          <CheckCircle2 size={15} />
          <span>
            {feedback === "helpful"
              ? "Thank you for your feedback!"
              : "Thanks! Our legal team will review for clarity."}
          </span>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setFeedback("helpful")}
            className="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/60 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <CheckCircle2 size={13} className="text-emerald-600" />
            <span>Yes, fully clear</span>
          </button>

          <button
            type="button"
            onClick={() => setFeedback("clarify")}
            className="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/60 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <AlertCircle size={13} className="text-amber-500" />
            <span>Needs clarification</span>
          </button>
        </div>
      )}
    </div>
  );
}
import { useState } from "react";
import { ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";

export default function ShippingFeedback() {
  const [feedback, setFeedback] = useState(null);

  return (
    <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs text-center print:hidden">
      <h3 className="text-sm sm:text-base font-bold text-slate-900">
        Was this shipping policy clear and helpful?
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Your feedback directly shapes our logistics dispatch transparency
        standards.
      </p>

      {feedback ? (
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-600">
          <CheckCircle2 size={15} />
          <span>
            {feedback === "clear"
              ? "Thank you for your feedback!"
              : "Thanks! Our logistics team will improve this guide."}
          </span>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setFeedback("clear")}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ThumbsUp size={13} className="text-slate-500" />
            <span>Yes, completely clear</span>
          </button>

          <button
            type="button"
            onClick={() => setFeedback("clarify")}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ThumbsDown size={13} className="text-slate-500" />
            <span>Needs clarification</span>
          </button>
        </div>
      )}
    </div>
  );
}
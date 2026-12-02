import { useEffect } from "react";
import { AlertTriangle, Trash2, ShieldCheck, AlertCircle } from "lucide-react";

export default function DeleteCustomerModal({
  isOpen,
  customer,
  onClose,
  onConfirmDelete,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !customer) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-2xl border border-rose-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={19} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Delete or Suspend Customer Account
              </h2>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Are you sure you want to delete{" "}
                <strong className="text-slate-900">
                  {customer.name}&apos;s account? This will remove{" "}
                  {customer.ordersCount} saved orders
                </strong>{" "}
                and address history permanently across all regional nodes.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/70 p-3 flex items-start gap-2 text-[11px] text-rose-700">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <span>
              Compliance Note: Customer financial invoice copies will be
              archived for statutory tax auditing.
            </span>
          </div>

          <div className="mt-5 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirmDelete(customer.id);
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Trash2 size={13} />
              <span>Confirm Delete</span>
            </button>
          </div>
        </div>

        {/* Dark Registry Footer Strip */}
        <div className="rounded-2xl bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck size={16} className="text-blue-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold truncate">
                Socio.lk Central Registry
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                Sri Lanka Telecommunications Act &amp; Privacy Shield Validated
              </p>
            </div>
          </div>
          <span className="text-[9px] font-mono font-bold text-emerald-400 shrink-0 text-right leading-tight">
            SECURE
            <br />
            NODE
          </span>
        </div>
      </div>
    </div>
  );
}
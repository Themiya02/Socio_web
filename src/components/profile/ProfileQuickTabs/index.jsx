import { Package, User, Shield, ChevronRight, Check } from "lucide-react";

export default function ProfileQuickTabs({
  activeTab,
  onSelectTab,
  activeOrdersCount = 2,
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
      {/* My Orders Card */}
      <button
        type="button"
        onClick={() => onSelectTab("orders")}
        className={`rounded-2xl border p-4 bg-white flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
          activeTab === "orders"
            ? "border-2 border-blue-600 shadow-xs"
            : "border-slate-200/80 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Package size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">
                My Orders
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                {activeOrdersCount} Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              Track &amp; manage orders
            </p>
          </div>
        </div>
        <ChevronRight size={16} className="text-slate-400 shrink-0" />
      </button>

      {/* Profile Card */}
      <button
        type="button"
        onClick={() => onSelectTab("profile")}
        className={`rounded-2xl border p-4 bg-white flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
          activeTab === "profile"
            ? "border-2 border-blue-600 shadow-xs"
            : "border-slate-200/80 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <User size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-blue-600">Profile</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-[10px] font-bold">
                Editing
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              Update your info
            </p>
          </div>
        </div>
        <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
          <Check size={12} strokeWidth={3} />
        </span>
      </button>

      {/* Security Card */}
      <button
        type="button"
        onClick={() => onSelectTab("security")}
        className={`rounded-2xl border p-4 bg-white flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
          activeTab === "security"
            ? "border-2 border-blue-600 shadow-xs"
            : "border-slate-200/80 hover:border-slate-300"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Shield size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">Security</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                Protected
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              Change password &amp; 2FA
            </p>
          </div>
        </div>
        <ChevronRight size={16} className="text-slate-400 shrink-0" />
      </button>
    </section>
  );
}
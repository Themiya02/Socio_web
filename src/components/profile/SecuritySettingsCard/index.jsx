import { useState } from "react";
import {
  ShieldCheck,
  KeyRound,
  Eye,
  EyeOff,
  Smartphone,
  Lock,
  CheckCircle2,
} from "lucide-react";

const getStrengthInfo = (password) => {
  if (!password) return { level: 0, label: "", color: "bg-slate-200" };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { level: 1, label: "Weak", color: "bg-rose-500" };
  if (score === 2) return { level: 2, label: "Fair", color: "bg-amber-500" };
  if (score === 3) return { level: 3, label: "Strong", color: "bg-emerald-500" };
  return { level: 4, label: "Very Strong", color: "bg-emerald-600" };
};

export default function SecuritySettingsCard({ highlighted }) {
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const [visible, setVisible] = useState({
    current: false,
    next: false,
    confirm: false,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const strength = getStrengthInfo(passwords.next);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(false);

    if (!passwords.current) {
      setError("Please enter your current password.");
      return;
    }
    if (passwords.next.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setError("New password and confirmation do not match.");
      return;
    }

    setError("");
    setSuccess(true);
    setPasswords({ current: "", next: "", confirm: "" });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section
      id="profile-security-settings"
      className={`scroll-mt-24 rounded-2xl border bg-white p-5 sm:p-6 shadow-xs transition-all h-full flex flex-col justify-between ${
        highlighted
          ? "border-blue-500 ring-2 ring-blue-500/15"
          : "border-slate-200/80"
      }`}
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Security Settings
              </h2>
              <p className="text-xs text-slate-500">
                Protect account credentials
              </p>
            </div>
          </div>
          <KeyRound size={16} className="text-slate-300 shrink-0 mt-1" />
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Current Password */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Current Password
            </label>
            <div className="relative">
              <input
                type={visible.current ? "text" : "password"}
                value={passwords.current}
                onChange={(e) =>
                  setPasswords((prev) => ({ ...prev, current: e.target.value }))
                }
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-slate-200 px-3.5 pr-10 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setVisible((prev) => ({ ...prev, current: !prev.current }))
                }
                aria-label="Toggle current password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {visible.current ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </div>

          {/* New Password + 4-Segment Strength Bar */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              New Password
            </label>
            <div className="relative">
              <input
                type={visible.next ? "text" : "password"}
                value={passwords.next}
                onChange={(e) =>
                  setPasswords((prev) => ({ ...prev, next: e.target.value }))
                }
                placeholder="Minimum 8 characters"
                className="w-full rounded-xl border border-slate-200 px-3.5 pr-10 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setVisible((prev) => ({ ...prev, next: !prev.next }))
                }
                aria-label="Toggle new password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {visible.next ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>

            {/* 4-Segment Password Strength Bar */}
            <div className="mt-2.5 flex items-center gap-1.5">
              {[1, 2, 3, 4].map((seg) => (
                <div
                  key={seg}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    passwords.next
                      ? seg <= strength.level
                        ? strength.color
                        : "bg-slate-200"
                      : seg <= 3
                      ? "bg-emerald-500"
                      : "bg-slate-200"
                  }`}
                />
              ))}
              <span className="text-[11px] font-bold text-emerald-600 ml-1 shrink-0">
                {passwords.next ? strength.label : "Strong"}
              </span>
            </div>
          </div>

          {/* Confirm New Password */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={visible.confirm ? "text" : "password"}
                value={passwords.confirm}
                onChange={(e) =>
                  setPasswords((prev) => ({ ...prev, confirm: e.target.value }))
                }
                placeholder="Repeat new password"
                className="w-full rounded-xl border border-slate-200 px-3.5 pr-10 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setVisible((prev) => ({ ...prev, confirm: !prev.confirm }))
                }
                aria-label="Toggle confirm password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {visible.confirm ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </div>

          {/* SMS Two-Factor Auth Toggle */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Smartphone size={15} className="text-blue-600 shrink-0" />
              <span>SMS Two-Factor Auth</span>
            </div>
            <button
              type="button"
              onClick={() => setTwoFactorEnabled((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                twoFactorEnabled
                  ? "bg-white border-blue-200 text-blue-600"
                  : "bg-slate-100 border-slate-200 text-slate-500"
              }`}
            >
              {twoFactorEnabled ? "Enabled" : "Disabled"}
            </button>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-500">{error}</p>
          )}

          {success && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={14} />
              Password updated successfully!
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl border-2 border-blue-600 bg-white hover:bg-blue-50 text-blue-600 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Lock size={14} />
            <span>Update Password</span>
          </button>
        </form>
      </div>
    </section>
  );
}
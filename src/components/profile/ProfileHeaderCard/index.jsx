import { Camera, CheckCircle2, Mail, LogOut } from "lucide-react";

export default function ProfileHeaderCard({
  user,
  onAvatarChange,
  onLogout,
}) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onAvatarChange(previewUrl);
  };

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        {/* Avatar with Camera Upload Trigger */}
        <div className="relative shrink-0">
          <img
            src={user.avatar}
            alt={`${user.firstName} ${user.lastName}`}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-slate-200 shadow-2xs"
          />
          <label
            aria-label="Change profile picture"
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white border-2 border-white flex items-center justify-center shadow-xs cursor-pointer transition-colors"
          >
            <Camera size={13} />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Name & Verified Status */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 truncate">
              {user.firstName} {user.lastName}
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] sm:text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 size={12} />
              Verified Customer
            </span>
          </div>

          <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 truncate">
            <Mail size={13} className="text-slate-400 shrink-0" />
            <span className="truncate">{user.email}</span>
          </p>
        </div>
      </div>

      {/* Logout Button */}
      <button
        type="button"
        onClick={onLogout}
        className="self-start sm:self-center inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50/40 hover:bg-rose-50 text-rose-600 text-xs font-semibold transition-colors shrink-0 cursor-pointer"
      >
        <LogOut size={14} />
        <span>Logout</span>
      </button>
    </section>
  );
}
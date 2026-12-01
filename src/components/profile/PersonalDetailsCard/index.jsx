import { useState } from "react";
import { User, Mail, Check, CheckCircle2 } from "lucide-react";
import { SRI_LANKA_PROVINCES } from "../../../data/profileData";

export default function PersonalDetailsCard({
  user,
  onSaveProfile,
  highlighted,
}) {
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    province: user.province,
    city: user.city,
  });

  const [emailEditable, setEmailEditable] = useState(false);
  const [errors, setErrors] = useState({});
  const [savedMsg, setSavedMsg] = useState(false);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (name === "firstName" && trimmed.length < 2) {
      return "First name is required.";
    }
    if (name === "lastName" && trimmed.length < 2) {
      return "Last name is required.";
    }
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter a valid email address.";
    }
    if (
      name === "phone" &&
      !/^(0?7[0-9]{8})$/.test(trimmed.replace(/\s+/g, ""))
    ) {
      return "Enter a valid Sri Lankan mobile number.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {
      firstName: validateField("firstName", formData.firstName),
      lastName: validateField("lastName", formData.lastName),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
    };

    const activeErrors = Object.fromEntries(
      Object.entries(newErrors).filter(([, val]) => val !== "")
    );
    setErrors(activeErrors);
    if (Object.keys(activeErrors).length > 0) return;

    onSaveProfile(formData);
    setEmailEditable(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <section
      id="profile-personal-details"
      className={`scroll-mt-24 rounded-2xl border bg-white p-5 sm:p-6 shadow-xs transition-all h-full ${
        highlighted
          ? "border-blue-500 ring-2 ring-blue-500/15"
          : "border-slate-200/80"
      }`}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <User size={17} />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Personal Details
            </h2>
            <p className="text-xs text-slate-500">
              Update official contact &amp; delivery identification
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700 shrink-0">
          Profile 100% Completed
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              First Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full rounded-xl border pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                  errors.firstName
                    ? "border-rose-400"
                    : "border-slate-200 focus:border-blue-500"
                }`}
              />
            </div>
            {errors.firstName && (
              <p className="mt-1 text-[11px] text-rose-500">
                {errors.firstName}
              </p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Last Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full rounded-xl border pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 ${
                  errors.lastName
                    ? "border-rose-400"
                    : "border-slate-200 focus:border-blue-500"
                }`}
              />
            </div>
            {errors.lastName && (
              <p className="mt-1 text-[11px] text-rose-500">
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        {/* Official Email Row */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Email Address (Official) <span className="text-rose-500">*</span>
            </label>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-semibold text-emerald-700">
              <Check size={11} />
              Verified
            </span>
          </div>

          <div
            className={`flex items-center rounded-xl border px-3.5 py-2.5 gap-2.5 ${
              emailEditable
                ? "bg-white border-blue-400"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            <Mail size={15} className="text-slate-400 shrink-0" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              readOnly={!emailEditable}
              className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-slate-700 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setEmailEditable((prev) => !prev)}
              className="text-xs font-semibold text-blue-600 hover:underline shrink-0 cursor-pointer"
            >
              {emailEditable ? "Done" : "Change"}
            </button>
          </div>
          {errors.email && (
            <p className="mt-1 text-[11px] text-rose-500">{errors.email}</p>
          )}
          <p className="mt-1 text-[10px] text-slate-400">
            Used for order receipts, tracking notifications, and warranty
            verification.
          </p>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone Number (For OTP / Courier Dispatch){" "}
            <span className="text-rose-500">*</span>
          </label>
          <div
            className={`flex rounded-xl border overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/25 ${
              errors.phone
                ? "border-rose-400"
                : "border-slate-200 focus-within:border-blue-500"
            }`}
          >
            <span className="px-3.5 py-2.5 bg-slate-50 border-r border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 flex items-center shrink-0">
              +94
            </span>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-[11px] text-rose-500">{errors.phone}</p>
          )}
        </div>

        {/* Province & City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Preferred Province
            </label>
            <select
              name="province"
              value={formData.province}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 cursor-pointer"
            >
              {SRI_LANKA_PROVINCES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Primary Hub / City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Footer Submit Row */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          {savedMsg ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={15} />
              Profile updated successfully!
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </section>
  );
}
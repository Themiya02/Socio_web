import { Check, Mail } from "lucide-react";

export default function BillingShippingCard({
  billing,
  errors,
  onChange,
  onBlur,
  isComplete,
}) {
  const inputBase =
    "w-full rounded-xl border px-3.5 py-2.5 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25 transition-colors";

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            1
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Billing &amp; shipping details
          </h2>
        </div>

        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
            isComplete
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}
        >
          {isComplete && <Check size={12} />}
          {isComplete ? "Complete" : "Required"}
        </span>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            First Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={billing.firstName}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Ruwan"
            className={`${inputBase} ${
              errors.firstName
                ? "border-rose-400 focus:border-rose-500"
                : "border-slate-200 focus:border-blue-500"
            }`}
          />
          {errors.firstName && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Last Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={billing.lastName}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Perera"
            className={`${inputBase} ${
              errors.lastName
                ? "border-rose-400 focus:border-rose-500"
                : "border-slate-200 focus:border-blue-500"
            }`}
          />
          {errors.lastName && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {errors.lastName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Mail
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="email"
              name="email"
              value={billing.email}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="ruwan.perera@example.lk"
              className={`${inputBase} pl-10 ${
                errors.email
                  ? "border-rose-400 focus:border-rose-500"
                  : "border-slate-200 focus:border-blue-500"
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone Number (For Courier OTP){" "}
            <span className="text-rose-500">*</span>
          </label>
          <div
            className={`flex rounded-xl border overflow-hidden focus-within:ring-2 focus-within:ring-blue-500/25 ${
              errors.phone
                ? "border-rose-400 focus-within:border-rose-500"
                : "border-slate-200 focus-within:border-blue-500"
            }`}
          >
            <span className="px-3 py-2.5 bg-slate-50 border-r border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 flex items-center shrink-0">
              +94
            </span>
            <input
              type="tel"
              name="phone"
              value={billing.phone}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="77 123 4567"
              className="w-full px-3 py-2.5 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Street Address <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="street"
            value={billing.street}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="No. 45/2, Alfred House Gardens, Galle Road"
            className={`${inputBase} ${
              errors.street
                ? "border-rose-400 focus:border-rose-500"
                : "border-slate-200 focus:border-blue-500"
            }`}
          />
          {errors.street && (
            <p className="mt-1 text-[11px] text-rose-500 font-medium">
              {errors.street}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Apartment / Landmark{" "}
            <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            name="apartment"
            value={billing.apartment}
            onChange={onChange}
            placeholder="Tower B, Level 4, Apt 402"
            className={`${inputBase} border-slate-200 focus:border-blue-500`}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            District{" "}
            <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            name="district"
            value={billing.district}
            onChange={onChange}
            placeholder="Colombo District"
            className={`${inputBase} border-slate-200 focus:border-blue-500`}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            City / Town{" "}
            <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            name="city"
            value={billing.city}
            onChange={onChange}
            placeholder="Colombo 03 (Kollupitiya)"
            className={`${inputBase} border-slate-200 focus:border-blue-500`}
          />
        </div>
      </div>
    </section>
  );
}
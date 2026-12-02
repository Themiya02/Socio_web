import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";

const PROVINCES = [
  "Western Province - Colombo 03",
  "Sabaragamuwa Province",
  "Central Province",
  "Southern Province",
  "North Western Province",
];

export default function EditCustomerModal({
  isOpen,
  customer,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    province: PROVINCES[0],
    street: "",
    status: "Active",
  });

  useEffect(() => {
    if (!isOpen || !customer) return;
    setFormData({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      province: customer.province || PROVINCES[0],
      street: customer.street || "",
      status: customer.status === "Blocked / Flagged" ? "Blocked" : "Active",
    });
  }, [isOpen, customer]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !customer) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...customer,
      name: formData.name.trim() || customer.name,
      email: formData.email.trim() || customer.email,
      phone: formData.phone.trim() || customer.phone,
      province: formData.province,
      street: formData.street,
      status: formData.status === "Blocked" ? "Blocked / Flagged" : "Active",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-7 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <span
              className={`w-10 h-10 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${
                customer.avatarColor || "bg-sky-500"
              }`}
            >
              {customer.initials}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Edit Customer Details
                </h2>
                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px] font-mono font-bold">
                  ID: {customer.id}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Update verified contact coordinates and logistics status
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number (Sri Lanka)
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Province / District
              </label>
              <select
                value={formData.province}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, province: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Primary Street Address (Shipping Hub Anchor)
            </label>
            <input
              type="text"
              value={formData.street}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, street: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          {/* Account Authorization Toggle */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-slate-900">
                Account Authorization Status
              </p>
              <p className="text-[11px] text-slate-500">
                Toggle between standard active buying status and platform hold
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, status: "Active" }))
                }
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  formData.status === "Active"
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-500"
                }`}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, status: "Blocked" }))
                }
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  formData.status === "Blocked"
                    ? "bg-rose-50 text-rose-600"
                    : "text-slate-500"
                }`}
              >
                Blocked
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Check size={15} />
              <span>Save Customer Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
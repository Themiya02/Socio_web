import { useState, useEffect } from "react";
import {
  MapPin,
  X,
  Check,
  User,
  Phone,
  Home,
  Building2,
  CheckCircle2,
} from "lucide-react";
import {
  SRI_LANKA_PROVINCES,
  DISTRICT_CITIES,
} from "../../../data/profileData";

const ADDRESS_TAGS = ["Home", "Office / Tech", "Family", "Other"];

export default function AddressFormModal({
  isOpen,
  mode = "add",
  initialAddress = null,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    tag: "Home",
    fullName: "",
    phone: "",
    street: "",
    landmark: "",
    province: SRI_LANKA_PROVINCES[0],
    city: DISTRICT_CITIES[0],
    notes: "",
    isDefault: true,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialAddress) {
      setFormData({
        tag: initialAddress.tag || "Home",
        fullName: initialAddress.fullName || "",
        phone: initialAddress.phone || "",
        street: initialAddress.street || "",
        landmark: initialAddress.landmark || "",
        province: initialAddress.province || SRI_LANKA_PROVINCES[0],
        city: initialAddress.city || DISTRICT_CITIES[0],
        notes: initialAddress.notes || "",
        isDefault: !!initialAddress.isDefault,
      });
    } else {
      setFormData({
        tag: "Home",
        fullName: "",
        phone: "",
        street: "",
        landmark: "",
        province: SRI_LANKA_PROVINCES[0],
        city: DISTRICT_CITIES[0],
        notes: "",
        isDefault: true,
      });
    }
    setError("");
  }, [isOpen, mode, initialAddress]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEdit = mode === "edit";

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.street.trim()) {
      setError("Please fill in Full Name, Mobile Phone Number, and Street Address.");
      return;
    }

    onSubmit({
      ...formData,
      id: initialAddress?.id || `addr-${Date.now()}`,
      noteBadge: formData.notes.trim() || formData.landmark.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-7 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {isEdit ? "Edit Delivery Address" : "Add New Address"}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-bold text-blue-600">
                  <CheckCircle2 size={11} />
                  Primary Address
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {isEdit
                  ? "Update your delivery location and preferences for seamless checkout across Sri Lanka."
                  : "Add your delivery location and preferences for seamless checkout across Sri Lanka."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          {/* Address Tag Pills */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
              Address Tag / Destination Type
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ADDRESS_TAGS.map((tag) => {
                const isSelected = formData.tag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, tag }))}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isSelected
                        ? "border-2 border-blue-600 bg-blue-50/40 text-blue-600"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {isSelected && <Check size={12} />}
                    <span>{tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="ex: Themiya Bandara"
                  className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">
                  Mobile Phone Number
                </label>
                {isEdit && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 size={10} />
                    OTP Verified
                  </span>
                )}
              </div>
              <div className="relative">
                <Phone
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+94 77 234 5678"
                  className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Street Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Street Address &amp; House / Building Number
            </label>
            <div className="relative">
              <Home
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={formData.street}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, street: e.target.value }))
                }
                placeholder="No. 42, Main Street"
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Landmark */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                Landmark / Building / Floor Details
              </label>
              <span className="text-[11px] text-slate-400">Optional</span>
            </div>
            <div className="relative">
              <Building2
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={formData.landmark}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, landmark: e.target.value }))
                }
                placeholder="Near Clock Tower, Front desk / Security pickup available"
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Province & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Province
              </label>
              <select
                value={formData.province}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, province: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {SRI_LANKA_PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                District / City
              </label>
              <select
                value={formData.city}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, city: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {DISTRICT_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Delivery Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Special Delivery Notes &amp; Courier Directives
            </label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="ex: Please call before arrival. Deliver between 9:00 AM - 5:30 PM on weekdays."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          {/* Default Switch */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={formData.isDefault}
              onClick={() =>
                setFormData((prev) => ({ ...prev, isDefault: !prev.isDefault }))
              }
              className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
                formData.isDefault ? "bg-blue-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  formData.isDefault ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <div>
              <p className="text-xs font-bold text-slate-900">
                Set as Primary Default Delivery Address
              </p>
              <p className="text-[11px] text-slate-500">
                Used automatically for 1-Click Fast Checkout and dynamic
                outstation shipping calculations.
              </p>
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-500">{error}</p>
          )}

          {/* Modal Buttons */}
          <div className="pt-2 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Check size={15} />
              <span>{isEdit ? "Save Changes" : "Add New Address"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
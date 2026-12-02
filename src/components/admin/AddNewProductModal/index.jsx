import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import ankerImg from "../../../assets/images/product-anker-charger.webp";

const CATEGORIES = [
  "GaN Chargers & Adapters",
  "Phone Cases & Protection",
  "Audio & Earbuds",
  "Power Banks",
  "Cables & Hubs",
];

export default function AddNewProductModal({ isOpen, onClose, onAddProduct }) {
  const [formData, setFormData] = useState({
    title: "Anker Prime 67W GaN Wall Charger",
    sku: "ANK-PR-67W-BLK",
    category: "GaN Chargers & Adapters",
    brand: "Anker Official TRCSL",
    msrp: "14500",
    discountPrice: "12900",
    stock: "45",
    imageName: "anker_prime_67w_black.webp",
    imagePreview: ankerImg,
    published: true,
    featuredTicker: true,
    kokoEligible: true,
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageReplace = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData((prev) => ({
      ...prev,
      imageName: file.name,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msrpNum = Number(String(formData.msrp).replace(/\D/g, ""));
    const discountNum = Number(
      String(formData.discountPrice || formData.msrp).replace(/\D/g, "")
    );

    if (!formData.title.trim() || !formData.sku.trim() || !msrpNum) {
      setError("Please fill in Product Title, SKU / Barcode, and MSRP Price.");
      return;
    }

    onAddProduct({
      id: `prod-${Date.now()}`,
      title: formData.title.trim(),
      sku: formData.sku.trim().toUpperCase(),
      category: formData.category,
      brand: formData.brand.trim() || "Socio Official",
      msrp: msrpNum,
      price: discountNum || msrpNum,
      stock: Number(formData.stock) || 0,
      image: formData.imagePreview,
      published: formData.published,
      featuredTicker: formData.featuredTicker,
      kokoEligible: formData.kokoEligible,
    });

    setError("");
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
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Add New Tech Product
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Create new catalog entry for Socio.lk live inventory
            </p>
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
          {/* Title & SKU */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
            <div className="sm:col-span-7">
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Product Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block text-xs font-bold text-slate-800 mb-1">
                SKU / Barcode <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, sku: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm font-mono text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Category & Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Product Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Authorized Brand
              </label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, brand: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* MSRP, Discount, Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                MSRP Price (LKR) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                value={formData.msrp}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, msrp: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Discount Price (LKR)
              </label>
              <input
                type="number"
                value={formData.discountPrice}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    discountPrice: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Stock Quantity
              </label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, stock: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Media Box */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Product Media &amp; Packaging
            </label>
            <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/40 p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={formData.imagePreview}
                  alt="Product preview"
                  className="w-12 h-12 rounded-lg bg-white border border-slate-200 p-1 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {formData.imageName}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    1.2 MB • Uploaded &amp; optimized
                  </p>
                </div>
              </div>

              <label className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                Replace
                <input
                  type="file"
                  accept=".webp,.png,.jpg,.jpeg"
                  onChange={handleImageReplace}
                  className="hidden"
                />
              </label>
            </div>
            <p className="mt-1 text-[10px] text-slate-400">
              Accepts PNG, JPG or WebP up to 5MB. Resolution minimum 1200×1200px
              recommended.
            </p>
          </div>

          {/* Toggles */}
          <div className="space-y-3 pt-1">
            {[
              {
                key: "published",
                title: "Publish to Live Storefront",
                desc: "Make item publicly indexable and purchasable immediately",
              },
              {
                key: "featuredTicker",
                title: "Feature in Flash Sale Ticker",
                desc: "Broadcast product into homepage header announcement carousel",
              },
              {
                key: "kokoEligible",
                title: "Koko & Mintpay 3x Eligible",
                desc: "Enable Sri Lankan 3-month split installment options at checkout",
              },
            ].map((opt) => (
              <label
                key={opt.key}
                className="flex items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900">{opt.title}</p>
                  <p className="text-[11px] text-slate-500">{opt.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={formData[opt.key]}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      [opt.key]: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 rounded border-slate-300 accent-blue-600 shrink-0 cursor-pointer"
                />
              </label>
            ))}
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-500">{error}</p>
          )}

          {/* Modal Buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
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
              <span>Save &amp; Publish Product</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
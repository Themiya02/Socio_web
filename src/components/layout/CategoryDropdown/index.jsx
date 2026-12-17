import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Zap,
  Headphones,
  Cable,
  BatteryCharging,
  Smartphone,
  Shield,
  ArrowRight,
} from "lucide-react";

const HEADER_CATEGORIES = [
  {
    label: "GaN Chargers",
    subtitle: "Fast Wall & Desktop Adapters",
    categoryParam: "GaN Chargers",
    icon: Zap,
  },
  {
    label: "Earbuds & Audio",
    subtitle: "ANC Earbuds & Headphones",
    categoryParam: "Earbuds",
    icon: Headphones,
  },
  {
    label: "Cables",
    subtitle: "100W / 240W Braided USB-C",
    categoryParam: "Cables",
    icon: Cable,
  },
  {
    label: "Power Banks",
    subtitle: "MagSafe & Laptop PD Packs",
    categoryParam: "Power Banks",
    icon: BatteryCharging,
  },
  {
    label: "Phone Cases",
    subtitle: "MagSafe & Drop Protection",
    categoryParam: "Phone Cases",
    icon: Smartphone,
  },
  {
    label: "Screen Protectors",
    subtitle: "9H Tempered & Privacy Glass",
    categoryParam: "Screen Protectors",
    icon: Shield,
  },
];

export default function CategoryDropdown({ mobile = false, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (mobile) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEsc = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [mobile]);

  const handleSelectCategory = (categoryParam) => {
    setIsOpen(false);
    onNavigate?.();
    if (categoryParam) {
      navigate(`/shop?category=${encodeURIComponent(categoryParam)}`);
    } else {
      navigate("/shop");
    }
    window.scrollTo(0, 0);
  };

  if (mobile) {
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="w-full py-1.5 text-sm font-medium text-slate-700 hover:text-blue-600 flex items-center justify-between cursor-pointer"
        >
          <span>Categories</span>
          <ChevronDown
            size={15}
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180 text-blue-600" : "text-slate-400"
            }`}
          />
        </button>

        {isOpen && (
          <div className="mt-1.5 pl-3 border-l-2 border-blue-100 space-y-1">
            {HEADER_CATEGORIES.map(({ label, categoryParam, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectCategory(categoryParam)}
                className="w-full py-1.5 px-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 flex items-center gap-2 text-left cursor-pointer"
              >
                <Icon size={13} className="text-blue-600 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
          isOpen ? "text-blue-600" : "hover:text-blue-600"
        }`}
      >
        <span>Categories</span>
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-72 rounded-2xl bg-white border border-slate-200/80 shadow-xl p-2 z-50">
          <div className="space-y-0.5">
            {HEADER_CATEGORIES.map(
              ({ label, subtitle, categoryParam, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSelectCategory(categoryParam)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50/70 text-left transition-colors group cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-600 flex items-center justify-center shrink-0 transition-colors">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600">
                      {label}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {subtitle}
                    </p>
                  </div>
                </button>
              )
            )}
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handleSelectCategory("")}
              className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 text-xs font-bold text-blue-600 flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>View All Products</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
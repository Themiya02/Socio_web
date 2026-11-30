import { useState } from "react";
import { ZoomIn, Zap, Gauge, Cpu, Cable, Minimize2, X } from "lucide-react";

const SPEC_ICONS = {
  output: Gauge,
  arch: Cpu,
  ports: Cable,
  form: Minimize2,
};

export default function ProductGallery({
  gallery = [],
  quickSpecs = [],
  genuineLabel = "100% Genuine Anker",
  techBadge = "Powered by GaN II Tech",
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const activeImage = gallery[selectedIndex] || gallery[0];

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Main Image Card */}
      <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-xs">
        {/* Top Row: Genuine Badge + Zoom Button */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {genuineLabel}
          </span>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label="Zoom product image"
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <ZoomIn size={15} />
          </button>
        </div>

        {/* Main Image Display */}
        <div className="h-60 sm:h-80 lg:h-[360px] flex items-center justify-center p-2 sm:p-4">
          {activeImage && (
            <img
              src={activeImage.image}
              alt={activeImage.alt}
              className="max-h-full w-auto object-contain transition-transform duration-300 hover:scale-105 cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
            />
          )}
        </div>

        {/* Bottom Tech Pill */}
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold text-blue-600">
            <Zap size={12} />
            {techBadge}
          </span>
        </div>
      </div>

      {/* 4 Thumbnails */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {gallery.map((item, idx) => {
          const isSelected = selectedIndex === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`h-16 sm:h-20 md:h-24 rounded-2xl p-2 bg-white flex items-center justify-center transition-all cursor-pointer ${
                isSelected
                  ? "border-2 border-blue-600 shadow-xs"
                  : "border border-slate-200/80 hover:border-slate-300 opacity-80 hover:opacity-100"
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="max-h-full w-auto object-contain"
              />
            </button>
          );
        })}
      </div>

      {/* 4 Quick Spec Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
        {quickSpecs.map((item) => {
          const Icon = SPEC_ICONS[item.id] || Cpu;
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200/80 bg-white p-3 flex items-center gap-2.5 shadow-2xs"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Icon size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] text-slate-400 font-medium">
                  {item.label}
                </p>
                <p className="text-[11px] sm:text-xs font-bold text-slate-800 truncate">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Image Zoom Lightbox Modal */}
      {zoomOpen && activeImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-xl w-full rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              <X size={18} />
            </button>
            <img
              src={activeImage.image}
              alt={activeImage.alt}
              className="w-full max-h-[70vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
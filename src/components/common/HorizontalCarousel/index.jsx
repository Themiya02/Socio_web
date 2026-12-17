import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HorizontalCarousel({
  children,
  itemCount = 4,
  className = "",
}) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeDot, setActiveDot] = useState(0);

  const dotsCount = Math.min(Math.max(itemCount, 1), 5);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(maxScroll - el.scrollLeft > 8);

    if (maxScroll > 0 && dotsCount > 1) {
      const ratio = el.scrollLeft / maxScroll;
      const nextDot = Math.round(ratio * (dotsCount - 1));
      setActiveDot(Math.min(dotsCount - 1, Math.max(0, nextDot)));
    } else {
      setActiveDot(0);
    }
  }, [dotsCount]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, itemCount]);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const scrollToDot = (dotIndex) => {
    const el = trackRef.current;
    if (!el || dotsCount <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const targetLeft = (dotIndex / (dotsCount - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  return (
    <div className={`relative group ${className}`}>
      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByStep("left")}
        disabled={!canScrollLeft}
        aria-label="Scroll left"
        className={`absolute -left-2 sm:-left-4 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center transition-all ${
          canScrollLeft
            ? "text-slate-700 hover:text-blue-600 hover:border-blue-400 cursor-pointer"
            : "text-slate-300 opacity-50 cursor-default"
        }`}
      >
        <ChevronLeft size={18} />
      </button>

      {/* Scrollable Card Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
      >
        {children}
      </div>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={() => scrollByStep("right")}
        disabled={!canScrollRight}
        aria-label="Scroll right"
        className={`absolute -right-2 sm:-right-4 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200/90 shadow-md flex items-center justify-center transition-all ${
          canScrollRight
            ? "text-slate-700 hover:text-blue-600 hover:border-blue-400 cursor-pointer"
            : "text-slate-300 opacity-50 cursor-default"
        }`}
      >
        <ChevronRight size={18} />
      </button>

      {/* Pagination Dots */}
      {dotsCount > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-1">
          {Array.from({ length: dotsCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToDot(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeDot === idx
                  ? "w-4 bg-blue-600"
                  : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
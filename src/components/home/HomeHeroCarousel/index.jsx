import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";
import Container from "../../common/Container";
import ankerImg from "../../../assets/images/product-anker-charger.webp";
import headphonesImg from "../../../assets/images/cat-headphones.webp";
import smartphonesImg from "../../../assets/images/cat-smartphones.webp";

const HERO_ITEMS = [
  {
    id: "anker-gan",
    categoryTag: "GaN Power Series",
    name: "Anker 735 Nano II 65W",
    price: "Rs. 12,500",
    badge: "24% OFF",
    specOne: "65W Max PD • 3 Ports",
    specTwo: "1-Year Socio Warranty",
    image: ankerImg,
    alt: "Anker 735 Nano II 65W GaN Charger",
    ctaPath: "/product/1",
  },
  {
    id: "sony-audio",
    categoryTag: "Flagship Audio",
    name: "Sony WH-1000XM5 ANC",
    price: "Rs. 95,000",
    badge: "Best Seller",
    specOne: "Industry-Leading ANC",
    specTwo: "1-to-1 Replacement Care",
    image: headphonesImg,
    alt: "Sony WH-1000XM5 Wireless Headphones",
    ctaPath: "/shop?category=Earbuds",
  },
  {
    id: "flagship-phones",
    categoryTag: "Official Smartphones",
    name: "Curated Flagship Devices",
    price: "0% Koko 3x",
    badge: "TRCSL Verified",
    specOne: "100% Factory Sealed",
    specTwo: "24h Colombo Express",
    image: smartphonesImg,
    alt: "Flagship Smartphones",
    ctaPath: "/shop",
  },
];

export default function HomeHeroCarousel() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const switchToSlide = useCallback(
    (nextIndex) => {
      if (nextIndex === activeIndex) return;
      setExitingIndex(activeIndex);
      setActiveIndex(nextIndex);
      setTimeout(() => {
        setExitingIndex(null);
      }, 280);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      const next = (activeIndex + 1) % HERO_ITEMS.length;
      switchToSlide(next);
    }, 2200);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, switchToSlide]);

  const activeItem = HERO_ITEMS[activeIndex];
  const exitingItem = exitingIndex !== null ? HERO_ITEMS[exitingIndex] : null;

  return (
    <section id="top" className="pt-4 sm:pt-6">
      <Container>
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 shadow-lg bg-white grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Panel: Dark Navy to Royal Blue Editorial Column */}
          <div className="lg:col-span-6 order-2 lg:order-1 bg-gradient-to-br from-[#070E20] via-[#0D1E48] to-[#13388F] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              {/* Authority Pill */}
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Premium Tech Authority
              </span>

              {/* Clean Organized Display Title */}
              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-[66px] leading-[0.94] tracking-wide uppercase">
                CARE THAT
                <span className="block text-sky-400">STAYS</span>
              </h1>

              <p className="mt-3.5 text-xs sm:text-sm md:text-[15px] text-slate-300 leading-relaxed max-w-md">
                Discover the world&apos;s finest smartphones and electronics,
                curated for those who demand excellence. Premium quality,
                unmatched support.
              </p>

              {/* Clean Structured Spec Chips for Active Item */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs font-medium text-white">
                  <Zap size={13} className="text-sky-400 shrink-0" />
                  {activeItem.specOne}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-xs font-medium text-white">
                  <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
                  {activeItem.specTwo}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    navigate("/shop");
                    window.scrollTo(0, 0);
                  }}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-blue-600/30 transition-colors cursor-pointer"
                >
                  <span>Shop Collection</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate(activeItem.ctaPath);
                    window.scrollTo(0, 0);
                  }}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold text-center transition-colors cursor-pointer"
                >
                  View {activeItem.name.split(" ")[0]}
                </button>
              </div>
            </div>

            {/* Bottom Controls & Trust Stat */}
            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    switchToSlide(
                      (activeIndex - 1 + HERO_ITEMS.length) % HERO_ITEMS.length
                    )
                  }
                  aria-label="Previous product"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {HERO_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => switchToSlide(idx)}
                      aria-label={`Select ${item.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeIndex === idx
                          ? "w-6 bg-sky-400"
                          : "w-2 bg-white/30 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    switchToSlide((activeIndex + 1) % HERO_ITEMS.length)
                  }
                  aria-label="Next product"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="font-extrabold text-sky-400 text-sm">
                  50K+
                </span>
                <span className="text-slate-300">
                  Trusted Clients in Sri Lanka
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Crisp White & Ice-Blue Product Showcase Stage */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#DCE9FF] p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[290px] sm:min-h-[360px] lg:min-h-full overflow-hidden">
            {/* Soft Blue Radial Studio Halo */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(59,130,246,0.16),transparent_62%)] pointer-events-none"
            />

            {/* Top Row inside White Stage */}
            <div className="relative z-20 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-100 text-[11px] font-bold text-blue-600 shadow-2xs">
                <Sparkles size={12} />
                {activeItem.categoryTag}
              </span>

              <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold shadow-2xs">
                {activeItem.badge}
              </span>
            </div>

            {/* Center Smooth Floating & Rotating Gadget */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-4 min-h-[190px] sm:min-h-[250px]">
              {exitingItem && (
                <div
                  key={`exit-${exitingItem.id}`}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none animate-hero-exit"
                >
                  <img
                    src={exitingItem.image}
                    alt=""
                    className="h-44 sm:h-56 lg:h-64 w-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.18)]"
                  />
                </div>
              )}

              <div
                key={`enter-${activeItem.id}`}
                onClick={() => {
                  navigate(activeItem.ctaPath);
                  window.scrollTo(0, 0);
                }}
                className="relative z-20 flex items-center justify-center animate-hero-enter cursor-pointer"
              >
                <div className="animate-hero-float">
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    className="h-44 sm:h-56 lg:h-64 w-auto object-contain drop-shadow-[0_22px_32px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>

              {/* Soft Studio Floor Shadow */}
              <div
                aria-hidden="true"
                className="absolute bottom-1 w-36 sm:w-48 h-4 bg-blue-950/15 blur-lg rounded-full pointer-events-none"
              />
            </div>

            {/* Bottom Floating Product Info Bar */}
            <div
              onClick={() => {
                navigate(activeItem.ctaPath);
                window.scrollTo(0, 0);
              }}
              className="relative z-20 rounded-2xl bg-white/90 hover:bg-white border border-blue-100/80 px-4 py-3 shadow-sm backdrop-blur-xs flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Featured Highlight
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  {activeItem.name}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-sm sm:text-base font-extrabold text-blue-600">
                  {activeItem.price}
                </span>
                <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
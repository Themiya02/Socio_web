import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import Container from "../../common/Container";
import LazyImage from "../../common/LazyImage";
import ankerImg from "../../../assets/images/product-anker-charger.webp";
import headphonesImg from "../../../assets/images/cat-headphones.webp";
import accessoriesImg from "../../../assets/images/cat-accessories.webp";
import phonesImg from "../../../assets/images/cat-smartphones.webp";

const PROMO_SLIDES = [
  {
    id: "slide-gan",
    badge: "Flagship Power Series",
    title: "Anker Nano II 65W GaN",
    highlight: "53% Smaller. 3x Faster.",
    description:
      "Charge your MacBook, iPhone, and earbuds simultaneously with ActiveShield 2.0 thermal protection and official UK 3-pin Type G spec.",
    ctaLabel: "Shop GaN Chargers",
    ctaTo: "/shop?category=GaN%20Chargers",
    secondaryLabel: "View Product",
    secondaryTo: "/product/1",
    statPill: "Save Rs. 4,000 • 0% Koko 3x",
    image: ankerImg,
    themeClass: "from-[#070E20] via-[#0D1B3E] to-[#132C63]",
    glowClass: "bg-blue-500/30",
    accentText: "text-sky-400",
  },
  {
    id: "slide-audio",
    badge: "Studio Audio Experience",
    title: "Sony WH-1000XM5 & AirPods",
    highlight: "Pure Silence. Pure Sound.",
    description:
      "Industry-leading active noise cancellation backed by Socio.lk's 1-to-1 instant replacement warranty across Sri Lanka.",
    ctaLabel: "Explore Audio",
    ctaTo: "/shop?category=Earbuds",
    secondaryLabel: "Why Socio?",
    secondaryTo: "/about",
    statPill: "1-Year Socio Care Warranty",
    image: headphonesImg,
    themeClass: "from-[#140B29] via-[#1E1442] to-[#2B1B5E]",
    glowClass: "bg-indigo-500/30",
    accentText: "text-violet-300",
  },
  {
    id: "slide-power",
    badge: "Power On The Move",
    title: "140W PD & MagSafe Packs",
    highlight: "Never Run Out of Charge.",
    description:
      "Airline-safe high-capacity power banks and braided 240W cables engineered for creators, students, and daily commuters.",
    ctaLabel: "Browse Power Banks",
    ctaTo: "/shop?category=Power%20Banks",
    secondaryLabel: "Check Delivery",
    secondaryTo: "/shipping",
    statPill: "Free Delivery Above Rs. 15,000",
    image: accessoriesImg,
    themeClass: "from-[#06201B] via-[#0B332C] to-[#0F493F]",
    glowClass: "bg-emerald-500/30",
    accentText: "text-emerald-300",
  },
  {
    id: "slide-apple",
    badge: "Authorized Apple & Protection",
    title: "MagSafe Cases & 9H Glass",
    highlight: "TRCSL & Genuine Sealed.",
    description:
      "Anti-yellowing crystal protection and precision alignment tempered glass delivered within 24 hours in Colombo & suburbs.",
    ctaLabel: "Shop Protection",
    ctaTo: "/shop?category=Phone%20Cases",
    secondaryLabel: "Read Guarantee",
    secondaryTo: "/terms",
    statPill: "24h Colombo Express Dispatch",
    image: phonesImg,
    themeClass: "from-[#0A192F] via-[#112A54] to-[#1D4ED8]",
    glowClass: "bg-cyan-400/30",
    accentText: "text-cyan-300",
  },
];

export default function PromoShowcaseCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = PROMO_SLIDES.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 2500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section className="mt-10 sm:mt-14">
      <Container>
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/60"
        >
          {/* Sliding Track */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {PROMO_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className={`w-full shrink-0 bg-gradient-to-br ${slide.themeClass} text-white px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Left Story & CTA */}
                  <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide text-white/90">
                      <Sparkles size={12} className={slide.accentText} />
                      <span>{slide.badge}</span>
                    </div>

                    <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.05] tracking-wide uppercase">
                      {slide.title}
                    </h2>
                    <p
                      className={`mt-1 text-base sm:text-xl font-extrabold ${slide.accentText}`}
                    >
                      {slide.highlight}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-slate-200/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                      {slide.description}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 text-[11px] font-semibold text-emerald-300">
                      <ShieldCheck size={13} />
                      <span>{slide.statPill}</span>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                      <Link
                        to={slide.ctaTo}
                        onClick={() => window.scrollTo(0, 0)}
                        className="px-6 py-3 rounded-xl bg-white hover:bg-blue-50 text-slate-900 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight size={15} />
                      </Link>

                      <Link
                        to={slide.secondaryTo}
                        onClick={() => window.scrollTo(0, 0)}
                        className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold text-center transition-colors"
                      >
                        {slide.secondaryLabel}
                      </Link>
                    </div>
                  </div>

                  {/* Right Product Showcase Visual */}
                  <div className="lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2 py-2">
                    <div
                      className={`absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full blur-3xl ${slide.glowClass}`}
                    />
                    <LazyImage
                      src={slide.image}
                      alt={slide.title}
                      className="relative z-10 h-44 sm:h-60 lg:h-72 w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Left & Right Arrow Controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 border border-white/20 text-white backdrop-blur-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-3 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 border border-white/20 text-white backdrop-blur-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>

          {/* Bottom Controls: Slide Indicators + Pause/Play */}
          <div className="absolute bottom-3.5 left-0 right-0 z-20 px-6 flex items-center justify-between sm:justify-center gap-4">
            <div className="flex items-center gap-2">
              {PROMO_SLIDES.map((slide, index) => {
                const isActive = currentIndex === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-white"
                        : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play carousel" : "Pause carousel"}
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
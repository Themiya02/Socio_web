import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchFlashOffers } from "../../../services/landingService";
import { useFetchData } from "../../../hooks/useFetchData";
import ProductCard from "../../common/ProductCard";
import CardSkeleton from "../../common/CardSkeleton";

export default function RelatedProducts({ onAddToCart }) {
  const scrollRef = useRef(null);
  const {
    data: products = [],
    isLoading,
    error,
    refetch,
  } = useFetchData(fetchFlashOffers);

  const scrollTrack = (direction) => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="mt-12 sm:mt-16">
      {/* Header Row with Slider Arrows */}
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-600">
            Frequently Bought Together
          </p>
          <h2 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-slate-900">
            You Might Also Like
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            aria-label="Scroll products left"
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-blue-500 hover:text-blue-600 text-slate-600 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("right")}
            aria-label="Scroll products right"
            className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:border-blue-500 hover:text-blue-600 text-slate-600 flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 no-scrollbar">
          {Array.from({ length: 4 }).map((_, index) => (
            <CardSkeleton key={index} variant="product" />
          ))}
        </div>
      )}

      {!isLoading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-600 font-medium">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-3 px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}

      {!isLoading && !error && products.length > 0 && (
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
        >
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
    >
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
      >
        <ChevronLeft size={16} />
      </button>

      {/* Page Number Buttons */}
      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={isActive ? "page" : undefined}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center transition-all cursor-pointer ${
              isActive
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600"
            }`}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
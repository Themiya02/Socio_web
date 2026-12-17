import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({
  title,
  viewAllHref = "",
  viewAllTo = "",
}) {
  return (
    <div className="flex items-center justify-between gap-3 mb-5">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>

      {viewAllTo ? (
        <Link
          to={viewAllTo}
          onClick={() => window.scrollTo(0, 0)}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-600 hover:underline shrink-0"
        >
          <span>View All</span>
          <ArrowRight size={15} />
        </Link>
      ) : (
        viewAllHref && (
          <a
            href={viewAllHref}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-blue-600 hover:underline shrink-0"
          >
            <span>View All</span>
            <ArrowRight size={15} />
          </a>
        )
      )}
    </div>
  );
}
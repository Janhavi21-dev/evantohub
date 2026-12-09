import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PaginationBar({
  currentPage = 1,
  totalItems = 0,
  pageSize = 5,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const rangeStart = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalItems);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-[#f1f1f7]">
      <span className="text-xs text-[#7c8094]">
        Showing {rangeStart}–{rangeEnd} of {totalItems} results
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="w-8 h-8 rounded-lg border border-[#e8e8f2] flex items-center justify-center text-[#6b7085] hover:bg-[#f6f6fa] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${
              p === currentPage
                ? "bg-[#5E3CE8] text-white shadow-[0_3px_10px_rgba(94,60,232,0.28)]"
                : "border border-[#e8e8f2] text-[#4a4d60] hover:bg-[#f6f6fa]"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="w-8 h-8 rounded-lg border border-[#e8e8f2] flex items-center justify-center text-[#6b7085] hover:bg-[#f6f6fa] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

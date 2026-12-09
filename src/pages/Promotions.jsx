import { useState, useMemo } from "react";
import { Plus, Search, Filter, Download } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import PromotionFormModal from "../components/modals/PromotionFormModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_PROMOTIONS, INITIAL_BUSINESSES } from "../data/mockData";

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState(INITIAL_PROMOTIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewItem, setViewItem] = useState(null);

  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return promotions.filter((p) => {
      const matchStatus = statusFilter === "All" || p.status === statusFilter;
      const matchQuery =
        !q ||
        p.businessName.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [promotions, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSave = (payload) => {
    const nextId = `PR-${201 + promotions.length}`;
    setPromotions((prev) => [{ id: nextId, ...payload }, ...prev]);
    setModalOpen(false);
  };

  const handleExport = () => {
    const header = ["Business Name", "Promotion Details", "Start Date", "End Date", "Status"];
    const rows = filtered.map((p) => [
      p.businessName,
      p.title,
      p.startDate,
      p.endDate,
      p.status,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evantohub-promotions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Promotions
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Manage featured business promotions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Add promotion
        </button>
      </div>

      {/* Promotions Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">Promotions history</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              Review and manage operational records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search promotions..."
                className="eh-input pl-10 py-2 text-xs"
              />
            </div>

            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-[#6B7085] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="appearance-none eh-btn-secondary pl-9 pr-7 py-2 text-xs cursor-pointer"
                aria-label="Filter promotions by status"
              >
                <option value="All">Filters</option>
                <option value="Active">Active</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="eh-btn-secondary py-2 text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Business Name</th>
                <th>Promotion Details</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Promotion Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-sm text-[#8C90A4]">
                    No promotions found.
                  </td>
                </tr>
              ) : (
                paginated.map((p) => (
                  <tr key={p.id}>
                    <td className="font-semibold text-[#11121A]">{p.businessName}</td>
                    <td>{p.title}</td>
                    <td>{p.startDate}</td>
                    <td>{p.endDate}</td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setViewItem(p)}
                        className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationBar
          currentPage={page}
          totalItems={filtered.length}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      </div>

      <PromotionFormModal
        open={modalOpen}
        businessOptions={Array.from(
          new Set([
            ...INITIAL_BUSINESSES.map((b) => b.name),
            "Plum & Pearl",
          ])
        )}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />

      <DetailModal
        open={Boolean(viewItem)}
        title={viewItem?.businessName || "Promotion Details"}
        subtitle={viewItem?.title || ""}
        onClose={() => setViewItem(null)}
        fields={
          viewItem
            ? [
                { label: "Start Date", value: viewItem.startDate },
                { label: "End Date", value: viewItem.endDate },
                { label: "Status", value: <StatusBadge status={viewItem.status} /> },
                {
                  label: "Description",
                  value: viewItem.description || "—",
                  full: true,
                },
              ]
            : []
        }
      />
    </div>
  );
}

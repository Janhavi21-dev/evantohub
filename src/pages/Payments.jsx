import { useState, useMemo } from "react";
import { Plus, Search, Filter, Download } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import PaymentFormModal from "../components/modals/PaymentFormModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_PAYMENTS } from "../data/mockData";

function formatINR(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewPayment, setViewPayment] = useState(null);

  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter((p) => {
      const matchStatus = statusFilter === "All" || p.status === statusFilter;
      const matchQuery =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.relatedEntity.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q) ||
        p.method.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [payments, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSave = (payload) => {
    const nextId = `PAY-${84022 + payments.length}`;
    setPayments((prev) => [{ id: nextId, ...payload }, ...prev]);
    setModalOpen(false);
  };

  const handleExport = () => {
    const header = [
      "Payment ID",
      "Related Business / Event",
      "Client Name",
      "Amount",
      "Payment Date",
      "Payment Method",
      "Payment Status",
    ];
    const rows = filtered.map((p) => [
      p.id,
      p.relatedEntity,
      p.clientName,
      formatINR(p.amount),
      p.paymentDate,
      p.method,
      p.status,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evantohub-payments.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Payments
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Record and track event and business payments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Create payment record
        </button>
      </div>

      {/* Payments Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">Payments history</h2>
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
                placeholder="Search payments..."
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
                aria-label="Filter payments by status"
              >
                <option value="All">Filters</option>
                <option value="Paid">Paid</option>
                <option value="Partially Paid">Partially Paid</option>
                <option value="Pending">Pending</option>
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
                <th>Payment ID</th>
                <th>Related Business / Event</th>
                <th>Client Name</th>
                <th>Amount</th>
                <th>Payment Date</th>
                <th>Payment Method</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-sm text-[#8C90A4]">
                    No payment records found.
                  </td>
                </tr>
              ) : (
                paginated.map((p) => (
                  <tr key={p.id}>
                    <td className="font-medium text-[#5B5E73]">{p.id}</td>
                    <td className="font-semibold text-[#11121A]">{p.relatedEntity}</td>
                    <td>{p.clientName}</td>
                    <td className="font-semibold text-[#11121A]">{formatINR(p.amount)}</td>
                    <td>{p.paymentDate}</td>
                    <td>{p.method}</td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setViewPayment(p)}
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

      <PaymentFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />

      <DetailModal
        open={Boolean(viewPayment)}
        title={viewPayment?.relatedEntity || "Payment Details"}
        subtitle={viewPayment ? `${viewPayment.id} · ${viewPayment.clientName}` : ""}
        onClose={() => setViewPayment(null)}
        fields={
          viewPayment
            ? [
                { label: "Amount", value: formatINR(viewPayment.amount) },
                { label: "Payment Date", value: viewPayment.paymentDate },
                { label: "Payment Method", value: viewPayment.method },
                { label: "Status", value: <StatusBadge status={viewPayment.status} /> },
                { label: "Notes", value: viewPayment.notes || "—", full: true },
              ]
            : []
        }
      />
    </div>
  );
}

import { useState, useMemo } from "react";
import { Plus, Search, Filter, Download } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import AttendanceModal from "../components/modals/AttendanceModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_ATTENDANCE, INITIAL_STAFF } from "../data/mockData";
export default function AttendancePage() {
  const [records, setRecords] = useState(INITIAL_ATTENDANCE);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewRecord, setViewRecord] = useState(null);
  const pageSize = 5;
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      const matchStatus = statusFilter === "All" || r.status === statusFilter;
      const matchQuery =
        !q ||
        r.staffName.toLowerCase().includes(q) ||
        r.employeeId.toLowerCase().includes(q) ||
        r.eventName.toLowerCase().includes(q) ||
        r.checkInLocation.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [records, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSaveCorrection = (payload) => {
    const nextId = `ATT-${101 + records.length}`;
    setRecords((prev) => [{ id: nextId, ...payload }, ...prev]);
    setModalOpen(false);
  };

  const handleExportCsv = () => {
    const header = [
      "Staff Name",
      "Employee ID",
      "Event Name",
      "Event Date",
      "Check-in",
      "Check-in Location",
      "Check-out",
      "Check-out Location",
      "Status",
    ];
    const rows = filtered.map((r) => [
      r.staffName,
      r.employeeId,
      r.eventName,
      r.eventDate,
      r.checkIn,
      r.checkInLocation,
      r.checkOut,
      r.checkOutLocation,
      r.status,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evantohub-attendance.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Attendance
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Review check-ins, check-outs and correction history.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Correct attendance
        </button>
      </div>

      {/* Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">Attendance history</h2>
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
                placeholder="Search attendance..."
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
                aria-label="Filter attendance by status"
              >
                <option value="All">Filters</option>
                <option value="Working">Working</option>
                <option value="Not Checked In">Not Checked In</option>
                <option value="Available">Available</option>
                <option value="Checked Out">Checked Out</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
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
                <th>Staff Name</th>
                <th>Employee ID</th>
                <th>Event Name</th>
                <th>Event Date</th>
                <th>Check-in</th>
                <th>Check-in Location</th>
                <th>Check-out</th>
                <th>Check-out Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-10 text-sm text-[#8C90A4]">
                    No attendance records found.
                  </td>
                </tr>
              ) : (
                paginated.map((r) => (
                  <tr key={r.id}>
                    <td className="font-semibold text-[#11121A]">{r.staffName}</td>
                    <td className="font-medium text-[#5B5E73]">{r.employeeId}</td>
                    <td>{r.eventName}</td>
                    <td>{r.eventDate}</td>
                    <td>{r.checkIn}</td>
                    <td>{r.checkInLocation}</td>
                    <td>{r.checkOut}</td>
                    <td>{r.checkOutLocation}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setViewRecord(r)}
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

      <AttendanceModal
        open={modalOpen}
        staffOptions={INITIAL_STAFF}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveCorrection}
      />

      <DetailModal
        open={Boolean(viewRecord)}
        title={viewRecord?.staffName || "Attendance Record"}
        subtitle={
          viewRecord ? `${viewRecord.employeeId} · ${viewRecord.eventName}` : ""
        }
        onClose={() => setViewRecord(null)}
        fields={
          viewRecord
            ? [
                { label: "Event Date", value: viewRecord.eventDate },
                { label: "Status", value: <StatusBadge status={viewRecord.status} /> },
                { label: "Check-in Time", value: viewRecord.checkIn },
                { label: "Check-in Location", value: viewRecord.checkInLocation },
                { label: "Check-out Time", value: viewRecord.checkOut },
                { label: "Check-out Location", value: viewRecord.checkOutLocation },
                ...(viewRecord.reason
                  ? [{ label: "Correction Reason", value: viewRecord.reason, full: true }]
                  : []),
              ]
            : []
        }
      />
    </div>
  );
}

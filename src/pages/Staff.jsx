import { useState, useMemo } from "react";
import { Plus, Search, ChevronDown, Download } from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import StaffFormModal from "../components/modals/StaffFormModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_STAFF, INITIAL_BUSINESSES } from "../data/mockData";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function StaffPage() {
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [search, setSearch] = useState("");
  const [businessFilter, setBusinessFilter] = useState("All");
  const [supervisorFilter, setSupervisorFilter] = useState("All");
  const [areaFilter, setAreaFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewStaff, setViewStaff] = useState(null);

  const pageSize = 5;

  const businessOptions = useMemo(() => {
    const names = new Set([
      ...INITIAL_BUSINESSES.map((b) => b.name),
      ...staffList.map((s) => s.business).filter(Boolean),
    ]);
    return Array.from(names);
  }, [staffList]);

  const supervisorOptions = useMemo(
    () => Array.from(new Set(staffList.map((s) => s.supervisor).filter(Boolean))),
    [staffList]
  );

  const areaOptions = useMemo(
    () => Array.from(new Set(staffList.map((s) => s.area).filter(Boolean))),
    [staffList]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return staffList.filter((s) => {
      if (businessFilter !== "All" && s.business !== businessFilter) return false;
      if (supervisorFilter !== "All" && s.supervisor !== supervisorFilter) return false;
      if (areaFilter !== "All" && s.area !== areaFilter) return false;
      if (statusFilter !== "All" && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.business.toLowerCase().includes(q)
      );
    });
  }, [staffList, search, businessFilter, supervisorFilter, areaFilter, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSaveStaff = (payload) => {
    const nextId =
      payload.id?.trim() || `EH-${1042 + staffList.length * 7}`;
    setStaffList((prev) => [
      {
        ...payload,
        id: nextId,
        business: payload.business || businessOptions[0] || "Unassigned",
        supervisor: payload.supervisor || "—",
        area: payload.area || "Pune",
        subArea: payload.subArea || "Main",
        group: payload.group || "Service A",
        eventAssignment: payload.eventAssignment || "Unassigned",
        status: payload.status || "Available",
      },
      ...prev,
    ]);
    setModalOpen(false);
  };

  const handleExportCsv = () => {
    const header = [
      "Staff Name",
      "Staff ID",
      "Mobile Number",
      "Business",
      "Supervisor",
      "Area",
      "Group",
      "Event Assignment",
      "Status",
    ];
    const rows = filtered.map((s) => [
      s.name,
      s.id,
      s.mobile,
      s.business,
      s.supervisor,
      `${s.area} / ${s.subArea}`,
      s.group,
      s.eventAssignment,
      s.status,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evantohub-staff.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">Staff</h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Manage your workforce, assignments and performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Add staff
        </button>
      </div>

      {/* Full-Width Filter Toolbar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by staff name, ID or business..."
            className="eh-input pl-10 py-2.5 bg-white shadow-card border-[#ECECF4]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex items-center gap-2.5">
          {[
            {
              label: "Business",
              value: businessFilter,
              onChange: setBusinessFilter,
              options: businessOptions,
            },
            {
              label: "Supervisor",
              value: supervisorFilter,
              onChange: setSupervisorFilter,
              options: supervisorOptions,
            },
            {
              label: "Area",
              value: areaFilter,
              onChange: setAreaFilter,
              options: areaOptions,
            },
            {
              label: "All",
              value: statusFilter,
              onChange: setStatusFilter,
              options: ["Working", "Available", "Not Checked In", "Checked Out"],
            },
          ].map((ctrl) => (
            <div key={ctrl.label} className="relative">
              <select
                value={ctrl.value}
                onChange={(e) => {
                  ctrl.onChange(e.target.value);
                  setPage(1);
                }}
                className="appearance-none w-full lg:w-auto min-w-[118px] bg-white border border-[#ECECF4] shadow-card rounded-xl pl-3.5 pr-8 py-2.5 text-xs font-medium text-[#36374A] cursor-pointer focus:outline-none focus:border-[#5E3CE8]"
              >
                <option value="All">{ctrl.label}</option>
                {ctrl.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* Staff Directory Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">Staff directory</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              {filtered.length} staff members across {businessOptions.length} businesses
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="eh-btn-secondary py-2 text-xs self-start sm:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Staff</th>
                <th>Staff ID</th>
                <th>Mobile Number</th>
                <th>Business</th>
                <th>Supervisor</th>
                <th>Area / Sub-Area</th>
                <th>Group</th>
                <th>Event Assignment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-10 text-sm text-[#8C90A4]">
                    No staff records match your filters.
                  </td>
                </tr>
              ) : (
                paginated.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {s.photoPreview ? (
                          <img
                            src={s.photoPreview}
                            alt={s.name}
                            className="w-9 h-9 rounded-full object-cover border border-[#ECECF4]"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                            {getInitials(s.name)}
                          </div>
                        )}
                        <span className="font-semibold text-[#11121A]">{s.name}</span>
                      </div>
                    </td>
                    <td className="font-medium text-[#5B5E73]">{s.id}</td>
                    <td>{s.mobile}</td>
                    <td>{s.business}</td>
                    <td>{s.supervisor}</td>
                    <td>
                      <div className="leading-tight">
                        <p className="font-medium text-[#11121A]">{s.area}</p>
                        <p className="text-[11px] text-[#8C90A4] mt-0.5">{s.subArea}</p>
                      </div>
                    </td>
                    <td>{s.group}</td>
                    <td>{s.eventAssignment}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setViewStaff(s)}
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

      {/* Add Staff Modal */}
      <StaffFormModal
        open={modalOpen}
        businessOptions={businessOptions}
        supervisorOptions={supervisorOptions}
        areaOptions={areaOptions}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveStaff}
      />

      {/* View Staff Details */}
      <DetailModal
        open={Boolean(viewStaff)}
        title={viewStaff?.name || "Staff Details"}
        subtitle={viewStaff ? `${viewStaff.id} · ${viewStaff.business}` : ""}
        onClose={() => setViewStaff(null)}
        fields={
          viewStaff
            ? [
                { label: "Mobile Number", value: viewStaff.mobile },
                { label: "Email", value: viewStaff.email || "—" },
                { label: "Supervisor", value: viewStaff.supervisor },
                { label: "Group", value: viewStaff.group },
                {
                  label: "Area / Sub-Area",
                  value: `${viewStaff.area} · ${viewStaff.subArea}`,
                },
                { label: "Event Assignment", value: viewStaff.eventAssignment },
                ...(viewStaff.monthlySalary
                  ? [{ label: "Monthly Salary", value: `₹${viewStaff.monthlySalary}` }]
                  : []),
                { label: "Status", value: <StatusBadge status={viewStaff.status} /> },
              ]
            : []
        }
      />
    </div>
  );
}

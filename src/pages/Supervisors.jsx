import { useState, useMemo } from "react";
import { Plus, Search, Filter, Eye, Pencil, MoreHorizontal } from "lucide-react";
import { AccentStatCard } from "../components/common/StatCard";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import SupervisorFormModal from "../components/modals/SupervisorFormModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_SUPERVISORS, INITIAL_BUSINESSES } from "../data/mockData";

export default function SupervisorsPage() {
  const [supervisors, setSupervisors] = useState(INITIAL_SUPERVISORS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupervisor, setEditingSupervisor] = useState(null);
  const [viewSupervisor, setViewSupervisor] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return supervisors.filter((s) => {
      const matchStatus = statusFilter === "All" || s.status === statusFilter;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.mobile.toLowerCase().includes(q) ||
        s.business.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q) ||
        s.subArea.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [supervisors, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const activeCount = supervisors.filter((s) => s.status === "Active").length;
  const totalAssignedStaff = supervisors.reduce(
    (sum, s) => sum + Number(s.totalStaff || 0),
    0
  );

  const handleSaveSupervisor = (payload) => {
    if (payload.id) {
      setSupervisors((prev) =>
        prev.map((s) => (s.id === payload.id ? { ...s, ...payload } : s))
      );
    } else {
      const nextId = `SP-${301 + supervisors.length}`;
      setSupervisors((prev) => [{ id: nextId, ...payload }, ...prev]);
    }
    setModalOpen(false);
    setEditingSupervisor(null);
  };

  const toggleStatus = (id) => {
    setSupervisors((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "Active" ? "Inactive" : "Active" }
          : s
      )
    );
    setOpenMenuId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Supervisors
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Manage supervisors, teams and assigned areas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingSupervisor(null);
            setModalOpen(true);
          }}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Add supervisor
        </button>
      </div>

      {/* 3 KPI Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <AccentStatCard label="Total supervisors" value={supervisors.length} tone="purple" />
        <AccentStatCard label="Active today" value={activeCount} tone="green" />
        <AccentStatCard label="Assigned staff" value={totalAssignedStaff} tone="amber" />
      </div>

      {/* Supervisors Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">All supervisors</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              {filtered.length} records shown
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search supervisors..."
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
                aria-label="Filter supervisors by status"
              >
                <option value="All">Filters</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Supervisor Name</th>
                <th>Mobile Number</th>
                <th>Associated Business</th>
                <th>Assigned Area</th>
                <th>Assigned Sub-Area</th>
                <th>Total Staff</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-sm text-[#8C90A4]">
                    No supervisors found.
                  </td>
                </tr>
              ) : (
                paginated.map((s) => (
                  <tr key={s.id}>
                    <td className="font-semibold text-[#11121A]">{s.name}</td>
                    <td>{s.mobile}</td>
                    <td>{s.business}</td>
                    <td>{s.area}</td>
                    <td>{s.subArea}</td>
                    <td className="font-semibold text-[#11121A]">{s.totalStaff}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>
                      <div className="relative flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewSupervisor(s)}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="View supervisor"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSupervisor(s);
                            setModalOpen(true);
                          }}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="Edit supervisor"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(openMenuId === s.id ? null : s.id)
                          }
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="More actions"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>

                        {openMenuId === s.id && (
                          <div className="absolute right-0 top-9 w-40 bg-white rounded-xl border border-[#ECECF4] shadow-lg py-1 z-20 animate-fade-in">
                            <button
                              type="button"
                              onClick={() => toggleStatus(s.id)}
                              className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#36374A] hover:bg-[#F6F5FC]"
                            >
                              Mark as {s.status === "Active" ? "Inactive" : "Active"}
                            </button>
                          </div>
                        )}
                      </div>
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

      {/* Add / Edit Supervisor Modal */}
      <SupervisorFormModal
        open={modalOpen}
        initialData={editingSupervisor}
        businessOptions={INITIAL_BUSINESSES.map((b) => b.name)}
        onClose={() => {
          setModalOpen(false);
          setEditingSupervisor(null);
        }}
        onSave={handleSaveSupervisor}
      />

      {/* View Supervisor Details Modal */}
      <DetailModal
        open={Boolean(viewSupervisor)}
        title={viewSupervisor?.name || "Supervisor Details"}
        subtitle={viewSupervisor ? `${viewSupervisor.id} · ${viewSupervisor.business}` : ""}
        onClose={() => setViewSupervisor(null)}
        fields={
          viewSupervisor
            ? [
                { label: "Mobile Number", value: viewSupervisor.mobile },
                { label: "Email", value: viewSupervisor.email || "—" },
                { label: "Assigned Area", value: viewSupervisor.area },
                { label: "Assigned Sub-Area", value: viewSupervisor.subArea },
                { label: "Total Staff", value: viewSupervisor.totalStaff },
                { label: "Status", value: <StatusBadge status={viewSupervisor.status} /> },
              ]
            : []
        }
      />
    </div>
  );
}

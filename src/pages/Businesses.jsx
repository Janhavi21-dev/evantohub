import { useState, useMemo } from "react";
import { Plus, Search, Filter, Eye, Pencil, MoreHorizontal, Star } from "lucide-react";
import { AccentStatCard } from "../components/common/StatCard";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import BusinessFormModal from "../components/modals/BusinessFormModal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_BUSINESSES } from "../data/mockData";
export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState(INITIAL_BUSINESSES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState(null);
  const [viewBusiness, setViewBusiness] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return businesses.filter((b) => {
      const matchStatus = statusFilter === "All" || b.status === statusFilter;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.owner.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [businesses, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const activePartners = businesses.filter((b) => b.status === "Active").length;
  const avgRating = businesses.length
    ? (
        businesses.reduce((acc, b) => acc + Number(b.rating || 0), 0) /
        businesses.length
      ).toFixed(1)
    : "0.0";

  const handleSaveBusiness = (payload) => {
    if (payload.id) {
      setBusinesses((prev) =>
        prev.map((b) => (b.id === payload.id ? { ...b, ...payload } : b))
      );
    } else {
      const nextId = `BS-${101 + businesses.length}`;
      setBusinesses((prev) => [
        {
          id: nextId,
          events: 0,
          rating: 4.8,
          status: "Active",
          ...payload,
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
    setEditingBusiness(null);
  };

  const toggleStatus = (id) => {
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: b.status === "Active" ? "Inactive" : "Active" }
          : b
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
            Businesses
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Review partner businesses, owners and activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingBusiness(null);
            setModalOpen(true);
          }}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Add business
        </button>
      </div>

      {/* 3 KPI Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <AccentStatCard label="Partner businesses" value={businesses.length} tone="purple" />
        <AccentStatCard label="Active partners" value={activePartners} tone="green" />
        <AccentStatCard label="Avg. rating" value={avgRating} tone="amber" />
      </div>

      {/* Businesses Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">All businesses</h2>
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
                placeholder="Search businesses..."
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
                aria-label="Filter businesses by status"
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
                <th>Business Name</th>
                <th>Owner Name</th>
                <th>Mobile Number</th>
                <th>Address</th>
                <th>Location</th>
                <th>Events</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-sm text-[#8C90A4]">
                    No businesses found.
                  </td>
                </tr>
              ) : (
                paginated.map((b) => (
                  <tr key={b.id}>
                    <td className="font-semibold text-[#11121A]">{b.name}</td>
                    <td>{b.owner}</td>
                    <td>{b.mobile}</td>
                    <td>{b.address}</td>
                    <td>{b.location}</td>
                    <td className="font-semibold text-[#11121A]">{b.events}</td>
                    <td>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#2E2F3E]">
                        <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" />
                        {b.rating}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                    <td>
                      <div className="relative flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewBusiness(b)}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="View business"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBusiness(b);
                            setModalOpen(true);
                          }}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="Edit business"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(openMenuId === b.id ? null : b.id)
                          }
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="More actions"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>

                        {openMenuId === b.id && (
                          <div className="absolute right-0 top-9 w-40 bg-white rounded-xl border border-[#ECECF4] shadow-lg py-1 z-20 animate-fade-in">
                            <button
                              type="button"
                              onClick={() => toggleStatus(b.id)}
                              className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#36374A] hover:bg-[#F6F5FC]"
                            >
                              Mark as {b.status === "Active" ? "Inactive" : "Active"}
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

      {/* Add / Edit Business Modal */}
      <BusinessFormModal
        open={modalOpen}
        initialData={editingBusiness}
        onClose={() => {
          setModalOpen(false);
          setEditingBusiness(null);
        }}
        onSave={handleSaveBusiness}
      />

      {/* View Business Details Modal */}
      <DetailModal
        open={Boolean(viewBusiness)}
        title={viewBusiness?.name || "Business Details"}
        subtitle={viewBusiness ? `Owner · ${viewBusiness.owner}` : ""}
        onClose={() => setViewBusiness(null)}
        fields={
          viewBusiness
            ? [
                { label: "Mobile Number", value: viewBusiness.mobile },
                { label: "Email", value: viewBusiness.email || "—" },
                { label: "Address", value: viewBusiness.address, full: true },
                { label: "Location", value: viewBusiness.location },
                { label: "Pincode", value: viewBusiness.pincode || "—" },
                { label: "Group", value: viewBusiness.group || "—" },
                { label: "Events Completed", value: viewBusiness.events },
                { label: "Rating", value: `★ ${viewBusiness.rating}` },
                { label: "Status", value: <StatusBadge status={viewBusiness.status} /> },
              ]
            : []
        }
      />
    </div>
  );
}

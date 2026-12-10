import { useState, useMemo } from "react";
import { Search, Filter, Eye, Pencil, MoreHorizontal, X } from "lucide-react";
import { AccentStatCard } from "../components/common/StatCard";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import ModalPortal from "../components/common/ModalPortal";
import PaginationBar from "../components/PaginationBar";
import { INITIAL_USERS } from "../data/mockData";

export default function UsersPage() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      const matchSearch =
        !q ||
        u.id.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q) ||
        u.mobile.toLowerCase().includes(q) ||
        u.accountType.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [users, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const activeCount = users.filter((u) => u.status === "Active").length;
  const inactiveCount = users.length - activeCount;

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
          : u
      )
    );
    setOpenMenuId(null);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editUser) return;
    setUsers((prev) => prev.map((u) => (u.id === editUser.id ? editUser : u)));
    setEditUser(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">Users</h1>
        <p className="text-sm text-[#7c8094] mt-0.5">
          Manage platform users and account access.
        </p>
      </div>

      {/* 3 KPI Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <AccentStatCard label="Total users" value={users.length} tone="purple" />
        <AccentStatCard label="Active users" value={activeCount} tone="green" />
        <AccentStatCard label="Inactive users" value={inactiveCount} tone="amber" />
      </div>

      {/* Users Table Card */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">All users</h2>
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
                placeholder="Search users..."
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
                aria-label="Filter users by status"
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
                <th>User ID</th>
                <th>Name</th>
                <th>Mobile Number</th>
                <th>Registration Date</th>
                <th>Account Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-sm text-[#8C90A4]">
                    No users found.
                  </td>
                </tr>
              ) : (
                paginated.map((u) => (
                  <tr key={u.id}>
                    <td className="font-medium text-[#5B5E73]">{u.id}</td>
                    <td className="font-semibold text-[#11121A]">{u.name}</td>
                    <td>{u.mobile}</td>
                    <td>{u.registrationDate}</td>
                    <td>{u.accountType}</td>
                    <td>
                      <StatusBadge status={u.status} />
                    </td>
                    <td>
                      <div className="relative flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewUser(u)}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="View user"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditUser({ ...u })}
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="Edit user"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(openMenuId === u.id ? null : u.id)
                          }
                          className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                          title="More actions"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>

                        {openMenuId === u.id && (
                          <div className="absolute right-0 top-9 w-40 bg-white rounded-xl border border-[#ECECF4] shadow-lg py-1 z-20 animate-fade-in">
                            <button
                              type="button"
                              onClick={() => toggleStatus(u.id)}
                              className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#36374A] hover:bg-[#F6F5FC]"
                            >
                              Mark as {u.status === "Active" ? "Inactive" : "Active"}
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

      {/* View User Modal */}
      <DetailModal
        open={Boolean(viewUser)}
        title={viewUser?.name || "User Details"}
        subtitle={viewUser ? `${viewUser.id} · ${viewUser.accountType}` : ""}
        onClose={() => setViewUser(null)}
        fields={
          viewUser
            ? [
                { label: "Mobile Number", value: viewUser.mobile },
                { label: "Email", value: viewUser.email },
                { label: "Registration Date", value: viewUser.registrationDate },
                { label: "Status", value: <StatusBadge status={viewUser.status} /> },
              ]
            : []
        }
      />

      {/* Quick Edit User Modal */}
      <ModalPortal open={Boolean(editUser)} onClose={() => setEditUser(null)}>
        {editUser && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
            onClick={() => setEditUser(null)}
          >
            <form
              onSubmit={handleSaveEdit}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[82vh] bg-white rounded-[22px] border border-[#ECECF4] shadow-2xl flex flex-col overflow-hidden animate-fade-in"
            >
            <div className="shrink-0 px-5 py-4 border-b border-[#F1F1F7] flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#11121A]">Edit User</h3>
                <p className="text-xs text-[#7c8094] mt-0.5">{editUser.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditUser(null)}
                className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#6B7085]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#36374A] mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={editUser.name}
                  onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                  className="eh-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#36374A] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="text"
                  value={editUser.mobile}
                  onChange={(e) => setEditUser({ ...editUser, mobile: e.target.value })}
                  className="eh-input"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#36374A] mb-1.5">
                  Account Type
                </label>
                <select
                  value={editUser.accountType}
                  onChange={(e) =>
                    setEditUser({ ...editUser, accountType: e.target.value })
                  }
                  className="eh-input"
                >
                  <option value="Business Owner">Business Owner</option>
                  <option value="Event Owner">Event Owner</option>
                  <option value="Supervisor">Supervisor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#36374A] mb-1.5">
                  Status
                </label>
                <select
                  value={editUser.status}
                  onChange={(e) => setEditUser({ ...editUser, status: e.target.value })}
                  className="eh-input"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#F1F1F7] flex items-center justify-between bg-[#FCFCFE]">
              <span className="text-xs text-[#8C90A4]">
                Your changes are only applied after saving.
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditUser(null)}
                  className="eh-btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="eh-btn-primary">
                  Save changes
                </button>
              </div>
            </div>
            </form>
          </div>
        )}
      </ModalPortal>
    </div>
  );
}

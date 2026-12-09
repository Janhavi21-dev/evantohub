import { useState, useMemo } from "react";
import { Plus, Search, Users, Eye, Pencil, Trash2, ChevronRight } from "lucide-react";
import DetailModal from "../components/common/DetailModal";
import GroupFormModal from "../components/modals/GroupFormModal";
import { INITIAL_GROUPS, INITIAL_STAFF } from "../data/mockData";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function GroupsPage() {
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [viewGroup, setViewGroup] = useState(null);

  const staffById = useMemo(() => {
    const map = new Map();
    INITIAL_STAFF.forEach((s) => map.set(s.id, s));
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groups;
    return groups.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
    );
  }, [groups, search]);

  const handleSaveGroup = (payload) => {
    if (payload.id) {
      setGroups((prev) =>
        prev.map((g) => (g.id === payload.id ? { ...g, ...payload } : g))
      );
    } else {
      const nextId = `GRP-${101 + groups.length}`;
      setGroups((prev) => [{ id: nextId, ...payload }, ...prev]);
    }
    setModalOpen(false);
    setEditingGroup(null);
  };

  const handleDelete = (id) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Groups
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Organize employees into reusable workforce groups.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingGroup(null);
            setModalOpen(true);
          }}
          className="eh-btn-primary self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.4} />
          Create group
        </button>
      </div>

      {/* Sub-header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#11121A]">All groups</h2>
          <p className="text-xs text-[#7c8094] mt-0.5">
            {filtered.length} workforce groups
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search groups..."
            className="eh-input pl-10 py-2 text-xs bg-white shadow-card"
          />
        </div>
      </div>

      {/* 3-Column Group Card Grid */}
      {filtered.length === 0 ? (
        <div className="eh-card p-10 text-center text-sm text-[#8C90A4]">
          No workforce groups match your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((group) => {
            const members = (group.memberIds || [])
              .map((id) => staffById.get(id))
              .filter(Boolean);

            return (
              <div
                key={group.id}
                className="eh-card p-5 flex flex-col justify-between gap-5"
              >
                <div>
                  {/* Card Top Icons */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F1EEFE] text-[#5E3CE8] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" strokeWidth={1.9} />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setViewGroup(group)}
                        className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                        title="View group"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingGroup(group);
                          setModalOpen(true);
                        }}
                        className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:border-[#D7CDFE] hover:bg-[#F7F5FF] transition-colors"
                        title="Edit group"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(group.id)}
                        className="w-8 h-8 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#DC2626] hover:border-[#FECACA] hover:bg-[#FEF2F2] transition-colors"
                        title="Delete group"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Group Info */}
                  <div className="mt-4">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#5E3CE8]">
                      {group.id}
                    </p>
                    <h3 className="text-lg font-bold text-[#11121A] mt-0.5">
                      {group.name}
                    </h3>
                    <p className="text-xs text-[#7c8094] mt-1 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  {/* Member Avatars & Count */}
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {(members.length > 0 ? members.slice(0, 3) : [{ id: "empty", name: "E H" }]).map(
                        (m) => (
                          <span
                            key={m.id}
                            title={m.name}
                            className="w-8 h-8 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold border-2 border-white flex items-center justify-center shadow-sm"
                          >
                            {getInitials(m.name)}
                          </span>
                        )
                      )}
                    </div>
                    <p className="text-xs text-[#7c8094]">
                      <span className="text-base font-bold text-[#11121A] mr-1">
                        {group.memberIds?.length || 0}
                      </span>
                      members
                    </p>
                  </div>
                </div>

                {/* Bottom Action */}
                <button
                  type="button"
                  onClick={() => setViewGroup(group)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#F6F4FF] hover:bg-[#ECE7FE] text-[#5E3CE8] text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors"
                >
                  View group
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Group Modal */}
      <GroupFormModal
        open={modalOpen}
        initialData={editingGroup}
        staffOptions={INITIAL_STAFF}
        onClose={() => {
          setModalOpen(false);
          setEditingGroup(null);
        }}
        onSave={handleSaveGroup}
      />

      {/* View Group Details */}
      <DetailModal
        open={Boolean(viewGroup)}
        title={viewGroup?.name || "Group Details"}
        subtitle={viewGroup ? `${viewGroup.id} · ${viewGroup.memberIds?.length || 0} members` : ""}
        onClose={() => setViewGroup(null)}
        fields={
          viewGroup
            ? [
                {
                  label: "Description",
                  value: viewGroup.description,
                  full: true,
                },
                {
                  label: "Assigned Members",
                  value:
                    (viewGroup.memberIds || [])
                      .map((id) => staffById.get(id)?.name || id)
                      .join(", ") || "No members assigned",
                  full: true,
                },
              ]
            : []
        }
      />
    </div>
  );
}

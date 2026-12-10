import { useState, useEffect } from "react";
import { X } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const WIDE_STATUS_STYLES = {
  Working: {
    bg: "bg-[#E9F8F0]",
    dot: "bg-[#168A53]",
    text: "text-[#168A53]",
  },
  Available: {
    bg: "bg-[#E9F8F0]",
    dot: "bg-[#168A53]",
    text: "text-[#168A53]",
  },
  "Not Checked In": {
    bg: "bg-[#FEF4DF]",
    dot: "bg-[#B87D14]",
    text: "text-[#B87D14]",
  },
  "Checked Out": {
    bg: "bg-[#F1F2F7]",
    dot: "bg-[#6B7280]",
    text: "text-[#6B7280]",
  },
};

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function WideMemberStatusPill({ status }) {
  const style = WIDE_STATUS_STYLES[status] || WIDE_STATUS_STYLES["Checked Out"];
  return (
    <span
      className={`w-[140px] sm:w-[168px] py-1.5 px-3 rounded-full flex flex-col items-center justify-center gap-0.5 shrink-0 ${style.bg}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      <span className={`text-[11px] font-semibold leading-tight ${style.text}`}>
        {status}
      </span>
    </span>
  );
}

export default function GroupFormModal({
  open,
  initialData,
  staffOptions = [],
  onClose,
  onSave,
}) {
  const [name, setName] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    if (open) {
      setName(initialData?.name || "");
      setSelectedIds(initialData?.memberIds || []);
    }
  }, [open, initialData]);

  if (!open) return null;

  const toggleMember = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      ...initialData,
      name: name.trim(),
      description:
        initialData?.description ||
        "Employee group for event and workforce assignments.",
      memberIds: selectedIds,
    });
  };

  const isEdit = Boolean(initialData?.id);

  return (
    <ModalPortal open={open} onClose={onClose}>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        onClick={onClose}
      >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] max-h-[82vh] bg-white rounded-[24px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Header */}
        <div className="shrink-0 px-6 pt-5 pb-4 border-b border-[#F1F1F7] flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#5E3CE8]">
              Group Management
            </p>
            <h2 className="text-[20px] font-bold text-[#11121A] leading-tight mt-1">
              {isEdit ? "Edit group" : "Create group"}
            </h2>
            <p className="text-[11.5px] text-[#7c8094] mt-1">
              Organize employees into a reusable workforce group.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:bg-[#F6F6FA] shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4 space-y-4">
          {/* Group Name */}
          <div>
            <label className="block text-xs font-semibold text-[#11121A] mb-1.5">
              Group Name <span className="text-[#E11D48]">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter group name"
              className="eh-input py-2.5 text-xs"
            />
          </div>

          {/* Select Members */}
          <div>
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div>
                <h3 className="text-[13.5px] font-bold text-[#11121A]">
                  Select Members
                </h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Select employees to include in this group.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F3F0FF] text-[#5E3CE8] text-[11px] font-semibold shrink-0">
                {selectedIds.length} selected
              </span>
            </div>

            <div className="rounded-2xl border border-[#ECECF4] bg-white p-1.5 space-y-1 max-h-[250px] overflow-y-auto">
              {staffOptions.map((member) => {
                const checked = selectedIds.includes(member.id);
                return (
                  <label
                    key={member.id}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors ${
                      checked ? "bg-[#F8F6FF]" : "hover:bg-[#FAFAFE]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleMember(member.id)}
                        className="w-3.5 h-3.5 rounded-[4px] border-[#C9CBD8] accent-[#5E3CE8] cursor-pointer shrink-0"
                      />
                      <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                        {getInitials(member.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#11121A] truncate">
                          {member.name}
                        </p>
                        <p className="text-[10.5px] text-[#8C90A4] truncate mt-0.5">
                          {member.id} · {member.business} · {member.area}
                        </p>
                      </div>
                    </div>

                    <WideMemberStatusPill status={member.status} />
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Footer — right-aligned count + Cancel + Create Group */}
        <div className="shrink-0 px-6 py-4 border-t border-[#F1F1F7] bg-white flex items-center justify-end gap-3">
          <span className="text-xs font-medium text-[#11121A] mr-1">
            {selectedIds.length} employees selected
          </span>
          <button
            type="button"
            onClick={onClose}
            className="eh-btn-secondary py-2 px-4 text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="eh-btn-primary py-2 px-5 text-xs"
          >
            {isEdit ? "Save Changes" : "Create Group"}
          </button>
        </div>
      </form>
      </div>
    </ModalPortal>
  );
}

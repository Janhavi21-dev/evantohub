import { useState, useEffect } from "react";
import { X } from "lucide-react";
import StatusBadge from "../common/StatusBadge";
import ModalPortal from "../common/ModalPortal";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function AssignStaffModal({
  open,
  eventName,
  staffOptions = [],
  initialSelectedIds = [],
  onClose,
  onSave,
}) {
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    if (open) {
      setSelectedIds(initialSelectedIds);
    }
  }, [open, initialSelectedIds]);

  if (!open) return null;

  const toggle = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(selectedIds);
  };

  return (
    <ModalPortal open={open} onClose={onClose}>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        onClick={onClose}
      >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        <div className="px-5 py-3.5 border-b border-[#F1F1F7] flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#5E3CE8]">
              Event Staffing
            </p>
            <h2 className="text-lg font-bold text-[#11121A] mt-0.5">
              Assign staff
            </h2>
            <p className="text-[11px] text-[#7c8094] mt-0.5">
              Select staff members to assign to {eventName}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:bg-[#F6F6FA]"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#2E2F3E]">
              Available workforce
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-semibold">
              {selectedIds.length} selected
            </span>
          </div>

          <div className="rounded-2xl border border-[#ECECF4] divide-y divide-[#F2F2F8] max-h-[260px] overflow-y-auto">
            {staffOptions.map((member) => {
              const checked = selectedIds.includes(member.id);
              return (
                <label
                  key={member.id}
                  className={`flex items-center justify-between gap-3 px-4 py-3 cursor-pointer transition-colors ${
                    checked ? "bg-[#FAF8FF]" : "hover:bg-[#FAFAFE]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(member.id)}
                      className="w-4 h-4 rounded border-[#D2D2E4] accent-[#5E3CE8] cursor-pointer shrink-0"
                    />
                    <div className="w-8 h-8 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                      {getInitials(member.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#11121A] truncate">
                        {member.name}
                      </p>
                      <p className="text-[11px] text-[#8C90A4] truncate">
                        {member.id} · {member.business} · {member.area}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <StatusBadge status={member.status} />
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="shrink-0 px-5 py-3 border-t border-[#F1F1F7] bg-white flex items-center justify-between gap-2.5">
          <p className="text-xs font-medium text-[#5B5E73]">
            {selectedIds.length} staff selected
          </p>
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={onClose} className="eh-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="eh-btn-primary">
              Save assignment
            </button>
          </div>
        </div>
      </form>
      </div>
    </ModalPortal>
  );
}

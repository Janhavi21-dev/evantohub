import { useState, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const STATUS_OPTIONS = ["Active", "Scheduled", "Completed"];

const EMPTY_FORM = {
  businessName: "",
  title: "",
  description: "",
  startDate: "",
  endDate: "",
  status: "",
};

function formatDisplayDate(iso) {
  if (!iso) return "TBD";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function PromotionFormModal({
  open,
  businessOptions = [],
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (open) setForm(EMPTY_FORM);
  }, [open]);

  if (!open) return null;

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.businessName || !form.title.trim()) return;
    onSave({
      businessName: form.businessName,
      title: form.title.trim(),
      description: form.description.trim(),
      startDate: formatDisplayDate(form.startDate),
      endDate: formatDisplayDate(form.endDate),
      status: form.status || "Scheduled",
    });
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
        className="w-full max-w-[660px] max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#F1F1F7] flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#5E3CE8]">
              EvantoHub Admin
            </p>
            <h2 className="text-lg font-bold text-[#11121A] mt-0.5">Add promotion</h2>
            <p className="text-[11px] text-[#7c8094] mt-0.5">
              Complete the details below. Fields marked <span className="text-[#E11D48]">*</span> are required.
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

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Promotion details */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Promotion details
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Select Business <span className="text-[#E11D48]">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={form.businessName}
                    onChange={handleChange("businessName")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select business</option>
                    {businessOptions.map((biz) => (
                      <option key={biz} value={biz}>
                        {biz}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Promotion Title <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={handleChange("title")}
                  placeholder="Enter promotion title"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={handleChange("description")}
                  placeholder="Enter description"
                  className="eh-input resize-none"
                />
              </div>
            </div>
          </section>

          {/* Schedule & status */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Schedule &amp; status
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Start Date
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={handleChange("startDate")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  End Date
                </label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={handleChange("endDate")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Status
                </label>
                <div className="relative">
                  <select
                    value={form.status}
                    onChange={handleChange("status")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select status</option>
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 px-5 py-3 border-t border-[#F1F1F7] bg-white flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <p className="text-xs text-[#8C90A4]">
            Your changes are only applied after saving.
          </p>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button type="button" onClick={onClose} className="eh-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="eh-btn-primary">
              Save changes
            </button>
          </div>
        </div>
      </form>
      </div>
    </ModalPortal>
  );
}

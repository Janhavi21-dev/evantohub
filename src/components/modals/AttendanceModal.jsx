import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import ModalPortal from "../common/ModalPortal";
const EMPTY_FORM = {
  staffId: "",
  eventName: "",
  reason: "",
  checkIn: "",
  checkInLocation: "",
  checkOut: "",
  checkOutLocation: "",
};
function formatTime12(val) {
  if (!val) return "—";
  const [hStr, mStr] = val.split(":");
  const h = Number(hStr);
  if (Number.isNaN(h)) return val;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${mStr || "00"} ${suffix}`;
}

export default function AttendanceModal({ open, staffOptions = [], onClose, onSave }) {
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
    if (!form.staffId || !form.eventName.trim()) return;
    const staff = staffOptions.find((s) => s.id === form.staffId);
    const checkInFormatted = formatTime12(form.checkIn);
    const checkOutFormatted = formatTime12(form.checkOut);
    const computedStatus =
      checkOutFormatted !== "—"
        ? "Checked Out"
        : checkInFormatted !== "—"
        ? "Working"
        : "Not Checked In";

    onSave({
      staffName: staff?.name || "Staff Member",
      employeeId: staff?.id || form.staffId,
      eventName: form.eventName.trim(),
      eventDate: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      checkIn: checkInFormatted,
      checkInLocation: form.checkInLocation.trim() || "—",
      checkOut: checkOutFormatted,
      checkOutLocation: form.checkOutLocation.trim() || "—",
      status: computedStatus,
      reason: form.reason.trim(),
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
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Attendance record */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Attendance record
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Staff Member <span className="text-[#E11D48]">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={form.staffId}
                    onChange={handleChange("staffId")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select</option>
                    {staffOptions.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.id})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Event <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.eventName}
                  onChange={handleChange("eventName")}
                  placeholder="Enter event"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Correction Reason
                </label>
                <input
                  type="text"
                  value={form.reason}
                  onChange={handleChange("reason")}
                  placeholder="Enter"
                  className="eh-input"
                />
              </div>
            </div>
          </section>

          {/* Check-in & check-out */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Check-in &amp; check-out
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Check-in Time
                </label>
                <input
                  type="time"
                  value={form.checkIn}
                  onChange={handleChange("checkIn")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Check-in Location
                </label>
                <input
                  type="text"
                  value={form.checkInLocation}
                  onChange={handleChange("checkInLocation")}
                  placeholder="Enter check-in location"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Check-out Time
                </label>
                <input
                  type="time"
                  value={form.checkOut}
                  onChange={handleChange("checkOut")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Check-out Location
                </label>
                <input
                  type="text"
                  value={form.checkOutLocation}
                  onChange={handleChange("checkOutLocation")}
                  placeholder="Enter check-out location"
                  className="eh-input"
                />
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

import { useState, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const METHODS = ["Bank Transfer", "UPI", "Card", "Cash"];
const STATUSES = ["Paid", "Partially Paid", "Pending"];

const EMPTY_FORM = {
  relatedEntity: "",
  amount: "",
  paymentDate: "",
  method: "",
  status: "",
  notes: "",
};

function formatDisplayDate(iso) {
  if (!iso) {
    return new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function PaymentFormModal({ open, onClose, onSave }) {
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
    if (!form.relatedEntity.trim() || !form.amount) return;
    onSave({
      relatedEntity: form.relatedEntity.trim(),
      clientName: "Client Account",
      amount: Math.max(0, Number(form.amount) || 0),
      paymentDate: formatDisplayDate(form.paymentDate),
      method: form.method || "UPI",
      status: form.status || "Pending",
      notes: form.notes.trim(),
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
            <h2 className="text-lg font-bold text-[#11121A] mt-0.5">
              Create payment record
            </h2>
            <p className="text-[11px] text-[#7c8094] mt-0.5">
              Complete the details below. Fields marked{" "}
              <span className="text-[#E11D48]">*</span> are required.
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
          {/* Payment details */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Payment details
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Related Event / Business <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.relatedEntity}
                  onChange={handleChange("relatedEntity")}
                  placeholder="Enter related event / business"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Amount <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={form.amount}
                  onChange={handleChange("amount")}
                  placeholder="Enter amount"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Payment Date
                </label>
                <input
                  type="date"
                  value={form.paymentDate}
                  onChange={handleChange("paymentDate")}
                  className="eh-input"
                />
              </div>
            </div>
          </section>

          {/* Method & status */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Method &amp; status
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Payment Method
                </label>
                <div className="relative">
                  <select
                    value={form.method}
                    onChange={handleChange("method")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select payment method</option>
                    {METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Payment Status
                </label>
                <div className="relative">
                  <select
                    value={form.status}
                    onChange={handleChange("status")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select payment status</option>
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Notes
                </label>
                <input
                  type="text"
                  value={form.notes}
                  onChange={handleChange("notes")}
                  placeholder="Enter notes"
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

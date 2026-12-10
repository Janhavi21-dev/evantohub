import { useState, useEffect, useRef } from "react";
import { Plus, ChevronDown } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const DEFAULT_BUSINESSES = [
  "Saffron Hospitality",
  "Blue Plate Events",
  "Plum & Pearl",
  "The Feast Company",
];
const DEFAULT_AREAS = ["Baner", "Koregaon Park", "Viman Nagar", "Kalyani Nagar"];
const DEFAULT_SUB_AREAS = ["Balewadi", "Aundh", "North Main", "South Block", "Central Ave"];
const STATUS_OPTIONS = ["Active", "Inactive"];

const EMPTY_FORM = {
  name: "",
  mobile: "",
  email: "",
  address: "",
  business: "",
  area: "",
  subArea: "",
  totalStaff: "",
  status: "",
  photoPreview: "",
  photoName: "",
};

export default function SupervisorFormModal({
  open,
  initialData,
  businessOptions = DEFAULT_BUSINESSES,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const fileRef = useRef(null);

  const mergedBusinesses = Array.from(
    new Set([...DEFAULT_BUSINESSES, ...businessOptions])
  );

  useEffect(() => {
    if (open) {
      setForm(
        initialData
          ? {
              ...EMPTY_FORM,
              ...initialData,
              totalStaff: String(initialData.totalStaff ?? ""),
            }
          : EMPTY_FORM
      );
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setForm((prev) => ({
      ...prev,
      photoPreview: previewUrl,
      photoName: file.name,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim()) return;
    onSave({
      ...initialData,
      ...form,
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      business: form.business || mergedBusinesses[0],
      area: form.area || "Baner",
      subArea: form.subArea || "Balewadi",
      totalStaff: Math.max(0, Number(form.totalStaff) || 0),
      status: form.status || "Active",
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
        className="w-full max-w-[680px] max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Section 1: Personal information */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Personal information
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Supervisor Name <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Enter supervisor name"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Mobile Number <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={handleChange("mobile")}
                  placeholder="Enter mobile number"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="Enter email"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="Enter address"
                  className="eh-input resize-none h-[64px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Profile Photo
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-[64px] rounded-xl border border-dashed border-[#DFDFF0] bg-[#FCFCFF] hover:border-[#5E3CE8] px-3 flex items-center gap-3 text-left transition-colors"
                >
                  {form.photoPreview ? (
                    <img
                      src={form.photoPreview}
                      alt="Supervisor preview"
                      className="w-9 h-9 rounded-lg object-cover border border-[#E6E6F2] shrink-0"
                    />
                  ) : (
                    <span className="w-9 h-9 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#11121A] truncate">
                      {form.photoName || "Upload profile photo"}
                    </p>
                    <p className="text-[10px] text-[#8C90A4] truncate">
                      PNG or JPG, maximum 5 MB
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* Section 2: Team assignment */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Team assignment
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Associated Business
                </label>
                <div className="relative">
                  <select
                    value={form.business}
                    onChange={handleChange("business")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select associated business</option>
                    {mergedBusinesses.map((biz) => (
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
                  Area
                </label>
                <div className="relative">
                  <select
                    value={form.area}
                    onChange={handleChange("area")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select area</option>
                    {DEFAULT_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Sub-Area
                </label>
                <div className="relative">
                  <select
                    value={form.subArea}
                    onChange={handleChange("subArea")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select sub-area</option>
                    {DEFAULT_SUB_AREAS.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Assigned Staff
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.totalStaff}
                  onChange={handleChange("totalStaff")}
                  placeholder="Enter assigned staff"
                  className="eh-input"
                />
              </div>
            </div>
          </section>

          {/* Section 3: Account access */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Account access
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Account Status
                </label>
                <div className="relative">
                  <select
                    value={form.status}
                    onChange={handleChange("status")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select account status</option>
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

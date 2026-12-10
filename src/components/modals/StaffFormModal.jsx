import { useState, useEffect, useRef } from "react";
import { Plus, ChevronDown } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const DEFAULT_SUPERVISORS = ["Neeraj Kulkarni", "Meera Joshi", "Rohan Deshmukh"];
const DEFAULT_AREAS = ["Baner", "Koregaon Park", "Kalyani Nagar", "Viman Nagar"];
const DEFAULT_SUB_AREAS = ["Balewadi", "Aundh", "North Main", "Central Ave", "South Block"];
const DEFAULT_GROUPS = ["Service A", "Catering B", "Setup C"];
const STATUS_OPTIONS = ["Working", "Available", "Not Checked In", "Checked Out"];

const EMPTY_FORM = {
  name: "",
  mobile: "",
  email: "",
  address: "",
  id: "",
  business: "",
  supervisor: "",
  area: "",
  subArea: "",
  group: "",
  monthlySalary: "",
  status: "",
  photoPreview: "",
  photoName: "",
};

export default function StaffFormModal({
  open,
  initialData,
  businessOptions = [],
  supervisorOptions = DEFAULT_SUPERVISORS,
  areaOptions = DEFAULT_AREAS,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const fileRef = useRef(null);

  const mergedSupervisors = Array.from(
    new Set([...DEFAULT_SUPERVISORS, ...supervisorOptions])
  );
  const mergedAreas = Array.from(new Set([...DEFAULT_AREAS, ...areaOptions]));

  useEffect(() => {
    if (open) {
      setForm(
        initialData
          ? {
              ...EMPTY_FORM,
              ...initialData,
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
      status: form.status || "Available",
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
        className="w-full max-w-[640px] max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Section 01: Personal information */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[#F2F2F8]">
              <span className="w-6 h-6 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                01
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#11121A]">
                  Personal information
                </h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Contact details and staff profile photo.
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Staff Name <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Enter staff name"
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
                <input
                  type="text"
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="Enter address"
                  className="eh-input"
                />
              </div>
            </div>

            {/* Profile Photo Upload */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                Profile Photo
              </label>
              <div className="rounded-2xl border border-dashed border-[#DFDFF0] bg-[#FCFCFF] px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  {form.photoPreview ? (
                    <img
                      src={form.photoPreview}
                      alt="Profile preview"
                      className="w-11 h-11 rounded-xl object-cover border border-[#E6E6F2]"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-[#F1EEFE] text-[#5E3CE8] flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-semibold text-[#11121A]">
                      {form.photoName || "Upload profile photo"}
                    </p>
                    <p className="text-[11px] text-[#8C90A4] mt-0.5">
                      PNG or JPG, maximum 5 MB
                    </p>
                  </div>
                </div>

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
                  className="eh-btn-secondary py-2 px-4 text-xs self-start sm:self-auto"
                >
                  Browse file
                </button>
              </div>
            </div>
          </section>

          {/* Section 02: Employment details */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[#F2F2F8]">
              <span className="w-6 h-6 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                02
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#11121A]">
                  Employment details
                </h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Business association, reporting line and compensation record.
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={form.id}
                  onChange={handleChange("id")}
                  placeholder="Enter employee id"
                  className="eh-input"
                />
              </div>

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
                  Supervisor
                </label>
                <div className="relative">
                  <select
                    value={form.supervisor}
                    onChange={handleChange("supervisor")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select supervisor</option>
                    {mergedSupervisors.map((sup) => (
                      <option key={sup} value={sup}>
                        {sup}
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
                    {mergedAreas.map((area) => (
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
                  Group
                </label>
                <div className="relative">
                  <select
                    value={form.group}
                    onChange={handleChange("group")}
                    className="appearance-none eh-input pr-9 cursor-pointer"
                  >
                    <option value="">Select group</option>
                    {DEFAULT_GROUPS.map((grp) => (
                      <option key={grp} value={grp}>
                        {grp}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Monthly Salary
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.monthlySalary}
                  onChange={handleChange("monthlySalary")}
                  placeholder="Enter monthly salary"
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

import { useState, useEffect, useRef } from "react";
import { Plus, MapPin, ChevronDown, Check } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const GROUP_OPTIONS = ["Hospitality", "Catering", "Decor & Setup", "Full Service"];
const STATUS_OPTIONS = ["Active", "Inactive"];
const QUICK_MAP_LOCATIONS = [
  "Baner, Pune, Maharashtra",
  "Koregaon Park, Pune, Maharashtra",
  "Viman Nagar, Pune, Maharashtra",
  "Kothrud, Pune, Maharashtra",
];

const EMPTY_FORM = {
  name: "",
  owner: "",
  mobile: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  location: "",
  group: "",
  status: "",
  bannerPreview: "",
  bannerName: "",
};

export default function BusinessFormModal({ open, initialData, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [mapPickerOpen, setMapPickerOpen] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (open) {
      setMapPickerOpen(false);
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

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setForm((prev) => ({
      ...prev,
      bannerPreview: previewUrl,
      bannerName: file.name,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.owner.trim()) return;
    onSave({
      ...initialData,
      ...form,
      name: form.name.trim(),
      owner: form.owner.trim(),
      location:
        form.location.trim() ||
        form.city.trim() ||
        form.address.split(",")[0]?.trim() ||
        "—",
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
        className="w-full max-w-[640px] max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ECECF4] flex flex-col overflow-hidden animate-fade-in"
      >
        {/* Scrollable Modal Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Section 01: Business details */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[#F2F2F8]">
              <span className="w-6 h-6 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                01
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#11121A]">Business details</h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Primary business and owner information.
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Business Name <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Enter business name"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Owner Name <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.owner}
                  onChange={handleChange("owner")}
                  placeholder="Enter owner name"
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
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
            </div>
          </section>

          {/* Section 02: Address & location */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[#F2F2F8]">
              <span className="w-6 h-6 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                02
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#11121A]">
                  Address &amp; location
                </h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Registered address and map-based service location.
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="Enter address"
                  className="eh-input resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={handleChange("city")}
                    placeholder="Enter city"
                    className="eh-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                    State
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={handleChange("state")}
                    placeholder="Enter state"
                    className="eh-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                    Pincode
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pincode}
                    onChange={handleChange("pincode")}
                    placeholder="Enter pincode"
                    className="eh-input"
                  />
                </div>
              </div>

              {/* Business Location + Select on map */}
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Business Location
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-[#5E3CE8] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={form.location}
                    onChange={handleChange("location")}
                    placeholder="Search or select location on map"
                    className="eh-input pl-10 pr-32"
                  />
                  <button
                    type="button"
                    onClick={() => setMapPickerOpen((v) => !v)}
                    className="absolute right-2 px-3 py-1.5 rounded-lg bg-[#F1EEFE] hover:bg-[#E5DFFE] text-[#5E3CE8] text-xs font-semibold transition-colors"
                  >
                    Select on map
                  </button>
                </div>

                {mapPickerOpen && (
                  <div className="mt-2 rounded-xl border border-[#ECECF4] bg-[#FAFAFE] p-3 animate-fade-in">
                    <p className="text-[11px] font-semibold text-[#7c8094] mb-2">
                      Quick pin location (connect Maps API for interactive map)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_MAP_LOCATIONS.map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, location: loc }));
                            setMapPickerOpen(false);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E6E6F2] hover:border-[#5E3CE8] text-xs text-[#2E2F3E] transition-colors"
                        >
                          {form.location === loc && (
                            <Check className="w-3 h-3 text-[#5E3CE8]" />
                          )}
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Section 03: Profile & account */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <div className="flex items-start gap-2.5 pb-3 border-b border-[#F2F2F8]">
              <span className="w-6 h-6 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-[11px] font-bold flex items-center justify-center shrink-0">
                03
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#11121A]">
                  Profile &amp; account
                </h3>
                <p className="text-[11px] text-[#7c8094] mt-0.5">
                  Brand imagery, grouping and account access.
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-3">
              {/* Banner / Cover Photo */}
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Banner / Cover Photo
                </label>
                <div className="rounded-2xl border border-dashed border-[#DFDFF0] bg-[#FCFCFF] px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    {form.bannerPreview ? (
                      <img
                        src={form.bannerPreview}
                        alt="Banner preview"
                        className="w-12 h-10 rounded-xl object-cover border border-[#E6E6F2]"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-[#F1EEFE] text-[#5E3CE8] flex items-center justify-center shrink-0">
                        <Plus className="w-4 h-4" />
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold text-[#11121A]">
                        {form.bannerName || "Upload banner / cover photo"}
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
                    onChange={handleBannerChange}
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

              {/* Group & Account Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      {GROUP_OPTIONS.map((grp) => (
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
            </div>
          </section>
        </div>

        {/* Sticky Modal Footer */}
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

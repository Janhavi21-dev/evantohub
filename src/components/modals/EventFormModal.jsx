import { useState, useEffect } from "react";
import { MapPin, ChevronDown, Check } from "lucide-react";
import ModalPortal from "../common/ModalPortal";

const DEFAULT_OWNERS = [
  "Saffron Hospitality",
  "Blue Plate Events",
  "The Feast Company",
];
const DEFAULT_SUPERVISORS = ["Neeraj Kulkarni", "Meera Joshi", "Rohan Deshmukh"];
const DEFAULT_AREAS = ["Baner", "Koregaon Park", "Kalyani Nagar", "Viman Nagar"];
const DEFAULT_SUB_AREAS = ["Balewadi", "Aundh", "North Main", "Central Ave", "South Block"];
const DEFAULT_GROUPS = ["Service A", "Catering B", "Setup C"];
const QUICK_MAP_LOCATIONS = [
  "The Ritz Lawns, Baner, Pune",
  "Conrad Ballroom, Koregaon Park, Pune",
  "JW Grand Hall, Senapati Bapat Rd, Pune",
];

const EMPTY_FORM = {
  name: "",
  businessOwner: "",
  client: "",
  mobile: "",
  date: "",
  startTime: "",
  endTime: "",
  venue: "",
  city: "",
  state: "",
  pincode: "",
  mapLocation: "",
  required: "",
  supervisor: "",
  area: "",
  subArea: "",
  group: "",
};

function formatDisplayDate(isoDate) {
  if (!isoDate) return "TBD";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function EventFormModal({
  open,
  initialData,
  businessOptions = DEFAULT_OWNERS,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [mapPickerOpen, setMapPickerOpen] = useState(false);

  const mergedOwners = Array.from(new Set([...DEFAULT_OWNERS, ...businessOptions]));

  useEffect(() => {
    if (open) {
      setMapPickerOpen(false);
      setForm(
        initialData
          ? {
              ...EMPTY_FORM,
              ...initialData,
              required: String(initialData.required ?? ""),
            }
          : EMPTY_FORM
      );
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() && !form.client.trim()) return;
    onSave({
      ...initialData,
      ...form,
      name: form.name.trim() || `${form.client.trim()} Event`,
      client: form.client.trim() || form.businessOwner || "—",
      date: formatDisplayDate(form.date),
      venue:
        [form.venue.trim(), form.city.trim()].filter(Boolean).join(", ") ||
        form.mapLocation.trim() ||
        "TBD",
      required: Math.max(1, Number(form.required) || 10),
      status: initialData?.status || "Upcoming",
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
          {/* Event & Client Details */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Event details
            </h3>

            <div className="mt-3 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Event Name <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Enter event name"
                  className="eh-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                    Business / Event Owner
                  </label>
                  <div className="relative">
                    <select
                      value={form.businessOwner}
                      onChange={handleChange("businessOwner")}
                      className="appearance-none eh-input pr-9 cursor-pointer"
                    >
                      <option value="">Select business / event owner</option>
                      {mergedOwners.map((owner) => (
                        <option key={owner} value={owner}>
                          {owner}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#7c8094] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={form.client}
                    onChange={handleChange("client")}
                    placeholder="Enter client name"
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
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Schedule
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Event Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={handleChange("date")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Start Time
                </label>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={handleChange("startTime")}
                  className="eh-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  End Time
                </label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={handleChange("endTime")}
                  className="eh-input"
                />
              </div>
            </div>
          </section>

          {/* Location */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Location
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Event Address
                </label>
                <input
                  type="text"
                  value={form.venue}
                  onChange={handleChange("venue")}
                  placeholder="Enter event address"
                  className="eh-input"
                />
              </div>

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

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Map Location
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-[#5E3CE8] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={form.mapLocation}
                    onChange={handleChange("mapLocation")}
                    placeholder="Search or select location on map"
                    className="eh-input pl-10 pr-28"
                  />
                  <button
                    type="button"
                    onClick={() => setMapPickerOpen((v) => !v)}
                    className="absolute right-2 px-2.5 py-1.5 rounded-lg bg-[#F1EEFE] hover:bg-[#E5DFFE] text-[#5E3CE8] text-[11px] font-semibold transition-colors"
                  >
                    Select on map
                  </button>
                </div>

                {mapPickerOpen && (
                  <div className="mt-2 rounded-xl border border-[#ECECF4] bg-[#FAFAFE] p-2.5 flex flex-wrap gap-1.5 animate-fade-in">
                    {QUICK_MAP_LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, mapLocation: loc }));
                          setMapPickerOpen(false);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E6E6F2] hover:border-[#5E3CE8] text-xs text-[#2E2F3E]"
                      >
                        {form.mapLocation === loc && (
                          <Check className="w-3 h-3 text-[#5E3CE8]" />
                        )}
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Staff requirement */}
          <section className="rounded-2xl border border-[#ECECF4] p-4 bg-white">
            <h3 className="text-[13.5px] font-bold text-[#11121A] pb-2.5 border-b border-[#F2F2F8]">
              Staff requirement
            </h3>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
                  Required Staff Count
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.required}
                  onChange={handleChange("required")}
                  placeholder="Enter required staff count"
                  className="eh-input"
                />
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
                    {DEFAULT_SUPERVISORS.map((sup) => (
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

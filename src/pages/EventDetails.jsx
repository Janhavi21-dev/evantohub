import { useState, useMemo } from "react";
import {
  ChevronLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Check,
  Activity,
  Download,
  Pencil,
  UserPlus,
  Search,
  Filter,
  Plus,
  User,
} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import PaginationBar from "../components/PaginationBar";
import EventFormModal from "../components/modals/EventFormModal";
import AssignStaffModal from "../components/modals/AssignStaffModal";
import PaymentFormModal from "../components/modals/PaymentFormModal";
import { INITIAL_STAFF, INITIAL_PAYMENTS, INITIAL_BUSINESSES } from "../data/mockData";

const DETAIL_TABS = [
  { key: "overview", label: "Overview" },
  { key: "staff", label: "Assigned Staff" },
  { key: "attendance", label: "Attendance" },
  { key: "location", label: "Live Location" },
  { key: "payments", label: "Payment Records" },
];

const DOT_COLOR_MAP = {
  correct: "#1E9E63",
  outside_sub: "#E59A23",
  outside_area: "#DF4759",
  gps_unavailable: "#8A8F9D",
};

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function formatINR(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

export default function EventDetailsPage({ event, onBack, onUpdateEvent }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [currentEvent, setCurrentEvent] = useState(event);

  // Assigned staff state (pre-populated from minimal staff list)
  const [assignedIds, setAssignedIds] = useState(() =>
    INITIAL_STAFF.map((s) => s.id)
  );
  const [staffSearch, setStaffSearch] = useState("");
  const [staffStatusFilter, setStaffStatusFilter] = useState("All");
  const [staffPage, setStaffPage] = useState(1);

  // Live Location selection
  const [selectedLocStaffId, setSelectedLocStaffId] = useState(
    INITIAL_STAFF[0]?.id || null
  );

  // Payment records scoped to this event
  const [payments, setPayments] = useState(() => {
    const matched = INITIAL_PAYMENTS.filter(
      (p) => p.relatedEntity.toLowerCase() === (event?.name || "").toLowerCase()
    );
    return matched.length > 0 ? matched : [INITIAL_PAYMENTS[0]];
  });

  // Modals
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [detailModal, setDetailModal] = useState(null);

  const requiredCount = Math.max(1, Number(currentEvent.required || 48));
  const assignedCount = Number(currentEvent.assigned ?? assignedIds.length);
  const openSlots = Math.max(0, requiredCount - assignedCount);
  const coveragePercent = Math.min(
    100,
    Math.round((assignedCount / requiredCount) * 100)
  );

  const coverageChartData = [
    { name: "Assigned", value: coveragePercent, color: "#5E3CE8" },
    { name: "Open", value: Math.max(0, 100 - coveragePercent), color: "#EFEFF6" },
  ];

  // Assigned Staff records
  const assignedStaffList = useMemo(
    () => INITIAL_STAFF.filter((s) => assignedIds.includes(s.id)),
    [assignedIds]
  );

  const filteredStaff = useMemo(() => {
    const q = staffSearch.trim().toLowerCase();
    return assignedStaffList.filter((s) => {
      const matchStatus =
        staffStatusFilter === "All" || s.status === staffStatusFilter;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.supervisor.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [assignedStaffList, staffSearch, staffStatusFilter]);

  const staffPageSize = 5;
  const paginatedStaff = filteredStaff.slice(
    (staffPage - 1) * staffPageSize,
    staffPage * staffPageSize
  );

  // Attendance counts
  const checkedInCount = assignedStaffList.filter(
    (s) => s.status === "Working"
  ).length;
  const notCheckedInCount = assignedStaffList.filter(
    (s) => s.status === "Not Checked In" || s.status === "Available"
  ).length;
  const checkedOutCount = assignedStaffList.filter(
    (s) => s.status === "Checked Out"
  ).length;

  // Payment totals
  const totalEventAmount = Number(currentEvent.totalAmount || 175000);
  const amountReceived = payments.reduce((sum, p) => {
    if (p.status === "Pending") return sum;
    return sum + Number(p.amount || 0);
  }, 0);
  const balancePending = Math.max(0, totalEventAmount - amountReceived);

  // Export CSV helper
  const exportCsv = (filename, header, rows) => {
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportEvent = () => {
    exportCsv(
      `${currentEvent.id}-summary.csv`,
      ["Event ID", "Event Name", "Client", "Date", "Venue", "Assigned", "Required", "Status"],
      [
        [
          currentEvent.id,
          currentEvent.name,
          currentEvent.client,
          currentEvent.date,
          currentEvent.venue,
          assignedCount,
          requiredCount,
          currentEvent.status,
        ],
      ]
    );
  };

  const handleExportAttendance = () => {
    exportCsv(
      `${currentEvent.id}-attendance.csv`,
      ["Staff Member", "Employee ID", "Check-in Time", "Check-in Location", "Check-out Time", "Status"],
      assignedStaffList.map((s) => [
        s.name,
        s.id,
        s.checkInTime || "—",
        s.checkInTime && s.checkInTime !== "—" ? `${s.subArea}, ${s.area}` : "—",
        s.checkOutTime || "—",
        s.status,
      ])
    );
  };

  const handleEditSave = (updated) => {
    const merged = { ...currentEvent, ...updated };
    setCurrentEvent(merged);
    if (typeof onUpdateEvent === "function") {
      onUpdateEvent(merged);
    }
    setEditModalOpen(false);
  };

  const handleAssignSave = (ids) => {
    setAssignedIds(ids);
    const merged = { ...currentEvent, assigned: ids.length };
    setCurrentEvent(merged);
    if (typeof onUpdateEvent === "function") {
      onUpdateEvent(merged);
    }
    setAssignModalOpen(false);
  };

  const handleAddPayment = (payload) => {
    const nextId = `PAY-${84022 + payments.length}`;
    setPayments((prev) => [
      {
        id: nextId,
        clientName: currentEvent.client,
        relatedEntity: currentEvent.name,
        ...payload,
      },
      ...prev,
    ]);
    setPaymentModalOpen(false);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-medium text-[#7c8094]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[#2E2F3E] hover:text-[#5E3CE8] font-semibold transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Events
        </button>
        <span>/</span>
        <span>{currentEvent.id}</span>
      </div>

      {/* Hero Banner Card */}
      <div className="eh-card overflow-hidden">
        {/* Top Purple Gradient Strip */}
        <div
          className="h-24 sm:h-28 relative overflow-hidden px-6 flex items-center"
          style={{
            background: "linear-gradient(125deg, #4B28CC 0%, #6844F4 58%, #8566FA 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full border-[28px] border-white/10"
            aria-hidden="true"
          />
          <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center shadow-sm">
            <Calendar className="w-5 h-5" strokeWidth={2} />
          </div>
        </div>

        {/* Lower White Summary Bar */}
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-[#5E3CE8]">{currentEvent.id}</span>
              <StatusBadge status={currentEvent.status} />
            </div>
            <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#11121A] mt-1.5">
              {currentEvent.name}
            </h1>
            <p className="text-xs text-[#7c8094] mt-0.5">
              {currentEvent.client} · Managed by{" "}
              {currentEvent.businessOwner || "Saffron Hospitality"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportEvent}
              className="eh-btn-secondary py-2 text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <button
              type="button"
              onClick={() => setEditModalOpen(true)}
              className="eh-btn-secondary py-2 text-xs"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit event
            </button>
            <button
              type="button"
              onClick={() => setAssignModalOpen(true)}
              className="eh-btn-primary py-2 text-xs"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Assign staff
            </button>
          </div>
        </div>
      </div>

      {/* 6 Compact Info KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {[
          { icon: Calendar, label: "Event date", value: currentEvent.date },
          {
            icon: Clock,
            label: "Start & end time",
            value: currentEvent.schedule || "09:00 AM – 11:30 PM",
          },
          { icon: MapPin, label: "Venue", value: currentEvent.venue },
          { icon: Users, label: "Required staff", value: String(requiredCount) },
          { icon: Check, label: "Assigned staff", value: `${assignedCount} assigned` },
          { icon: Activity, label: "Staff coverage", value: `${coveragePercent}%` },
        ].map((item) => {
          const IconComp = item.icon;
          return (
            <div
              key={item.label}
              className="eh-card px-4 py-3.5 flex items-center gap-3 min-w-0"
            >
              <span className="w-9 h-9 rounded-xl bg-[#F2EEFF] text-[#5E3CE8] flex items-center justify-center shrink-0">
                <IconComp className="w-4 h-4" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#8C90A4] truncate">
                  {item.label}
                </p>
                <p className="text-xs font-bold text-[#11121A] truncate mt-0.5">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Underline Tab Bar */}
      <div className="eh-card px-4 sm:px-6 overflow-x-auto">
        <div className="flex items-center gap-6 min-w-max">
          {DETAIL_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative py-3.5 text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 transition-colors ${
                  isActive
                    ? "text-[#5E3CE8]"
                    : "text-[#6B7085] hover:text-[#11121A]"
                }`}
              >
                {tab.label}
                {tab.key === "staff" && (
                  <span className="px-2 py-0.5 rounded-full bg-[#F1F2F7] text-[#5B5E73] text-[10.5px] font-bold">
                    {assignedCount}
                  </span>
                )}
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-t-full bg-[#5E3CE8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── TAB 1: OVERVIEW ──────────────────────────────────────────────── */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left 8 Cols */}
          <div className="xl:col-span-8 space-y-5">
            {/* Event Information */}
            <div className="eh-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[16px] font-bold text-[#11121A]">
                    Event information
                  </h2>
                  <p className="text-xs text-[#7c8094] mt-0.5">
                    Core details and service requirements for this event
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(true)}
                  className="w-8 h-8 rounded-xl border border-[#ECECF4] flex items-center justify-center text-[#5B5E73] hover:text-[#5E3CE8] hover:bg-[#F7F5FF]"
                  title="Edit event information"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-4 rounded-2xl bg-[#F8F8FC] border border-[#F0F0F7] p-4">
                <p className="text-xs font-bold text-[#11121A]">About this event</p>
                <p className="text-xs text-[#6B7085] mt-1.5 leading-relaxed">
                  {currentEvent.about ||
                    "Managed event with full hospitality staffing, setup coordination and on-site supervision."}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Event Type
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.eventType || "Event"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Client Name
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.client}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Event Owner
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.businessOwner || "Saffron Hospitality"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Contact Number
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.contactNumber || "+91 98221 42016"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Event Date
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.date}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Schedule
                  </p>
                  <p className="text-xs font-bold text-[#11121A] mt-1">
                    {currentEvent.schedule || "09:00 AM – 11:30 PM"}
                  </p>
                </div>
              </div>
            </div>

            {/* Venue & Location */}
            <div className="eh-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[16px] font-bold text-[#11121A]">
                    Venue &amp; location
                  </h2>
                  <p className="text-xs text-[#7c8094] mt-0.5">
                    Verified address and event service area
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("location")}
                  className="eh-btn-secondary py-1.5 px-3 text-xs"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open map
                </button>
              </div>

              {/* Minimalist Venue Map Preview */}
              <div className="mt-4 h-[190px] rounded-2xl bg-[#F3F4F7] border border-[#ECECF4] relative overflow-hidden">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 800 220"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="800" height="220" fill="#F2F3F6" />
                  <g stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" fill="none">
                    <path d="M55 45 Q 280 95, 520 75 T 760 115" />
                    <path d="M120 215 Q 290 120, 480 125 T 730 195" />
                    <path d="M350 0 Q 375 110, 395 220" />
                    <path d="M590 0 Q 540 110, 505 220" />
                  </g>
                </svg>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#5E3CE8] text-white flex items-center justify-center shadow-purple ring-4 ring-[#5E3CE8]/20">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-white border border-[#ECECF4] shadow-md text-xs font-semibold text-[#11121A] whitespace-nowrap">
                    {currentEvent.venue}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#5E3CE8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#11121A]">{currentEvent.venue}</p>
                  <p className="text-[11px] text-[#7c8094] mt-0.5">
                    {currentEvent.fullAddress || "Pune, Maharashtra"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols */}
          <div className="xl:col-span-4 space-y-5">
            {/* Staffing Coverage */}
            <div className="eh-card p-6">
              <h2 className="text-[16px] font-bold text-[#11121A]">
                Staffing coverage
              </h2>
              <p className="text-xs text-[#7c8094] mt-0.5">Assignment progress</p>

              <div className="relative h-[185px] w-full flex items-center justify-center my-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={coverageChartData}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={76}
                      startAngle={90}
                      endAngle={-270}
                      cornerRadius={8}
                      stroke="none"
                    >
                      {coverageChartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-[#11121A]">
                    {coveragePercent}%
                  </span>
                  <span className="text-[11px] text-[#7c8094]">covered</span>
                </div>
              </div>

              <div className="grid grid-cols-3 text-center pt-2 border-t border-[#F2F2F8]">
                <div>
                  <p className="text-[11px] text-[#8C90A4]">Required</p>
                  <p className="text-sm font-bold text-[#11121A] mt-0.5">
                    {requiredCount}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8C90A4]">Assigned</p>
                  <p className="text-sm font-bold text-[#11121A] mt-0.5">
                    {assignedCount}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#8C90A4]">Open</p>
                  <p className="text-sm font-bold text-[#11121A] mt-0.5">
                    {openSlots}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="h-1.5 w-full rounded-full bg-[#EFEFF6] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#5E3CE8]"
                    style={{ width: `${coveragePercent}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#7c8094] text-center mt-2.5">
                  {openSlots > 0
                    ? `${openSlots} more staff members are required`
                    : "Event staffing requirement is fully met"}
                </p>
              </div>
            </div>

            {/* Event Supervisor */}
            <div className="eh-card p-6">
              <h2 className="text-[16px] font-bold text-[#11121A]">
                Event supervisor
              </h2>

              <div className="mt-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                  {getInitials(currentEvent.supervisor || "Neeraj Kulkarni")}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#11121A]">
                    {currentEvent.supervisor || "Neeraj Kulkarni"}
                  </p>
                  <p className="text-xs text-[#7c8094]">Lead supervisor</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${currentEvent.supervisorPhone || "+919823045012"}`}
                  className="eh-btn-secondary py-2 text-xs text-center"
                >
                  {currentEvent.supervisorPhone || "+91 98230 45012"}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    setDetailModal({
                      title: currentEvent.supervisor || "Neeraj Kulkarni",
                      subtitle: `Lead supervisor · ${currentEvent.name}`,
                      fields: [
                        {
                          label: "Phone",
                          value: currentEvent.supervisorPhone || "+91 98230 45012",
                        },
                        {
                          label: "Managed Business",
                          value: currentEvent.businessOwner || "Saffron Hospitality",
                        },
                        { label: "Assigned Venue", value: currentEvent.venue, full: true },
                      ],
                    })
                  }
                  className="eh-btn-secondary py-2 text-xs"
                >
                  View profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── TAB 2: ASSIGNED STAFF ────────────────────────────────────────── */}
      {activeTab === "staff" && (
        <div className="eh-card overflow-hidden">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-[17px] font-bold text-[#11121A]">Assigned staff</h2>
              <p className="text-xs text-[#7c8094] mt-0.5">
                {assignedCount} of {requiredCount} required staff assigned
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={staffSearch}
                  onChange={(e) => {
                    setStaffSearch(e.target.value);
                    setStaffPage(1);
                  }}
                  placeholder="Search assigned staff..."
                  className="eh-input pl-10 py-2 text-xs"
                />
              </div>

              <div className="relative">
                <Filter className="w-3.5 h-3.5 text-[#6B7085] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={staffStatusFilter}
                  onChange={(e) => {
                    setStaffStatusFilter(e.target.value);
                    setStaffPage(1);
                  }}
                  className="appearance-none eh-btn-secondary pl-9 pr-7 py-2 text-xs cursor-pointer"
                >
                  <option value="All">Filters</option>
                  <option value="Working">Working</option>
                  <option value="Not Checked In">Not Checked In</option>
                  <option value="Checked Out">Checked Out</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="eh-table">
              <thead>
                <tr>
                  <th>Staff member</th>
                  <th>Staff ID</th>
                  <th>Mobile number</th>
                  <th>Supervisor</th>
                  <th>Area</th>
                  <th>Salary record</th>
                  <th>Assignment status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStaff.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-10 text-sm text-[#8C90A4]">
                      No assigned staff match your filter.
                    </td>
                  </tr>
                ) : (
                  paginatedStaff.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                            {getInitials(s.name)}
                          </div>
                          <span className="font-semibold text-[#11121A]">{s.name}</span>
                        </div>
                      </td>
                      <td className="font-medium text-[#5B5E73]">{s.id}</td>
                      <td>{s.mobile}</td>
                      <td>{s.supervisor}</td>
                      <td>
                        <div className="leading-tight">
                          <p className="font-medium text-[#11121A]">{s.area}</p>
                          <p className="text-[11px] text-[#8C90A4] mt-0.5">{s.subArea}</p>
                        </div>
                      </td>
                      <td className="font-semibold text-[#11121A]">
                        {formatINR(s.monthlySalary || 25000)}
                      </td>
                      <td>
                        <StatusBadge status={s.status} />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() =>
                            setDetailModal({
                              title: s.name,
                              subtitle: `${s.id} · ${s.business}`,
                              fields: [
                                { label: "Mobile Number", value: s.mobile },
                                { label: "Supervisor", value: s.supervisor },
                                { label: "Area", value: `${s.area}, ${s.subArea}` },
                                {
                                  label: "Salary Record",
                                  value: formatINR(s.monthlySalary || 25000),
                                },
                                {
                                  label: "Status",
                                  value: <StatusBadge status={s.status} />,
                                },
                              ],
                            })
                          }
                          className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                        >
                          View profile
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <PaginationBar
            currentPage={staffPage}
            totalItems={filteredStaff.length}
            pageSize={staffPageSize}
            onPageChange={setStaffPage}
          />
        </div>
      )}

      {/* ─── TAB 3: ATTENDANCE ────────────────────────────────────────────── */}
      {activeTab === "attendance" && (
        <div className="eh-card overflow-hidden">
          <div className="p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[17px] font-bold text-[#11121A]">
                  Event attendance
                </h2>
                <p className="text-xs text-[#7c8094] mt-0.5">
                  Check-in and check-out records for {currentEvent.name}
                </p>
              </div>

              <button
                type="button"
                onClick={handleExportAttendance}
                className="eh-btn-secondary py-2 text-xs self-start sm:self-auto"
              >
                <Download className="w-3.5 h-3.5" />
                Export attendance
              </button>
            </div>

            {/* 3 Attendance Count Summary Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
              <div className="rounded-xl border border-[#ECECF4] bg-[#FCFCFE] px-4 py-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5B5E73]">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                  Checked in
                </span>
                <span className="text-sm font-bold text-[#11121A]">{checkedInCount}</span>
              </div>
              <div className="rounded-xl border border-[#ECECF4] bg-[#FCFCFE] px-4 py-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5B5E73]">
                  <span className="w-2 h-2 rounded-full bg-[#D99116]" />
                  Not checked in
                </span>
                <span className="text-sm font-bold text-[#11121A]">
                  {notCheckedInCount}
                </span>
              </div>
              <div className="rounded-xl border border-[#ECECF4] bg-[#FCFCFE] px-4 py-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5B5E73]">
                  <span className="w-2 h-2 rounded-full bg-[#8C92A4]" />
                  Checked out
                </span>
                <span className="text-sm font-bold text-[#11121A]">{checkedOutCount}</span>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="eh-table">
              <thead>
                <tr>
                  <th>Staff member</th>
                  <th>Employee ID</th>
                  <th>Check-in time</th>
                  <th>Check-in location</th>
                  <th>Check-out time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assignedStaffList.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                          {getInitials(s.name)}
                        </div>
                        <span className="font-semibold text-[#11121A]">{s.name}</span>
                      </div>
                    </td>
                    <td className="font-medium text-[#5B5E73]">{s.id}</td>
                    <td>{s.checkInTime || "—"}</td>
                    <td>
                      {s.checkInTime && s.checkInTime !== "—"
                        ? `${s.subArea}, ${s.area}`
                        : "—"}
                    </td>
                    <td>{s.checkOutTime || "—"}</td>
                    <td>
                      <StatusBadge status={s.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() =>
                          setDetailModal({
                            title: s.name,
                            subtitle: `Attendance record · ${currentEvent.name}`,
                            fields: [
                              { label: "Employee ID", value: s.id },
                              { label: "Check-in Time", value: s.checkInTime || "—" },
                              {
                                label: "Check-in Location",
                                value:
                                  s.checkInTime && s.checkInTime !== "—"
                                    ? `${s.subArea}, ${s.area}`
                                    : "—",
                              },
                              { label: "Check-out Time", value: s.checkOutTime || "—" },
                              {
                                label: "Status",
                                value: <StatusBadge status={s.status} />,
                              },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                      >
                        View record
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB 4: LIVE LOCATION ─────────────────────────────────────────── */}
      {activeTab === "location" && (
        <div className="eh-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
          {/* Left Live Staff List */}
          <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#EFEFF6] p-5 bg-white">
            <h2 className="text-sm font-bold text-[#11121A]">Live staff locations</h2>
            <p className="text-[11px] text-[#8C90A4] mt-0.5">
              Prototype location data
            </p>

            <div className="mt-4 divide-y divide-[#F2F2F8]">
              {assignedStaffList.map((s) => {
                const isSelected = selectedLocStaffId === s.id;
                const dotColor = DOT_COLOR_MAP[s.locationState] || "#1E9E63";
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedLocStaffId(s.id)}
                    className={`w-full py-3 px-2 rounded-xl flex items-center justify-between gap-2 text-left transition-colors ${
                      isSelected ? "bg-[#F6F3FF]" : "hover:bg-[#FAFAFE]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                        {getInitials(s.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#11121A] truncate">
                          {s.name}
                        </p>
                        <p className="text-[10.5px] text-[#8C90A4] truncate">
                          {s.id} · updated {s.lastSeen}
                        </p>
                      </div>
                    </div>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Map Canvas */}
          <section className="lg:col-span-9 relative min-h-[420px] bg-[#F3F4F6] overflow-hidden">
            <svg
              className="w-full h-full absolute inset-0"
              viewBox="0 0 900 460"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="900" height="460" fill="#F2F3F6" />
              <g stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" fill="none">
                <path d="M0 100 Q 320 150, 620 115 T 900 135" />
                <path d="M0 365 Q 320 295, 650 325 T 900 285" />
                <path d="M210 0 Q 250 220, 290 460" />
                <path d="M720 0 Q 675 230, 635 460" />
              </g>
            </svg>

            {/* Venue Callout Pill */}
            <div
              className="absolute z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#ECECF4] shadow-md text-xs font-semibold text-[#11121A]"
              style={{ left: "66%", top: "24%" }}
            >
              <MapPin className="w-3.5 h-3.5 text-[#DF4759]" />
              {currentEvent.venue}
            </div>

            {/* Staff Circular Pin Markers */}
            {assignedStaffList.map((s) => {
              const color = DOT_COLOR_MAP[s.locationState] || "#1E9E63";
              const selected = selectedLocStaffId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedLocStaffId(s.id)}
                  title={`${s.name} · ${s.areaStatus}`}
                  style={{
                    left: `${s.mapPos?.x ?? 45}%`,
                    top: `${s.mapPos?.y ?? 55}%`,
                    backgroundColor: color,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-[3px] border-white text-white flex items-center justify-center shadow-lg transition-transform z-10 ${
                    selected ? "scale-125 ring-4 ring-[#5E3CE8]/25" : "hover:scale-110"
                  }`}
                >
                  <User className="w-4 h-4" />
                </button>
              );
            })}

            {/* Bottom-Left Status Legend */}
            <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur border border-[#ECECF4] rounded-xl px-4 py-2 shadow-md flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
              <span className="font-bold text-[#11121A]">Status</span>
              <span className="inline-flex items-center gap-1.5 text-[#5B5E73]">
                <span className="w-2 h-2 rounded-full bg-[#1E9E63]" />
                Correct area
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#5B5E73]">
                <span className="w-2 h-2 rounded-full bg-[#E59A23]" />
                Outside sub-area
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#5B5E73]">
                <span className="w-2 h-2 rounded-full bg-[#DF4759]" />
                Outside area
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#5B5E73]">
                <span className="w-2 h-2 rounded-full bg-[#8A8F9D]" />
                Unavailable
              </span>
            </div>
          </section>
        </div>
      )}

      {/* ─── TAB 5: PAYMENT RECORDS ───────────────────────────────────────── */}
      {activeTab === "payments" && (
        <div className="space-y-5">
          {/* 3 Payment KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <div className="eh-card p-4 sm:p-5">
              <p className="text-xs font-medium text-[#7c8094]">Total event amount</p>
              <p className="mt-2 text-xl sm:text-2xl font-bold text-[#11121A]">
                {formatINR(totalEventAmount)}
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] text-[#8C90A4]">Recorded payment amount</p>
            </div>
            <div className="eh-card p-4 sm:p-5">
              <p className="text-xs font-medium text-[#7c8094]">Amount received</p>
              <p className="mt-2 text-xl sm:text-2xl font-bold text-[#11121A]">
                {formatINR(amountReceived)}
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] text-[#8C90A4]">Recorded payment amount</p>
            </div>
            <div className="eh-card p-4 sm:p-5 col-span-2 md:col-span-1">
              <p className="text-xs font-medium text-[#7c8094]">Balance pending</p>
              <p className="mt-2 text-xl sm:text-2xl font-bold text-[#11121A]">
                {formatINR(balancePending)}
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] text-[#8C90A4]">Payment pending</p>
            </div>
          </div>

          {/* Payment Records Table Card */}
          <div className="eh-card overflow-hidden">
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[17px] font-bold text-[#11121A]">
                  Payment records
                </h2>
                <p className="text-xs text-[#7c8094] mt-0.5">
                  Recorded payments related to {currentEvent.name}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPaymentModalOpen(true)}
                className="eh-btn-primary py-2 text-xs self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" strokeWidth={2.4} />
                Add payment record
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="eh-table">
                <thead>
                  <tr>
                    <th>Payment ID</th>
                    <th>Client</th>
                    <th>Amount</th>
                    <th>Payment date</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="font-medium text-[#5B5E73]">{p.id}</td>
                      <td className="font-semibold text-[#11121A]">{p.clientName}</td>
                      <td className="font-semibold text-[#11121A]">
                        {formatINR(p.amount)}
                      </td>
                      <td>{p.paymentDate}</td>
                      <td>{p.method}</td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() =>
                            setDetailModal({
                              title: `Payment Receipt · ${p.id}`,
                              subtitle: `${currentEvent.name} · ${p.clientName}`,
                              fields: [
                                { label: "Amount", value: formatINR(p.amount) },
                                { label: "Payment Date", value: p.paymentDate },
                                { label: "Method", value: p.method },
                                {
                                  label: "Status",
                                  value: <StatusBadge status={p.status} />,
                                },
                                {
                                  label: "Notes",
                                  value: p.notes || "—",
                                  full: true,
                                },
                              ],
                            })
                          }
                          className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                        >
                          View receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <EventFormModal
        open={editModalOpen}
        initialData={currentEvent}
        businessOptions={INITIAL_BUSINESSES.map((b) => b.name)}
        onClose={() => setEditModalOpen(false)}
        onSave={handleEditSave}
      />

      <AssignStaffModal
        open={assignModalOpen}
        eventName={currentEvent.name}
        staffOptions={INITIAL_STAFF}
        initialSelectedIds={assignedIds}
        onClose={() => setAssignModalOpen(false)}
        onSave={handleAssignSave}
      />

      <PaymentFormModal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        onSave={handleAddPayment}
      />

      <DetailModal
        open={Boolean(detailModal)}
        title={detailModal?.title || ""}
        subtitle={detailModal?.subtitle || ""}
        onClose={() => setDetailModal(null)}
        fields={detailModal?.fields || []}
      />
    </div>
  );
}

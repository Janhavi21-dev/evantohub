import { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Clock,
  Layers,
  Maximize2,
  MoreHorizontal,
  ZoomIn,
  ZoomOut,
  Crosshair,
} from "lucide-react";
import StatusBadge from "../components/common/StatusBadge";
import { INITIAL_STAFF, INITIAL_EVENTS } from "../data/mockData";
const STATUS_TABS = ["All", "Working", "Not Checked In", "Checked Out"];
const PIN_COLOR_MAP = {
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
function MapPinMarker({ color, selected, label, onClick, style }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      title={label}
      className="absolute -translate-x-1/2 -translate-y-full group focus:outline-none z-10 transition-transform duration-150 hover:scale-110"
    >
      {selected && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#5E3CE8]/20 animate-pulse pointer-events-none" />
      )}
      <svg
        width={selected ? 40 : 30}
        height={selected ? 48 : 36}
        viewBox="0 0 36 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md relative"
      >
        <path
          d="M18 2C9.716 2 3 8.716 3 17C3 28.25 18 42 18 42C18 42 33 28.25 33 17C33 8.716 26.284 2 18 2Z"
          fill={selected ? "#5E3CE8" : color}
          stroke="#FFFFFF"
          strokeWidth="2.6"
        />
        {!selected && <circle cx="18" cy="17" r="4.5" fill="#FFFFFF" fillOpacity="0.9" />}
      </svg>
    </button>
  );
}
export default function LiveTrackingPage() {
  const [selectedEvent, setSelectedEvent] = useState("All");
  const [search, setSearch] = useState("");
  const [statusTab, setStatusTab] = useState("All");
  const [selectedId, setSelectedId] = useState(INITIAL_STAFF[0]?.id || null);
  const [mapMode, setMapMode] = useState("Map");
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1);

  const eventOptions = useMemo(() => {
    const names = new Set([
      ...INITIAL_EVENTS.map((e) => e.name),
      ...INITIAL_STAFF.map((s) => s.eventAssignment).filter(Boolean),
    ]);
    return Array.from(names);
  }, []);
  const filteredStaff = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INITIAL_STAFF.filter((s) => {
      if (selectedEvent !== "All" && s.eventAssignment !== selectedEvent) return false;
      if (statusTab !== "All" && s.status !== statusTab) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.eventAssignment.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q)
      );
    });
  }, [selectedEvent, search, statusTab]);
  const activeMember =
    filteredStaff.find((s) => s.id === selectedId) || filteredStaff[0] || null;
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Top Full-Width Event Selector */}
      <div className="relative">
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          aria-label="Select Event"
          className="appearance-none w-full bg-white border border-[#DCDCE8] hover:border-[#BDBCD4] focus:border-[#5E3CE8] focus:ring-2 focus:ring-[#5E3CE8]/15 rounded-xl px-4 py-3 text-sm font-medium text-[#11121A] shadow-card outline-none cursor-pointer transition-all"
        >
          <option value="All">Select Event</option>
          {eventOptions.map((ev) => (
            <option key={ev} value={ev}>
              {ev}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-[#11121A] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      {/* Main Split Live Tracking Container */}
      <div className="eh-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* Left Staff List Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 border-b lg:border-b-0 lg:border-r border-[#EFEFF6] p-4 flex flex-col bg-white">
          {/* Search + Filter icon */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#989CB0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search staff..."
                className="eh-input pl-9 py-2 text-xs"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusTab("All");
                setSelectedEvent("All");
              }}
              title="Reset filters"
              className="w-9 h-9 rounded-xl border border-[#E6E6F0] bg-white hover:bg-[#F6F6FA] flex items-center justify-center text-[#5B5E73] shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* Status Filter Tabs */}
          <div className="mt-3 bg-[#F4F4F9] p-1 rounded-xl grid grid-cols-4 gap-0.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusTab(tab)}
                className={`py-1.5 px-1 rounded-lg text-[10.5px] font-semibold truncate transition-all ${
                  statusTab === tab
                    ? "bg-white text-[#11121A] shadow-sm"
                    : "text-[#7c8094] hover:text-[#11121A]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Count */}
          <p className="mt-3 mb-2 text-[11px] font-medium text-[#8C90A4]">
            {filteredStaff.length} staff members
          </p>

          {/* Staff Cards */}
          <div className="space-y-2.5 overflow-y-auto pr-0.5 flex-1 max-h-[480px]">
            {filteredStaff.length === 0 ? (
              <p className="text-xs text-[#8C90A4] text-center py-8">
                No staff match the selected filters.
              </p>
            ) : (
              filteredStaff.map((member) => {
                const isSelected = activeMember?.id === member.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setSelectedId(member.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                      isSelected
                        ? "border-[#8A70F8] bg-[#FAF8FF] shadow-sm"
                        : "border-[#F0F0F6] bg-white hover:bg-[#FAFAFE]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                          {getInitials(member.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-bold text-[#11121A] truncate">
                            {member.name}
                          </p>
                          <p className="text-[11px] text-[#7c8094] truncate mt-0.5">
                            {member.id} · {member.eventAssignment}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <StatusBadge status={member.status} />
                      </div>
                    </div>
                    <div className="mt-2.5 pl-11 flex items-center gap-1.5 text-[10.5px] text-[#8C90A4]">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span className="truncate">
                        {member.checkInTime && member.checkInTime !== "—"
                          ? `Checked in ${member.checkInTime}`
                          : "Not checked in"}{" "}
                        · Updated {member.lastSeen}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>
        {/* Right Interactive Map Viewport */}
        <section
          className={`lg:col-span-8 xl:col-span-9 relative min-h-[520px] overflow-hidden select-none ${
            mapMode === "Satellite" ? "bg-[#1F2937]" : "bg-[#F3F4F6]"
          }`}
        >
          {/* Styled Street Map SVG Canvas (ready to swap for Google Maps / Mapbox SDK) */}
          <div
            className="absolute inset-0 transition-transform duration-300 origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 680"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Base ground */}
              <rect
                width="1000"
                height="680"
                fill={mapMode === "Satellite" ? "#26332D" : "#F3F4F7"}
              />

              {/* Green Park Areas */}
              <path
                d="M15 10 L265 10 L270 155 L200 185 L15 110 Z"
                fill={mapMode === "Satellite" ? "#2D4A3B" : "#DCEFD9"}
              />
              <path
                d="M10 175 L155 215 L140 330 L10 340 Z"
                fill={mapMode === "Satellite" ? "#2D4A3B" : "#DCEFD9"}
              />
              <path
                d="M735 535 L985 510 L985 670 L710 670 Z"
                fill={mapMode === "Satellite" ? "#2D4A3B" : "#DCEFD9"}
              />

              {/* River */}
              <path
                d="M0 570 C 260 545, 510 495, 760 520 C 865 530, 945 505, 1000 495 L1000 532 C 930 544, 855 568, 755 556 C 515 530, 260 578, 0 604 Z"
                fill={mapMode === "Satellite" ? "#2A4B63" : "#B8DDF2"}
              />

              {/* Arterial White Roads */}
              <g
                stroke={mapMode === "Satellite" ? "rgba(255,255,255,0.22)" : "#FFFFFF"}
                strokeLinecap="round"
                fill="none"
              >
                <path d="M0 105 Q 320 90, 620 42 T 1000 65" strokeWidth="14" />
                <path d="M0 245 Q 380 265, 680 235 T 1000 260" strokeWidth="16" />
                <path d="M0 405 Q 340 430, 670 390 T 1000 400" strokeWidth="12" />
                <path d="M0 535 Q 420 510, 740 450 T 1000 435" strokeWidth="14" />

                <path d="M105 0 L155 680" strokeWidth="10" />
                <path d="M235 0 L285 680" strokeWidth="12" />
                <path d="M365 0 L410 680" strokeWidth="12" />
                <path d="M495 0 L535 680" strokeWidth="10" />
                <path d="M625 0 L665 680" strokeWidth="12" />
                <path d="M775 0 L740 680" strokeWidth="10" />
                <path d="M905 0 L875 680" strokeWidth="10" />
              </g>

              {/* Map Labels */}
              {showLabels && (
                <g
                  fill={mapMode === "Satellite" ? "#D1D5DB" : "#7A8191"}
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  <text x="112" y="102">City Park</text>
                  <text x="315" y="155" fontSize="10" letterSpacing="1.2">
                    BANER ROAD
                  </text>
                  <text x="448" y="232">Balewadi High Street</text>
                  <text x="605" y="485" fontSize="10" letterSpacing="1.2">
                    UNIVERSITY ROAD
                  </text>
                </g>
              )}
            </svg>

            {/* Staff Map Pins */}
            {filteredStaff.map((member) => (
              <MapPinMarker
                key={member.id}
                label={`${member.name} (${member.status})`}
                color={PIN_COLOR_MAP[member.locationState] || "#5E3CE8"}
                selected={activeMember?.id === member.id}
                onClick={() => setSelectedId(member.id)}
                style={{
                  left: `${member.mapPos?.x ?? 50}%`,
                  top: `${member.mapPos?.y ?? 50}%`,
                }}
              />
            ))}
          </div>

          {/* Top-Right Map Controls */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <div className="bg-white/95 backdrop-blur border border-[#ECECF4] rounded-xl p-1 shadow-md inline-flex items-center">
              {["Map", "Satellite"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setMapMode(mode)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    mapMode === mode
                      ? "bg-[#F4F3FA] text-[#11121A]"
                      : "text-[#7c8094] hover:text-[#11121A]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold shadow-md transition-colors ${
                showLabels
                  ? "bg-white/95 border-[#ECECF4] text-[#11121A]"
                  : "bg-[#F1EEFE] border-[#5E3CE8] text-[#5E3CE8]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Layers
            </button>

            <button
              type="button"
              onClick={() => setZoom(1)}
              title="Reset view"
              className="w-9 h-9 rounded-xl bg-white/95 border border-[#ECECF4] shadow-md flex items-center justify-center text-[#36374A] hover:text-[#5E3CE8]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* Floating Selected Staff Info Card */}
          {activeMember && (
            <div className="absolute top-16 right-4 z-20 w-[290px] sm:w-[320px] bg-white/98 backdrop-blur rounded-2xl border border-[#ECECF4] shadow-xl p-4 animate-fade-in">
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#F2F2F8]">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                    {getInitials(activeMember.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#11121A] leading-tight">
                      {activeMember.name}
                    </p>
                    <p className="text-[11px] text-[#7c8094] mt-0.5">
                      {activeMember.id} · {activeMember.status}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="text-[#7c8094] hover:text-[#11121A] p-1 rounded-lg"
                  aria-label="More staff tracking options"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Assigned Event
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.eventAssignment}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Supervisor
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.supervisor}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Current Location
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.subArea}, {activeMember.area}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Check-in Time
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.checkInTime || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Check-out Time
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.checkOutTime || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Area Status
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.areaStatus || "Inside assigned area"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Last Update
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.lastSeen}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#989CB0]">
                    Location
                  </p>
                  <p className="font-semibold text-[#11121A] mt-0.5">
                    {activeMember.trackingMode || "Background tracking on"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Bottom-Left Location Status Legend */}
          <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur border border-[#ECECF4] rounded-xl px-4 py-2.5 shadow-md flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
            <span className="font-bold text-[#11121A]">Location status</span>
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
              GPS unavailable
            </span>
          </div>

          {/* Bottom-Right Map Zoom Controls */}
          <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="w-9 h-9 rounded-xl bg-white/95 border border-[#ECECF4] shadow-md flex items-center justify-center text-[#36374A] hover:text-[#5E3CE8]"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="w-9 h-9 rounded-xl bg-white/95 border border-[#ECECF4] shadow-md flex items-center justify-center text-[#36374A] hover:text-[#5E3CE8]"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Recenter map"
              className="w-9 h-9 rounded-xl bg-white/95 border border-[#ECECF4] shadow-md flex items-center justify-center text-[#36374A] hover:text-[#5E3CE8]"
            >
              <Crosshair className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
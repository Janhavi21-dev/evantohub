import { useState, useMemo } from "react";
import {
  Users,
  Calendar,
  Clock,
  Activity,
  ChevronDown,
  SlidersHorizontal,
  Search,
  Filter,
  MoreHorizontal,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import StatusBadge from "../components/common/StatusBadge";
import DetailModal from "../components/common/DetailModal";
import {
  DASHBOARD_STATS,
  EVENT_OVERVIEW_SERIES,
  ATTENDANCE_SUMMARY,
  INITIAL_EVENTS,
} from "../data/mockData";
const PERIOD_OPTIONS = ["This Week", "This Month", "This Year"];
const STATUS_FILTERS = ["All", "Upcoming", "Ongoing", "Completed"];
export default function DashboardPage({ onOpenEvent }) {
  const [period, setPeriod] = useState("This Month");
  const [chartRange, setChartRange] = useState("This Month");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortAsc, setSortAsc] = useState(true);
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const chartData = EVENT_OVERVIEW_SERIES[chartRange] || EVENT_OVERVIEW_SERIES["This Month"];
  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INITIAL_EVENTS.filter((ev) => {
      const matchesStatus = statusFilter === "All" || ev.status === statusFilter;
      const matchesQuery =
        !q ||
        ev.id.toLowerCase().includes(q) ||
        ev.name.toLowerCase().includes(q) ||
        ev.client.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    }).sort((a, b) =>
      sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
  }, [search, statusFilter, sortAsc]);
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">Dashboard</h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Overview of your workforce, events and operations.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={period}
              onChange={(e) => {
                setPeriod(e.target.value);
                setChartRange(e.target.value);
              }}
              className="appearance-none eh-btn-secondary pr-9 cursor-pointer font-medium"
              aria-label="Select dashboard period"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#6B7085] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <button
            type="button"
            onClick={() => setShowFilterBar((v) => !v)}
            className={`eh-btn-secondary ${
              showFilterBar ? "border-[#5E3CE8] text-[#5E3CE8] bg-[#F5F2FF]" : ""
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>
      {/* Optional Quick Filter Strip */}
      {showFilterBar && (
        <div className="eh-card px-5 py-3.5 flex flex-wrap items-center gap-2 animate-fade-in">
          <span className="text-xs font-semibold text-[#7c8094] mr-1">Event Status:</span>
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                statusFilter === st
                  ? "bg-[#5E3CE8] text-white"
                  : "bg-[#F4F4FA] text-[#5B5E73] hover:bg-[#EAE8F7]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}
      {/* 4 KPI Cards Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {[
          {
            label: "Total Employees",
            value: DASHBOARD_STATS.totalEmployees,
            sub: `${DASHBOARD_STATS.availableEmployees} available employees`,
            Icon: Users,
          },
          {
            label: "Total Events",
            value: DASHBOARD_STATS.totalEvents,
            sub: `${DASHBOARD_STATS.completedEvents} completed events`,
            Icon: Calendar,
          },
          {
            label: "Upcoming Events",
            value: DASHBOARD_STATS.upcomingEvents,
            sub: `Next event · ${DASHBOARD_STATS.nextEventDate}`,
            Icon: Clock,
          },
          {
            label: "Ongoing Events",
            value: DASHBOARD_STATS.ongoingEvents,
            sub: `${DASHBOARD_STATS.workingEmployees} employees working`,
            Icon: Activity,
          },
        ].map(({ label, value, sub, Icon }) => (
          <div
            key={label}
            className="group eh-kpi-card p-4 sm:p-6 flex flex-col justify-between min-h-[126px] sm:min-h-[146px] cursor-pointer"
          >
            <div
              className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full border-[18px] border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-medium text-[#7c8094] group-hover:text-white/85 transition-colors truncate">
                  {label}
                </p>
                <p className="mt-2 sm:mt-2.5 text-[26px] sm:text-[34px] font-bold text-[#11121A] group-hover:text-white leading-none tracking-tight transition-colors">
                  {value}
                </p>
              </div>
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#F2EEFF] group-hover:bg-white text-[#5E3CE8] flex items-center justify-center shadow-none group-hover:shadow-sm transition-all shrink-0">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.9} />
              </div>
            </div>
            <p className="relative z-10 mt-3.5 sm:mt-5 text-[11px] sm:text-xs font-medium text-[#7c8094] group-hover:text-white/80 transition-colors truncate">
              {sub}
            </p>
          </div>
        ))}
      </div>
      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Event Overview Bar Chart */}
        <div className="eh-card p-6 xl:col-span-8 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-[17px] font-bold text-[#11121A]">Event Overview</h2>
              <p className="text-xs text-[#7c8094] mt-0.5">Event activity across the year</p>
            </div>
            <div className="inline-flex items-center bg-[#F4F4F9] p-1 rounded-xl self-start sm:self-auto">
              {PERIOD_OPTIONS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setChartRange(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    chartRange === tab
                      ? "bg-white text-[#11121A] shadow-sm"
                      : "text-[#7c8094] hover:text-[#11121A]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                barGap={4}
                barCategoryGap="24%"
              >
                <CartesianGrid vertical={false} stroke="#F1F1F7" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  axisLine={{ stroke: "#EFEFF6" }}
                  tickLine={false}
                  tick={{ fill: "#8C90A4", fontSize: 12 }}
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8C90A4", fontSize: 11 }}
                  domain={[0, "auto"]}
                />
                <Tooltip
                  cursor={{ fill: "rgba(94, 60, 232, 0.04)", radius: 8 }}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#ECECF4",
                    borderRadius: "14px",
                    boxShadow: "0 10px 25px rgba(24, 24, 48, 0.08)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="created" name="Created" fill="#5E3CE8" radius={[6, 6, 2, 2]} maxBarSize={18} />
                <Bar dataKey="completed" name="Completed" fill="#D8D1FA" radius={[6, 6, 2, 2]} maxBarSize={18} />
                <Bar dataKey="ongoing" name="Ongoing" fill="#23222A" radius={[6, 6, 2, 2]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Custom Legend */}
          <div className="mt-4 flex items-center justify-center gap-6 text-xs font-medium text-[#6B7085]">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E3CE8]" />
              Created
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D1FA]" />
              Completed
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#23222A]" />
              Ongoing
            </span>
          </div>
        </div>
        {/* Employee Attendance Donut Card */}
        <div className="eh-card p-6 xl:col-span-4 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[17px] font-bold text-[#11121A]">Employee Attendance</h2>
              <p className="text-xs text-[#7c8094] mt-0.5">Today&apos;s workforce status</p>
            </div>
            <button
              type="button"
              className="w-8 h-8 rounded-xl border border-[#ECECF4] flex items-center justify-center text-[#6B7085] hover:bg-[#F6F6FA]"
              aria-label="Attendance options"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="relative h-[205px] w-full flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ATTENDANCE_SUMMARY.segments}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={64}
                  outerRadius={82}
                  startAngle={215}
                  endAngle={-145}
                  paddingAngle={7}
                  cornerRadius={10}
                  stroke="none"
                >
                  {ATTENDANCE_SUMMARY.segments.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#ECECF4",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[28px] font-bold text-[#11121A] leading-none">
                {ATTENDANCE_SUMMARY.total}
              </span>
              <span className="text-[11px] font-medium text-[#7c8094] mt-1">
                Total employees
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-2 border-t border-[#F3F3F8]">
            {ATTENDANCE_SUMMARY.segments.map((seg) => (
              <div key={seg.key} className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 text-[#6B7085] font-medium">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: ATTENDANCE_SUMMARY.legendColors[seg.key] }}
                  />
                  {seg.label}
                </span>
                <span className="font-bold text-[#11121A]">{seg.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Recent Events Table */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">Recent Events</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              Latest event activity and assignments
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="eh-input pl-10 py-2 text-xs"
              />
            </div>
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-[#6B7085] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none eh-btn-secondary pl-9 pr-7 py-2 text-xs cursor-pointer"
                aria-label="Filter recent events by status"
              >
                {STATUS_FILTERS.map((st) => (
                  <option key={st} value={st}>
                    {st === "All" ? "Filter" : st}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setSortAsc((prev) => !prev)}
              className="eh-btn-secondary py-2 text-xs"
            >
              Sort
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${sortAsc ? "" : "rotate-180"}`}
              />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Event Name</th>
                <th>Client</th>
                <th>Event Date</th>
                <th>Venue</th>
                <th>Assigned</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-sm text-[#8C90A4]">
                    No matching events found.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => (
                  <tr key={ev.id}>
                    <td className="font-medium text-[#5B5E73]">{ev.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-[#F2EEFF] text-[#5E3CE8] flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4" strokeWidth={1.9} />
                        </span>
                        <span className="font-semibold text-[#11121A]">{ev.name}</span>
                      </div>
                    </td>
                    <td>{ev.client}</td>
                    <td>{ev.date}</td>
                    <td>{ev.venue}</td>
                    <td>
                      <span className="font-bold text-[#11121A]">{ev.assigned}</span>
                      <span className="text-[#8C90A4]"> / {ev.required}</span>
                    </td>
                    <td>
                      <StatusBadge status={ev.status} />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof onOpenEvent === "function") {
                            onOpenEvent(ev);
                          } else {
                            setSelectedEvent(ev);
                          }
                        }}
                        className="text-xs font-semibold text-[#5E3CE8] hover:text-[#4524C9] hover:underline"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Event Details Modal */}
      <DetailModal
        open={Boolean(selectedEvent)}
        title={selectedEvent?.name || "Event Details"}
        subtitle={selectedEvent ? `Event ID · ${selectedEvent.id}` : ""}
        onClose={() => setSelectedEvent(null)}
        fields={
          selectedEvent
            ? [
                { label: "Client", value: selectedEvent.client },
                { label: "Event Date", value: selectedEvent.date },
                { label: "Venue", value: selectedEvent.venue, full: true },
                {
                  label: "Assigned Staff",
                  value: `${selectedEvent.assigned} / ${selectedEvent.required}`,
                },
                { label: "Status", value: <StatusBadge status={selectedEvent.status} /> },
              ]
            : []
        }
      />
    </div>
  );
}

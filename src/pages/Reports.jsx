import { useState } from "react";
import { Calendar, ChevronDown, Download, Star } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import StatusBadge from "../components/common/StatusBadge";
import { REPORT_SUMMARY } from "../data/mockData";

const PERIODS = ["This year", "Last 6 months", "This quarter"];

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function ReportsPage() {
  const [period, setPeriod] = useState("This year");

  const downloadCsv = (filename) => {
    const header = [
      "Staff",
      "Event",
      "Date",
      "Attendance",
      "Rating",
      "Location Tracking",
    ];
    const rows = REPORT_SUMMARY.staffEventHistory.map((row) => [
      row.staff,
      row.event,
      row.date,
      row.attendance,
      Number(row.rating).toFixed(1),
      row.tracking,
    ]);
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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">
            Reports
          </h1>
          <p className="text-sm text-[#7c8094] mt-0.5">
            Operational summaries and downloadable records.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#5B5E73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              aria-label="Select report range"
              className="appearance-none eh-btn-secondary pl-9 pr-9 cursor-pointer"
            >
              {PERIODS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#6B7085] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={() => downloadCsv("evantohub-operational-report.csv")}
            className="eh-btn-primary"
          >
            <Download className="w-4 h-4" />
            Download report
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {REPORT_SUMMARY.kpis.map((kpi) => (
          <div key={kpi.label} className="eh-card p-4 sm:p-6">
            <p className="text-xs font-medium text-[#7c8094] truncate">{kpi.label}</p>
            <p className="mt-2 sm:mt-2.5 text-2xl sm:text-[30px] font-bold text-[#11121A] leading-none tracking-tight">
              {kpi.value}
            </p>
            <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs font-semibold text-[#168A53] truncate">
              {kpi.growth}
            </p>
          </div>
        ))}
      </div>

      {/* Middle Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Event Attendance Area Chart */}
        <div className="eh-card p-6 xl:col-span-7 flex flex-col">
          <div className="mb-4">
            <h2 className="text-[17px] font-bold text-[#11121A]">Event attendance</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">Attendance rate by month</p>
          </div>

          <div className="w-full h-[240px] mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={REPORT_SUMMARY.attendanceTrend}
                margin={{ top: 12, right: 14, left: -24, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="ehAttendanceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D4CF8" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#6D4CF8" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8C90A4", fontSize: 12 }}
                  dy={8}
                />
                <YAxis
                  hide
                  domain={[40, 100]}
                />
                <Tooltip
                  formatter={(v) => [`${v}%`, "Attendance"]}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#ECECF4",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px rgba(24, 24, 48, 0.08)",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#5E3CE8"
                  strokeWidth={2.5}
                  fill="url(#ehAttendanceGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: "#5E3CE8", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Location Tracking Status Progress Bars */}
        <div className="eh-card p-6 xl:col-span-5 flex flex-col justify-between">
          <div className="mb-5">
            <h2 className="text-[17px] font-bold text-[#11121A]">
              Location tracking status
            </h2>
            <p className="text-xs text-[#7c8094] mt-0.5">Active staff location health</p>
          </div>

          <div className="space-y-5 my-auto">
            {REPORT_SUMMARY.locationHealth.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-12 items-center gap-3"
              >
                <div className="col-span-5">
                  <p className="text-xs font-semibold text-[#11121A] leading-tight">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-[#8C90A4] mt-0.5">
                    {item.count} staff
                  </p>
                </div>

                <div className="col-span-5">
                  <div className="h-2 w-full rounded-full bg-[#EFEFF6] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#5A36E2] to-[#7C5CFA]"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>

                <div className="col-span-2 text-right">
                  <span className="text-xs font-bold text-[#11121A]">
                    {item.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Event History Table */}
      <div className="eh-card overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold text-[#11121A]">
              Staff event history
            </h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              Latest completed assignments
            </p>
          </div>

          <button
            type="button"
            onClick={() => downloadCsv("evantohub-staff-event-history.csv")}
            className="eh-btn-secondary py-2 text-xs self-start sm:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="eh-table">
            <thead>
              <tr>
                <th>Staff</th>
                <th>Event</th>
                <th>Date</th>
                <th>Attendance</th>
                <th>Rating</th>
                <th>Location tracking</th>
              </tr>
            </thead>
            <tbody>
              {REPORT_SUMMARY.staffEventHistory.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
                        {getInitials(row.staff)}
                      </div>
                      <span className="font-semibold text-[#11121A]">{row.staff}</span>
                    </div>
                  </td>
                  <td>{row.event}</td>
                  <td>{row.date}</td>
                  <td>
                    <StatusBadge status={row.attendance} />
                  </td>
                  <td>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#2E2F3E]">
                      <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" />
                      {Number(row.rating).toFixed(1)}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={row.tracking} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

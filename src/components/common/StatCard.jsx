import { TrendingUp } from "lucide-react";

const TONE_MAP = {
  purple: {
    iconBg: "bg-[#F1EEFE]",
    iconText: "text-[#5E3CE8]",
    bar: "bg-[#4323C7]",
  },
  green: {
    iconBg: "bg-[#EAF8F0]",
    iconText: "text-[#168A53]",
    bar: "bg-[#4323C7]",
  },
  amber: {
    iconBg: "bg-[#FEF5E4]",
    iconText: "text-[#C58716]",
    bar: "bg-[#4323C7]",
  },
};

export function AccentStatCard({ label, value, tone = "purple", icon: Icon = TrendingUp }) {
  const palette = TONE_MAP[tone] || TONE_MAP.purple;

  return (
    <div className="eh-card relative px-4 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-2 overflow-hidden">
      <span
        className={`absolute left-0 top-4 bottom-4 sm:top-6 sm:bottom-6 w-[3.5px] rounded-r-full ${palette.bar}`}
        aria-hidden="true"
      />
      <div className="pl-1 min-w-0">
        <p className="text-xs sm:text-[13px] font-medium text-[#7c8094] truncate">{label}</p>
        <p className="mt-2 sm:mt-2.5 text-[22px] sm:text-[28px] font-bold tracking-tight text-[#11121A] leading-none">
          {value}
        </p>
      </div>
      <div
        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${palette.iconBg} ${palette.iconText}`}
      >
        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.1} />
      </div>
    </div>
  );
}

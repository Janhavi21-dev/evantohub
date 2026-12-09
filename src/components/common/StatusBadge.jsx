const STATUS_STYLES = {
  Active: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#16A34A]",
  },
  Ongoing: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#16A34A]",
  },
  Completed: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#16A34A]",
  },
  Paid: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#16A34A]",
  },
  Working: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#16A34A]",
  },
  Available: {
    bg: "bg-[#EAF8F0]",
    text: "text-[#168A53]",
    dot: "bg-[#22C55E]",
  },
  Upcoming: {
    bg: "bg-[#F0ECFE]",
    text: "text-[#5E3CE8]",
    dot: "bg-[#6D4CF8]",
  },
  Scheduled: {
    bg: "bg-[#F0ECFE]",
    text: "text-[#5E3CE8]",
    dot: "bg-[#6D4CF8]",
  },
  "Partially Paid": {
    bg: "bg-[#F0ECFE]",
    text: "text-[#5E3CE8]",
    dot: "bg-[#6D4CF8]",
  },
  Inactive: {
    bg: "bg-[#FEF5E4]",
    text: "text-[#B87D14]",
    dot: "bg-[#D99116]",
  },
  Pending: {
    bg: "bg-[#FEF5E4]",
    text: "text-[#B87D14]",
    dot: "bg-[#D99116]",
  },
  "Not Checked In": {
    bg: "bg-[#FEF5E4]",
    text: "text-[#B87D14]",
    dot: "bg-[#D99116]",
  },
  "Checked Out": {
    bg: "bg-[#F1F2F6]",
    text: "text-[#6B7280]",
    dot: "bg-[#8C92A4]",
  },
  Assigned: {
    bg: "bg-[#F1F2F6]",
    text: "text-[#5B5E73]",
    dot: "bg-[#6B7085]",
  },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES["Checked Out"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}

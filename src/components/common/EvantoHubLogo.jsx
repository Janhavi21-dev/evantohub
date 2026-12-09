export default function EvantoHubLogo({ size = "md" }) {
  const iconSize = size === "lg" ? 34 : 28;
  const textClass =
    size === "lg"
      ? "text-[28px] tracking-[-0.03em]"
      : "text-[22px] tracking-[-0.03em]";

  return (
    <div className="inline-flex items-center gap-0.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ehLogoGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D4CF8" />
            <stop offset="100%" stopColor="#4F2ED1" />
          </linearGradient>
        </defs>
        <rect x="4" y="5.5" width="21" height="5" rx="2.5" fill="url(#ehLogoGrad)" />
        <rect x="4" y="13.5" width="16.5" height="5" rx="2.5" fill="url(#ehLogoGrad)" />
        <rect x="4" y="21.5" width="21" height="5" rx="2.5" fill="url(#ehLogoGrad)" />
        <rect x="4" y="5.5" width="5.2" height="21" rx="2.5" fill="url(#ehLogoGrad)" />
      </svg>
      <span className={`font-extrabold text-[#11121A] leading-none ${textClass}`}>
        vantoHub
      </span>
    </div>
  );
}

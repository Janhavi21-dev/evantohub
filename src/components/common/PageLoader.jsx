export default function PageLoader({ label = "Loading page..." }) {
  return (
    <div className="flex items-center justify-center min-h-[55vh]">
      <div className="flex flex-col items-center gap-3 text-[#7c8094]">
        <span
          className="inline-block h-8 w-8 rounded-full border-2 border-[#EAE4FF] border-t-[#5E3CE8] animate-spin"
          aria-hidden="true"
        />
        <span className="text-xs font-medium">{label}</span>
      </div>
    </div>
  );
}

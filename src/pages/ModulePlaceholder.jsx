export default function ModulePlaceholder({ title, description }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">{title}</h1>
        <p className="text-sm text-[#7c8094] mt-0.5">{description}</p>
      </div>

      <div className="eh-card p-10 text-center">
        <p className="text-sm font-semibold text-[#11121A]">{title} workspace ready</p>
        <p className="text-xs text-[#7c8094] mt-1">
          Share the UI screens or backend APIs for {title} to populate this view.
        </p>
      </div>
    </div>
  );
}

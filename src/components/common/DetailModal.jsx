import { X } from "lucide-react";
import ModalPortal from "./ModalPortal";

export default function DetailModal({ open, title, subtitle, onClose, fields = [] }) {
  return (
    <ModalPortal open={open} onClose={onClose}>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md max-h-[82vh] bg-white rounded-[22px] shadow-2xl border border-[#ececf4] flex flex-col overflow-hidden animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="shrink-0 px-5 py-4 border-b border-[#f1f1f7] flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[#11121A]">{title}</h3>
              {subtitle && <p className="text-xs text-[#7c8094] mt-0.5">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-[#e8e8f2] flex items-center justify-center text-[#6b7085] hover:bg-[#f6f6fa] hover:text-[#11121A] transition-colors"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fields.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border border-[#f1f1f7] bg-[#fafafe] px-3.5 py-2.5 ${
                  item.full ? "sm:col-span-2" : ""
                }`}
              >
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#8c90a4]">
                  {item.label}
                </p>
                <div className="mt-1 text-xs font-semibold text-[#1c1d2a]">
                  {item.value ?? "—"}
                </div>
              </div>
            ))}
          </div>

          <div className="shrink-0 px-5 py-3 border-t border-[#f1f1f7] flex justify-end bg-[#fcfcfe]">
            <button type="button" onClick={onClose} className="eh-btn-secondary">
              Close
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}

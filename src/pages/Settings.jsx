import { useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const user = useSelector((state) => state.auth.user);
  const [name, setName] = useState(user?.name || "Riya Mehta");
  const [email, setEmail] = useState(user?.email || "admin@evantohub.in");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-[#11121A]">Settings</h1>
        <p className="text-sm text-[#7c8094] mt-0.5">
          Manage your administrator account and workspace preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="eh-card p-6 space-y-5">
        <div className="flex items-start gap-3 pb-4 border-b border-[#F2F2F8]">
          <span className="w-7 h-7 rounded-lg bg-[#F1EEFE] text-[#5E3CE8] text-xs font-bold flex items-center justify-center shrink-0">
            01
          </span>
          <div>
            <h2 className="text-[15px] font-bold text-[#11121A]">Administrator Profile</h2>
            <p className="text-xs text-[#7c8094] mt-0.5">
              Update display details used across the EvantoHub console.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="eh-input"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2E2F3E] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="eh-input"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#F2F2F8] flex items-center justify-between">
          <div>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168A53]">
                <CheckCircle2 className="w-4 h-4" />
                Settings saved
              </span>
            )}
          </div>
          <button type="submit" className="eh-btn-primary">
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}

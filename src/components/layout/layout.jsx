import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  Bell,
  Settings,
  ChevronDown,
  LogOut,
  Menu,
  X,
  UserCircle2,
} from "lucide-react";
import EvantoHubLogo from "../common/EvantoHubLogo";

const PRIMARY_NAV = [
  { key: "dashboard", label: "Dashboard" },
  { key: "users", label: "Users" },
  { key: "businesses", label: "Businesses" },
  { key: "staff", label: "Staff" },
  { key: "events", label: "Events" },
  { key: "tracking", label: "Live Tracking" },
];

const MORE_ITEMS = [
  { key: "supervisors", label: "Supervisors" },
  { key: "attendance", label: "Attendance" },
  { key: "promotions", label: "Promotions" },
  { key: "payments", label: "Payments" },
  { key: "groups", label: "Group Management" },
  { key: "reports", label: "Reports" },
];

const MORE_KEYS = new Set(MORE_ITEMS.map((item) => item.key));

function getInitials(name = "Riya Mehta") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export default function AppLayout({
  activePage,
  onNavigate,
  onLogout,
  children,
}) {
  const user = useSelector((state) => state.auth.user);
  const displayName = user?.name || "Riya Mehta";
  const displayRole = user?.role || "Administrator";

  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMoreOpen(false);
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelect = (key) => {
    onNavigate(key);
    setMoreOpen(false);
    setProfileOpen(false);
    setMobileOpen(false);
  };

  const isMoreActive = MORE_KEYS.has(activePage);

  return (
    <div className="min-h-screen bg-[#F6F6FA] flex flex-col">
      {/* Top Floating Navigation Bar */}
      <header ref={navRef} className="sticky top-0 z-40 pt-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto bg-white/95 backdrop-blur-md border border-[#ECECF4] rounded-[28px] shadow-nav px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleSelect("dashboard")}
            className="focus:outline-none shrink-0"
            aria-label="EvantoHub Dashboard"
          >
            <EvantoHubLogo />
          </button>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {PRIMARY_NAV.map((item) => {
              const isActive = activePage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  className={`px-4 py-2 rounded-full text-[13.5px] transition-all duration-150 ${
                    isActive
                      ? "bg-gradient-to-r from-[#5A36E2] to-[#7351F6] text-white font-semibold shadow-[0_6px_16px_rgba(94,60,232,0.3)]"
                      : "text-[#4B4D5E] hover:text-[#11121A] hover:bg-[#F5F4FB] font-medium"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* More Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMoreOpen((v) => !v);
                  setProfileOpen(false);
                  setNotifOpen(false);
                }}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-[13.5px] transition-all duration-150 ${
                  isMoreActive
                    ? "bg-gradient-to-r from-[#5A36E2] to-[#7351F6] text-white font-semibold shadow-[0_6px_16px_rgba(94,60,232,0.3)]"
                    : "text-[#4B4D5E] hover:text-[#11121A] hover:bg-[#F5F4FB] font-medium"
                }`}
              >
                More
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute left-0 mt-3 w-52 bg-white rounded-2xl border border-[#ECECF4] shadow-[0_14px_34px_rgba(24,24,48,0.12)] py-2 z-50"
                >
                  {MORE_ITEMS.map((sub) => {
                    const active = activePage === sub.key;
                    return (
                      <button
                        key={sub.key}
                        type="button"
                        role="menuitem"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelect(sub.key);
                        }}
                        className={`w-full px-5 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
                          active
                            ? "bg-[#F4F1FF] text-[#5E3CE8] font-semibold"
                            : "text-[#2E2F3E] hover:bg-[#F7F6FD] hover:text-[#5E3CE8] font-medium"
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                  setMoreOpen(false);
                }}
                className="relative w-9 h-9 rounded-full border border-[#ECECF4] bg-white hover:bg-[#F7F6FD] flex items-center justify-center text-[#3D3F52] transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-[17px] h-[17px]" strokeWidth={1.9} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2.5 w-72 bg-white rounded-2xl border border-[#ECECF4] shadow-xl p-4 z-40 animate-fade-in">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#11121A]">Notifications</span>
                    <span className="text-[11px] font-medium text-[#5E3CE8]">Live feed</span>
                  </div>
                  <p className="text-xs text-[#7c8094] py-4 text-center">
                    No unread alerts right now.
                  </p>
                </div>
              )}
            </div>

            {/* Settings Button */}
            <button
              type="button"
              onClick={() => handleSelect("settings")}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                activePage === "settings"
                  ? "border-[#5E3CE8] bg-[#F1EEFE] text-[#5E3CE8]"
                  : "border-[#ECECF4] bg-white hover:bg-[#F7F6FD] text-[#3D3F52]"
              }`}
              aria-label="Settings"
            >
              <Settings className="w-[17px] h-[17px]" strokeWidth={1.9} />
            </button>

            {/* Admin Profile Dropdown */}
            <div className="relative pl-1">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                  setMoreOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:bg-[#F6F6FA] transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6D4CF8] to-[#4A29CE] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  {getInitials(displayName)}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-[13px] font-semibold text-[#11121A]">{displayName}</p>
                  <p className="text-[11px] text-[#7c8094]">{displayRole}</p>
                </div>
                <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-[#7c8094]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2.5 w-52 bg-white rounded-2xl border border-[#ECECF4] shadow-xl py-1.5 z-40 animate-fade-in">
                  <div className="px-4 py-2.5 border-b border-[#F1F1F7]">
                    <p className="text-xs font-bold text-[#11121A] truncate">{displayName}</p>
                    <p className="text-[11px] text-[#7c8094] truncate">
                      {user?.email || "admin@evantohub.in"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelect("settings")}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium text-[#36374A] hover:bg-[#F6F5FC] flex items-center gap-2.5"
                  >
                    <UserCircle2 className="w-4 h-4 text-[#5E3CE8]" />
                    Account Settings
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full px-4 py-2.5 text-left text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2.5"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-full border border-[#ECECF4] flex items-center justify-center text-[#3D3F52]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden max-w-[1440px] mx-auto mt-2 bg-white rounded-2xl border border-[#ECECF4] shadow-xl p-3 flex flex-col gap-1 animate-fade-in">
            {[...PRIMARY_NAV, ...MORE_ITEMS].map((item) => {
              const isActive = activePage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#5E3CE8] text-white font-semibold"
                      : "text-[#4B4D5E] hover:bg-[#F6F5FC]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
}

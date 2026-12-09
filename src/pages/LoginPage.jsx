import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, Lock, Mail, AlertCircle, Check } from "lucide-react";
import { loginThunk, clearError } from "../redux/authSlice";
import EvantoHubLogo from "../components/common/EvantoHubLogo";

export default function LoginPage({ onLoginSuccess }) {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loading = status === "loading";
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 4;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginThunk({ email: email.trim(), password }));
    if (loginThunk.fulfilled.match(result) && typeof onLoginSuccess === "function") {
      onLoginSuccess(result.payload);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#F6F6FA] flex items-center justify-center p-4">
      {/* Subtle EvantoHub Purple Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-35"
        style={{
          background: "radial-gradient(circle, rgba(94,60,232,0.34) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(125,92,248,0.32) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center animate-fade-in">
        {/* Brand Logo */}
        <div className="mb-6">
          <EvantoHubLogo size="lg" />
        </div>

        {/* Heading */}
        <div className="text-center mb-7">
          <h1 className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#11121A]">
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-[#7c8094]">
            Sign in with your administrator email and password
          </p>
        </div>

        {/* White Card */}
        <div className="w-full bg-white rounded-[24px] border border-[#ECECF4] shadow-[0_12px_40px_rgba(32,24,72,0.06)] p-7 sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email Field */}
            <div>
              <label
                htmlFor="admin-email"
                className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B5E73] mb-2"
              >
                <span>Email Address</span>
                {isEmailValid && (
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EAF8F0] text-[#168A53]">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    if (error) dispatch(clearError());
                    setEmail(e.target.value);
                  }}
                  placeholder="admin@evantohub.in"
                  autoComplete="email"
                  disabled={loading}
                  className="eh-input pl-10 py-3 bg-[#FAF9FE] focus:bg-white"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="admin-password"
                className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B5E73] mb-2"
              >
                <span>Password</span>
                {isPasswordValid && (
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#EAF8F0] text-[#168A53]">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#989CB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    if (error) dispatch(clearError());
                    setPassword(e.target.value);
                  }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={loading}
                  className="eh-input pl-10 pr-11 py-3 bg-[#FAF9FE] focus:bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#8A8EA4] hover:text-[#5E3CE8] transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] px-3.5 py-2.5 text-xs font-medium text-[#E11D48]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !isEmailValid || !isPasswordValid}
              className="eh-btn-primary w-full py-3.5 text-sm font-bold tracking-wide mt-2"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-xs text-[#989CB0]">
          © 2026 EvantoHub · Workforce &amp; Events Admin Panel
        </p>
      </div>
    </div>
  );
}

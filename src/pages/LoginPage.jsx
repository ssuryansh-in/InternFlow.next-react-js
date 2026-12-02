import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  loginWithPasswordAction,
  signInWithGoogleAction,
  sendPasswordResetOtpAction,
  verifyOtpAndResetPasswordAction,
} from "@/actions/auth.actions";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import {
  GraduationCap,
  Briefcase,
  ShieldCheck,
  KeyRound,
  X,
  Mail,
  Lock,
} from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("STUDENT");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState(null);

  useEffect(() => {
    const err = searchParams.get("error");
    if (err === "google_not_configured") {
      toast.error("Google OAuth is not configured on this server. Please sign in with email and password.");
    } else if (err === "google_auth_failed" || err === "google_token_failed" || err === "google_no_email") {
      toast.error("Google sign-in failed. Please try again.");
    }
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginWithPasswordAction({
        email,
        password,
        expectedRole: selectedRole,
      });

      if (res && !res.success) {
        toast.error(res.message);
        setLoading(false);
        return;
      }

      await refreshUser();
      toast.success(res?.message || "Welcome back! Redirecting...");

      const callbackUrl = searchParams.get("callbackUrl");
      const destination =
        res?.redirectUrl ||
        callbackUrl ||
        (selectedRole === "ADMIN"
          ? "/admin"
          : selectedRole === "SUPERVISOR"
          ? "/supervisor"
          : "/dashboard");

      navigate(destination, { replace: true });
    } catch {
      toast.error("An unexpected error occurred during login.");
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setForgotLoading(true);

    try {
      const res = await sendPasswordResetOtpAction(forgotEmail);
      if (!res.success) {
        toast.error(res.message);
        setForgotLoading(false);
        return;
      }

      toast.success(res.message);
      setOtpSent(true);
      if (res.devOtp) {
        setDevOtpHint(res.devOtp);
      }
    } catch {
      toast.error("Failed to send OTP code.");
    } finally {
      setForgotLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setForgotLoading(true);

    try {
      const res = await verifyOtpAndResetPasswordAction({
        email: forgotEmail,
        otp: otpCode,
        newPassword,
      });

      if (!res.success) {
        toast.error(res.message);
        setForgotLoading(false);
        return;
      }

      toast.success(res.message);
      setShowForgotModal(false);
      setEmail(forgotEmail);
      setPassword("");
      setOtpSent(false);
      setOtpCode("");
      setNewPassword("");
      setDevOtpHint(null);
    } catch {
      toast.error("Failed to reset password.");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-slate-950 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-[420px] bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">
            Welcome back
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Sign in to manage your internships and credits
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Login as
          </label>
          <div className="relative">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
            >
              <option value="STUDENT">Student Portal</option>
              <option value="SUPERVISOR">Supervisor Portal</option>
              <option value="ADMIN">Administrator Portal</option>
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              {selectedRole === "STUDENT" && <GraduationCap className="h-4 w-4" />}
              {selectedRole === "SUPERVISOR" && <Briefcase className="h-4 w-4" />}
              {selectedRole === "ADMIN" && <ShieldCheck className="h-4 w-4" />}
            </div>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotEmail(email);
                  setShowForgotModal(true);
                }}
                className="text-[11px] font-medium text-[#3B7A57] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#3B7A57] hover:bg-[#2e6245] text-white py-2.5 text-xs font-semibold tracking-wide transition shadow-sm disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <span className="relative bg-white dark:bg-slate-900 px-3 text-[11px] text-slate-400 uppercase tracking-wider">
            or
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setGoogleLoading(true);
            signInWithGoogleAction();
          }}
          disabled={googleLoading}
          className="w-full flex items-center justify-center gap-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-750 transition"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.52z"
              fill="#EA4335"
            />
          </svg>
          {googleLoading ? "Connecting..." : "Sign in with Google"}
        </button>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          New to InternFlow?{" "}
          <Link
            to="/register"
            className="text-[#3B7A57] font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>

      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative">
            <button
              onClick={() => {
                setShowForgotModal(false);
                setOtpSent(false);
                setDevOtpHint(null);
              }}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4">
              <div className="h-10 w-10 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-[#3B7A57] flex items-center justify-center mb-2">
                <KeyRound className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Reset your password
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {!otpSent
                  ? "Enter your registered email to receive a 6-digit OTP code."
                  : "Enter the OTP code and your new password."}
              </p>
            </div>

            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Registered Email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="student@institution.edu"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3.5 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={forgotLoading}
                  className="w-full rounded-full bg-[#3B7A57] hover:bg-[#2e6245] text-white py-2.5 text-xs font-semibold transition disabled:opacity-60"
                >
                  {forgotLoading ? "Sending OTP..." : "Send OTP code"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-3.5">
                {devOtpHint && (
                  <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-300">
                    <strong>Demo Notice:</strong> OTP sent!{" "}
                    <code className="font-mono font-bold bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded">
                      {devOtpHint}
                    </code>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    6-digit OTP
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full text-center tracking-widest font-mono text-base font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3B7A57]"
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  </div>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="w-1/3 rounded-full border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="w-2/3 rounded-full bg-[#3B7A57] hover:bg-[#2e6245] text-white py-2.5 text-xs font-semibold transition disabled:opacity-60"
                  >
                    {forgotLoading ? "Resetting..." : "Reset password"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

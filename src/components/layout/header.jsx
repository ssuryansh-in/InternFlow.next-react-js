import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useAuth } from "@/context/AuthContext";
import { LogOut, User as UserIcon } from "lucide-react";

export function Header({ user }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const roleLabel =
    user.role === "ADMIN"
      ? "Administrator"
      : user.role === "SUPERVISOR"
      ? "Supervisor"
      : "Student";

  const handleSignOut = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-4 sm:px-6 backdrop-blur-md transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          InternFlow
        </span>
        <span className="text-slate-300 dark:text-slate-700">/</span>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {roleLabel} Portal
        </span>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#166534] dark:text-emerald-400 font-bold text-xs">
            {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="h-4 w-4" />}
          </div>
          <div className="text-left text-xs leading-tight">
            <p className="font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">{user.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="flex h-9 items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 px-3 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-400 transition"
          title="Sign out of account"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Sign out</span>
        </button>
      </div>
    </header>
  );
}

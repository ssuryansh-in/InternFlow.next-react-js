import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  FileCheck2,
  Clock,
  Award,
  UserCircle,
  ClipboardCheck,
  ShieldAlert,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const studentNavItems = [
  { title: "Student Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Explore Internships", href: "/internships", icon: Briefcase },
  { title: "My Applications", href: "/applications", icon: FileCheck2 },
  { title: "Work Hours Log", href: "/work-hours", icon: Clock },
  { title: "Academic Credits", href: "/credits", icon: Award },
  { title: "Student Profile", href: "/profile", icon: UserCircle },
];

const governanceNavItems = [
  {
    title: "Supervisor Review",
    href: "/supervisor",
    icon: ClipboardCheck,
    roles: ["SUPERVISOR", "ADMIN"],
  },
  {
    title: "Admin Console",
    href: "/admin",
    icon: ShieldAlert,
    roles: ["ADMIN"],
  },
];

export function Sidebar({ userRole = "STUDENT" }) {
  const { pathname } = useLocation();

  return (
    <aside className="hidden w-64 flex-col border-r border-slate-800 bg-[#0F172A] text-slate-200 lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-800/80 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400 ring-1 ring-emerald-500/30">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <Link to="/" className="text-base font-bold tracking-tight text-white">
            Intern<span className="text-emerald-400">Flow</span>
          </Link>
          <p className="text-[11px] text-slate-400">Credit Experience Portal</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Academic Workspace
        </div>
        <nav className="space-y-1">
          {studentNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-500/30"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isActive ? "text-emerald-400" : "text-slate-400"
                  )}
                />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="mb-2 mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Faculty & Supervision
        </div>
        <nav className="space-y-1">
          {governanceNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-500/30"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      isActive ? "text-emerald-400" : "text-slate-400"
                    )}
                  />
                  {item.title}
                </span>
                {userRole === item.roles[0] && (
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    Active
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-900/90 p-3 ring-1 ring-slate-800">
          <p className="text-xs font-medium text-emerald-400">
            Academic Credit Policy
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Only supervisor-verified work hours count toward semester credit conversion.
          </p>
        </div>
      </div>
    </aside>
  );
}

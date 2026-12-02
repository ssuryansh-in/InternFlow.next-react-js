import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

/**
 * Editorial Footer for the public landing page.
 */
export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#0F172A] text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400 ring-1 ring-emerald-500/30">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Intern<span className="text-emerald-400">Flow</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              An academic demonstration platform for managing B.Tech internships,apprenticeship work logs, supervisor evaluations, and automated credit-mapped experiential learning.
            </p>
          </div>

          {/* Portal Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Student Views
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-white">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/internships" className="hover:text-white">
                  Internship Explorer
                </Link>
              </li>
              <li>
                <Link to="/work-hours" className="hover:text-white">
                  Work-Hour Ledger
                </Link>
              </li>
              <li>
                <Link to="/credits" className="hover:text-white">
                  Academic Credit Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Governance & Review
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/supervisor" className="hover:text-white">
                  Supervisor Verification Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white">
                  Administrator Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 InternFlow Academic Platform By Devansh, Harsh, Akshat, Gaurav. </p>
          <p className="mt-2 sm:mt-0">
            B.Tech Full-Stack Demonstration Project
          </p>
        </div>
      </div>
    </footer>
  );
}

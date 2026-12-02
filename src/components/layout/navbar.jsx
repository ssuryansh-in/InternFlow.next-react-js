import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/**
 * Public Navigation Bar for the landing page.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      {/* Subtle Top Academic Institutional Bar */}
      <div className="bg-[#0F172A] px-4 py-1.5 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            NEP-Aligned Academic Credit & Internship Management System
          </span>
          <span className="hidden sm:inline text-slate-400">
            Default Conversion: 30 Verified Hours = 1 Academic Credit
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-sm dark:bg-emerald-600">
            <GraduationCap className="h-5 w-5 text-emerald-400 dark:text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Intern<span className="text-emerald-800 dark:text-emerald-400">Flow</span>
            </span>
            <span className="hidden pl-2 text-xs font-medium text-slate-500 md:inline-block dark:text-slate-400">
              Academic Ledger
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex dark:text-slate-300">
          <a
            href="#features"
            className="transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            Capabilities
          </a>
          <a
            href="#workflow"
            className="transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            Credit Workflow
          </a>
          <a
            href="#statistics"
            className="transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            Benchmarks
          </a>
          <Link
            to="/internships"
            className="transition-colors hover:text-emerald-800 dark:hover:text-emerald-400"
          >
            Browse Opportunities
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button
            asChild
            variant="ghost"
            className="hidden text-slate-700 hover:bg-stone-200/60 sm:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Link to="/login">Sign In</Link>
          </Button>
          <Button
            asChild
            className="bg-[#0F172A] text-white hover:bg-slate-800 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500"
          >
            <Link to="/dashboard" className="flex items-center gap-1.5">
              Open Portal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

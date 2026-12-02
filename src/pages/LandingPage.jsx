import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StatusBadge } from "@/components/ui/status-badge";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />

      <main className="flex-1">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="relative overflow-hidden border-b border-stone-200/80 py-16 sm:py-24 dark:border-slate-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-800/20 bg-emerald-900/5 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Academic Experiential Learning & Credit Ledger
                </div>

                <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12] dark:text-white">
                  Turn verified industry internships into{" "}
                  <span className="text-emerald-800 underline decoration-emerald-600/30 decoration-2 underline-offset-8 dark:text-emerald-400">
                    academic credits.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  InternFlow bridges B.Tech academic departments, industry
                  mentors, and students in one unified platform. Discover vetted
                  internships, log weekly engineering hours, collect supervisor
                  verifications, and automatically compute semester credits.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 bg-[#0F172A] px-6 text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    <Link to="/dashboard" className="flex items-center gap-2">
                      Launch Student Portal
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-12 border-stone-300 bg-white px-6 text-slate-800 hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Link to="/internships">Explore Open Internships</Link>
                  </Button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-stone-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Student Work-Hour Ledger</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Supervisor Log Verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Admin Credit Rate Governance</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4 dark:border-slate-800">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                        Verified Credit Transcript Preview
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                        Aarav Sharma • B.Tech CSE (Sem VI)
                      </h3>
                    </div>
                    <Badge className="bg-[#0F172A] text-white dark:bg-emerald-500/20 dark:text-emerald-300">
                      AY 2025–26
                    </Badge>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#FAF8F5] p-4 border border-stone-200/70 dark:bg-slate-950 dark:border-slate-800">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Active Apprenticeship Placement
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                          Backend Systems Intern — BharatCloud Labs
                        </p>
                      </div>
                      <StatusBadge status="ACCEPTED" />
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-slate-600 dark:text-slate-300">
                          Verified Work Hours: <strong>90 / 120 hrs</strong>
                        </span>
                        <span className="text-emerald-800 font-bold dark:text-emerald-400">
                          3.0 / 4.0 Credits Earned
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                        <div className="h-full w-3/4 rounded-full bg-emerald-700 dark:bg-emerald-500" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Recent Supervisor-Audited Logs
                    </p>
                    <div className="flex items-center justify-between rounded-lg border border-stone-200/70 px-3.5 py-2.5 text-xs dark:border-slate-800">
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          REST API Schema & Prisma Migration
                        </p>
                        <p className="text-slate-500">Logged: 18 hrs • Week 03</p>
                      </div>
                      <StatusBadge status="VERIFIED" />
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-stone-200/70 px-3.5 py-2.5 text-xs dark:border-slate-800">
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          Role-Based Access Control & Unit Tests
                        </p>
                        <p className="text-slate-500">Logged: 12 hrs • Week 04</p>
                      </div>
                      <StatusBadge status="PENDING" />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span>Conversion Rule: 30 Verified Hrs = 1 Credit</span>
                    <span className="font-semibold text-emerald-800 dark:text-emerald-400">
                      Supervisor Rated: 4.8 / 5.0
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STATISTICS BENCHMARK BAR */}
        <section
          id="statistics"
          className="border-b border-stone-200/80 bg-[#0F172A] py-12 text-white dark:border-slate-800"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              <div>
                <p className="font-serif text-3xl font-bold text-emerald-400 sm:text-4xl">
                  30 : 1
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Hours-to-Credit Ratio
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Admin-configurable academic conversion
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-emerald-400 sm:text-4xl">
                  100%
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Supervisor Audited
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Unverified hours never inflate credits
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-emerald-400 sm:text-4xl">
                  3 Roles
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  Unified RBAC Architecture
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Student, Industry Supervisor & Faculty Admin
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-emerald-400 sm:text-4xl">
                  Real-Time
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  SQLite & Prisma 6 Ledger
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Zero mock data—100% database-backed CRUD
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE PLATFORM CAPABILITIES */}
        <section id="features" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                Platform Architecture
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Designed for transparent academic credit governance.
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Every module in InternFlow maps directly to the academic lifecycle
                of a university internship or industrial apprenticeship.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-stone-200/90 bg-white shadow-none transition-all hover:border-emerald-700/40 dark:border-slate-800 dark:bg-slate-900">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <CardTitle className="mt-4 text-lg">
                    Credit-Tagged Internships
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Browse opportunities filtered by domain, mode (Remote, Hybrid,
                  On-site), stipend, and maximum eligible academic credits.
                </CardContent>
              </Card>

              <Card className="border-stone-200/90 bg-white shadow-none transition-all hover:border-emerald-700/40 dark:border-slate-800 dark:bg-slate-900">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <CardTitle className="mt-4 text-lg">
                    Auditable Work-Hour Logs
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Students submit dated work logs describing engineering tasks.
                  Logs remain pending until explicitly verified by a supervisor.
                </CardContent>
              </Card>

              <Card className="border-stone-200/90 bg-white shadow-none transition-all hover:border-emerald-700/40 dark:border-slate-800 dark:bg-slate-900">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <BookOpenCheck className="h-5 w-5" />
                  </div>
                  <CardTitle className="mt-4 text-lg">
                    Automated Credit Engine
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Verified hours are automatically converted into academic
                  credits using the department&apos;s configurable conversion rate.
                </CardContent>
              </Card>

              <Card className="border-stone-200/90 bg-white shadow-none transition-all hover:border-emerald-700/40 dark:border-slate-800 dark:bg-slate-900">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-900/10 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <ClipboardCheck className="h-5 w-5" />
                  </div>
                  <CardTitle className="mt-4 text-lg">
                    Supervisor Evaluations
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Industry supervisors review student logs and record structured
                  performance ratings and qualitative evaluation feedback.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* 4. FOUR-STEP WORKFLOW SECTION */}
        <section
          id="workflow"
          className="border-t border-stone-200/80 bg-[#F3EFEA] py-20 dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                End-to-End Academic Flow
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                How InternFlow maps work to credits
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Explore & Apply",
                  description:
                    "Students browse approved internships by category and submit a single verified application per opportunity.",
                },
                {
                  step: "02",
                  title: "Placement Approval",
                  description:
                    "Placement administrators review student applications and approve candidates for active internships.",
                },
                {
                  step: "03",
                  title: "Log Engineering Hours",
                  description:
                    "Students record dates, hours spent, and technical deliverables in their work-hour ledger.",
                },
                {
                  step: "04",
                  title: "Verify & Award Credits",
                  description:
                    "Supervisors approve valid work logs and submit evaluations, immediately updating earned academic credits.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-xl border border-stone-200/90 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="font-serif text-2xl font-bold text-emerald-800/80 dark:text-emerald-400">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import {
  FileCheck2,
  Building2,
  Calendar,
  ExternalLink,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";

export default function ApplicationsPage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const activeFilter = searchParams.get("status")?.toUpperCase() || "ALL";

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { ok, data } = await apiRequest("/api/applications");
      if (active) {
        setApplications(ok && data?.applications ? data.applications : []);
        setLoading(false);
      }
    }
    if (user?.role === "STUDENT") load();
    return () => {
      active = false;
    };
  }, [user?.role]);

  if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user?.role === "SUPERVISOR") return <Navigate to="/supervisor" replace />;

  const pendingCount = applications.filter((a) => a.status === "PENDING").length;
  const acceptedCount = applications.filter((a) => a.status === "ACCEPTED").length;
  const rejectedCount = applications.filter((a) => a.status === "REJECTED").length;

  const filtered =
    activeFilter === "ALL"
      ? applications
      : applications.filter((a) => a.status === activeFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            Placement Tracker
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-slate-900 dark:text-white">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track your Pending, Accepted, and Rejected internship applications.
          </p>
        </div>

        <Button
          asChild
          className="bg-[#0F172A] text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <Link to="/internships">Browse Internships</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Pending</p>
              <p className="mt-1 font-serif text-3xl font-bold text-amber-700 dark:text-amber-400">
                {pendingCount}
              </p>
            </div>
            <Clock className="h-7 w-7 text-amber-600" />
          </CardContent>
        </Card>

        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Accepted</p>
              <p className="mt-1 font-serif text-3xl font-bold text-emerald-800 dark:text-emerald-400">
                {acceptedCount}
              </p>
            </div>
            <CheckCircle2 className="h-7 w-7 text-emerald-700" />
          </CardContent>
        </Card>

        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs font-medium text-slate-500">Rejected</p>
              <p className="mt-1 font-serif text-3xl font-bold text-rose-700 dark:text-rose-400">
                {rejectedCount}
              </p>
            </div>
            <XCircle className="h-7 w-7 text-rose-600" />
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4 dark:border-slate-800">
        {["ALL", "PENDING", "ACCEPTED", "REJECTED"].map((tab) => (
          <Button
            key={tab}
            asChild
            variant={activeFilter === tab ? "default" : "outline"}
            size="sm"
          >
            <Link to={tab === "ALL" ? "/applications" : `/applications?status=${tab}`}>
              {tab}
            </Link>
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="p-8 text-sm text-slate-500">Loading applications...</div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileCheck2}
          title="No applications found"
          description="Apply to an open internship in the Explorer to track its status here."
          actionLabel="Explore Internships"
          actionHref="/internships"
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <Card
              key={app.id}
              className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900"
            >
              <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <CardTitle className="font-serif text-xl">
                    {app.internship.title}
                  </CardTitle>
                  <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                      <Building2 className="h-3.5 w-3.5 text-emerald-700" />
                      {app.internship.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Applied {formatDate(app.appliedAt)}
                    </span>
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </CardHeader>

              <CardContent className="space-y-3 border-t border-stone-100 pt-4 text-sm dark:border-slate-800">
                <p className="text-slate-600 dark:text-slate-300">
                  {app.coverNote}
                </p>

                {app.adminNotes && (
                  <div className="rounded-lg bg-[#FAF8F5] p-3 text-xs dark:bg-slate-950">
                    <strong>Admin Feedback:</strong> {app.adminNotes}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  {app.resumeUrl ? (
                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:underline dark:text-emerald-400"
                    >
                      Portfolio Link <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span />
                  )}

                  {app.status === "ACCEPTED" && (
                    <Button asChild size="sm" variant="outline">
                      <Link to="/work-hours">Log Work Hours →</Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

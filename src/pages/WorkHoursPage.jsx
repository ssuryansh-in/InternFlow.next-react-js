import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { WorkLogForm } from "@/components/worklogs/worklog-form";

export default function WorkHoursPage() {
  const { user } = useAuth();
  const [workLogs, setWorkLogs] = useState([]);
  const [availableInternships, setAvailableInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadWorkLogs = useCallback(async () => {
    setLoading(true);
    const { ok, data } = await apiRequest("/api/worklogs");
    if (ok && data?.success) {
      setWorkLogs(data.workLogs || []);
      setAvailableInternships(data.internships || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user?.role === "STUDENT") {
      loadWorkLogs();
    }
  }, [user?.role, loadWorkLogs]);

  if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user?.role === "SUPERVISOR") return <Navigate to="/supervisor" replace />;

  const verifiedHours = workLogs
    .filter((log) => log.status === "VERIFIED")
    .reduce((sum, log) => sum + log.hours, 0);

  const pendingHours = workLogs
    .filter((log) => log.status === "PENDING")
    .reduce((sum, log) => sum + log.hours, 0);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
          Internship Timesheet Ledger
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-slate-900 dark:text-white">
          Work Hours & Approval Log
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Submit work logs and track supervisor verification status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs text-slate-500">Verified Hours</p>
              <p className="mt-1 font-serif text-3xl font-bold text-emerald-800 dark:text-emerald-400">
                {verifiedHours} hrs
              </p>
            </div>
            <CheckCircle2 className="h-7 w-7 text-emerald-700" />
          </CardContent>
        </Card>

        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs text-slate-500">Pending Review</p>
              <p className="mt-1 font-serif text-3xl font-bold text-amber-700 dark:text-amber-400">
                {pendingHours} hrs
              </p>
            </div>
            <Clock className="h-7 w-7 text-amber-600" />
          </CardContent>
        </Card>

        <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-xs text-slate-500">Total Logs</p>
              <p className="mt-1 font-serif text-3xl font-bold text-slate-900 dark:text-white">
                {workLogs.length}
              </p>
            </div>
            <AlertCircle className="h-7 w-7 text-slate-400" />
          </CardContent>
        </Card>
      </div>

      {loading ? (
        <div className="p-8 text-sm text-slate-500">Loading work logs...</div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="font-serif text-xl">
                  Log Work Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WorkLogForm
                  internships={availableInternships}
                  onCreated={(newLog) => setWorkLogs((prev) => [newLog, ...prev])}
                />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-8">
            <Card className="border-stone-200/90 bg-white shadow-none dark:border-slate-800 dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="font-serif text-xl">
                  Work Log Approval Table
                </CardTitle>
              </CardHeader>
              <CardContent>
                {workLogs.length === 0 ? (
                  <EmptyState
                    icon={Clock}
                    title="No work logs submitted yet"
                    description="Use the form on the left to submit your first work log."
                  />
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Task & Company</TableHead>
                          <TableHead>Hours</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Supervisor Feedback</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {workLogs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="whitespace-nowrap text-xs">
                              {formatDate(log.date)}
                            </TableCell>
                            <TableCell className="max-w-xs">
                              <p className="font-semibold text-slate-900 dark:text-white">
                                {log.title}
                              </p>
                              <p className="text-xs text-emerald-800 dark:text-emerald-400">
                                {log.internship?.company}
                              </p>
                              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                                {log.description}
                              </p>
                            </TableCell>
                            <TableCell className="font-bold">
                              {log.hours} hrs
                            </TableCell>
                            <TableCell>
                              <StatusBadge status={log.status} />
                            </TableCell>
                            <TableCell className="max-w-[200px] text-xs text-slate-600 dark:text-slate-400">
                              {log.supervisorComment || "Pending review"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

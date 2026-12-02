import { useState } from "react";
import {
  CheckCircle,
  Clock,
  Search,
  FileText,
  AlertCircle,
  Check,
  X,
} from "lucide-react";
import { updateApplicationStatusAction } from "@/actions/application.actions";
import { verifyWorkLogAction } from "@/actions/worklog.actions";

export function SupervisorWorkspace({
  initialApplications = [],
  applications: propApplications,
  initialWorkLogs = [],
  workLogs: propWorkLogs,
  students = [],
}) {
  const [activeTab, setActiveTab] = useState("APPLICATIONS");
  const [applications, setApplications] = useState(
    propApplications || initialApplications
  );
  const [workLogs, setWorkLogs] = useState(
    propWorkLogs || initialWorkLogs
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [logFilter, setLogFilter] = useState("ALL");
  const [processingId, setProcessingId] = useState(null);
  const [remarksInput, setRemarksInput] = useState({});
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      (app.student?.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.student?.email || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.internship?.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.internship?.company || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || app.status.toUpperCase() === statusFilter.toUpperCase();
    return matchesSearch && matchesStatus;
  });

  const filteredLogs = workLogs.filter((log) => {
    const matchesSearch =
      (log.student?.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.internship?.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.tasks || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      logFilter === "ALL" || log.status.toUpperCase() === logFilter.toUpperCase();
    return matchesSearch && matchesFilter;
  });

  const handleApplicationStatus = async (applicationId, newStatus) => {
    setProcessingId(applicationId);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await updateApplicationStatusAction({
        applicationId,
        status: newStatus,
      });

      if (!res.success) {
        setError(res.error ?? "Failed to update application status.");
        return;
      }

      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId ? { ...app, status: newStatus } : app
        )
      );
      setSuccessMessage(`Application ${newStatus.toLowerCase()} successfully.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleWorkLogVerification = async (logId, newStatus) => {
    setProcessingId(logId);
    setError(null);
    setSuccessMessage(null);

    const remarks = remarksInput[logId] || "";

    try {
      const res = await verifyWorkLogAction({
        workLogId: logId,
        status: newStatus,
        supervisorComment: remarks,
      });

      if (!res.success) {
        setError(res.error ?? "Failed to verify work log.");
        return;
      }

      setWorkLogs((prev) =>
        prev.map((log) =>
          log.id === logId
            ? {
                ...log,
                status: newStatus,
                supervisorComment: remarks || log.supervisorComment,
                supervisorRemarks: remarks || log.supervisorRemarks,
                verifiedAt: new Date(),
              }
            : log
        )
      );
      setSuccessMessage(`Timesheet log marked as ${newStatus.toLowerCase()}.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Supervisor Workspace
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Review and govern student applications, verify work logs, and ensure NEP 2020 credit compliance.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab("APPLICATIONS")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "APPLICATIONS"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Applications ({applications.filter((a) => a.status === "PENDING").length})
          </button>
          <button
            onClick={() => setActiveTab("TIMESHEETS")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "TIMESHEETS"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Timesheets ({workLogs.filter((w) => w.status === "PENDING").length})
          </button>
          <button
            onClick={() => setActiveTab("STUDENTS")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === "STUDENTS"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Students ({students.length})
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 flex items-center gap-3 text-red-700 dark:text-red-400 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-sm">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>{successMessage}</span>
          <button onClick={() => setSuccessMessage(null)} className="ml-auto text-emerald-500 hover:text-emerald-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeTab === "APPLICATIONS" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by student, company, or internship title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending Review</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
              <FileText className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-60" />
              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
                No applications found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                When students apply for published internships, their requests will appear here for verification.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredApplications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white text-base">
                        {app.student?.name || "Student Applicant"}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          app.status === "ACCEPTED"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                            : app.status === "REJECTED"
                            ? "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                        }`}
                      >
                        {app.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Applied for:{" "}
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {app.internship?.title || "Internship"}
                      </span>{" "}
                      at{" "}
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {app.internship?.company || "Company"}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
                      {app.student?.email && <span>Email: {app.student.email}</span>}
                      {app.student?.institution && <span>College: {app.student.institution}</span>}
                      {app.internship?.maxCredits && (
                        <span>Credits: {app.internship.maxCredits} NEP</span>
                      )}
                      <span>
                        Date:{" "}
                        {app.appliedAt
                          ? new Date(app.appliedAt).toLocaleDateString()
                          : app.createdAt
                          ? new Date(app.createdAt).toLocaleDateString()
                          : "Recently"}
                      </span>
                    </div>

                    {app.coverNote && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 mt-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          Cover Note:
                        </span>{" "}
                        {app.coverNote}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    {app.status === "PENDING" ? (
                      <>
                        <button
                          disabled={processingId === app.id}
                          onClick={() => handleApplicationStatus(app.id, "ACCEPTED")}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Accept
                        </button>
                        <button
                          disabled={processingId === app.id}
                          onClick={() => handleApplicationStatus(app.id, "REJECTED")}
                          className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      </>
                    ) : (
                      <button
                        disabled={processingId === app.id}
                        onClick={() =>
                          handleApplicationStatus(
                            app.id,
                            app.status === "ACCEPTED" ? "REJECTED" : "ACCEPTED"
                          )
                        }
                        className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 transition-all disabled:opacity-50"
                      >
                        Change to {app.status === "ACCEPTED" ? "Reject" : "Accept"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "TIMESHEETS" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search timesheets by student, task, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <select
              value={logFilter}
              onChange={(e) => setLogFilter(e.target.value)}
              className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending Verification</option>
              <option value="VERIFIED">Verified</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8">
              <Clock className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-60" />
              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
                No timesheet logs found
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Student daily work submissions will appear here for credit hours verification.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredLogs.map((log) => {
                const hours = log.hoursWorked ?? log.hours ?? 0;
                const logTitle = log.title || log.tasks || log.description || "Daily Work Log";
                const remarks = log.supervisorComment || log.supervisorRemarks;

                return (
                  <div
                    key={log.id}
                    className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-slate-900 dark:text-white text-base">
                            {logTitle}
                          </h4>
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                              log.status === "VERIFIED"
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                                : log.status === "REJECTED"
                                ? "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800"
                                : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                            }`}
                          >
                            {log.status}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {log.student?.name || "Student"} &bull; {log.internship?.title || "Internship"} ({log.internship?.company || "Company"})
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          {hours} hours
                        </span>
                        <span className="text-xs text-slate-400">
                          {log.date ? new Date(log.date).toLocaleDateString() : ""}
                        </span>
                      </div>
                    </div>

                    {(log.description || log.learningNotes || log.tasks || remarks) && (
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-sm border border-slate-100 dark:border-slate-800 space-y-1.5">
                        {log.description && (
                          <p className="text-slate-700 dark:text-slate-300 text-xs">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              Description:{" "}
                            </span>
                            {log.description}
                          </p>
                        )}
                        {log.tasks && log.tasks !== log.description && (
                          <p className="text-slate-700 dark:text-slate-300 text-xs">
                            <span className="font-semibold text-slate-900 dark:text-white">
                              Tasks:{" "}
                            </span>
                            {log.tasks}
                          </p>
                        )}
                        {log.learningNotes && (
                          <p className="text-slate-600 dark:text-slate-400 text-xs">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              Learning:{" "}
                            </span>
                            {log.learningNotes}
                          </p>
                        )}
                        {remarks && (
                          <p className="text-indigo-600 dark:text-indigo-400 text-xs pt-1 border-t border-slate-200 dark:border-slate-700">
                            <span className="font-semibold">Supervisor Remarks: </span>
                            {remarks}
                          </p>
                        )}
                      </div>
                    )}

                    {log.status === "PENDING" && (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Optional remarks (e.g. Approved for NEP credit mapping)..."
                          value={remarksInput[log.id] || ""}
                          onChange={(e) =>
                            setRemarksInput((prev) => ({
                              ...prev,
                              [log.id]: e.target.value,
                            }))
                          }
                          className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            disabled={processingId === log.id}
                            onClick={() => handleWorkLogVerification(log.id, "VERIFIED")}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1 disabled:opacity-50"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Verify
                          </button>
                          <button
                            disabled={processingId === log.id}
                            onClick={() => handleWorkLogVerification(log.id, "REJECTED")}
                            className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1 disabled:opacity-50"
                          >
                            <X className="w-3.5 h-3.5" />
                            Reject
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === "STUDENTS" && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
            Registered Student Mentees
          </h3>
          {students.length === 0 ? (
            <p className="text-sm text-slate-500">No students registered yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1.5"
                >
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">
                    {student.name || "Student"}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{student.email}</p>
                  {student.institution && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      College: {student.institution}
                    </p>
                  )}
                  {(student.branch || student.department) && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Dept: {student.branch || student.department}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SupervisorWorkspace;

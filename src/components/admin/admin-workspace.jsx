import { useState } from "react";
import {
  Briefcase,
  Users,
  FileCheck,
  PlusCircle,
  Trash2,
  CheckCircle,
  XCircle,
  Building,
  Sparkles,
  Settings,
} from "lucide-react";
import { createInternshipAction, deleteInternshipAction } from "@/actions/internship.actions";
import { updateApplicationStatusAction } from "@/actions/application.actions";
import { updateCreditConversionRate } from "@/actions/settings.actions";

export function AdminWorkspace({
  internships: initialInternships,
  applications: initialApplications,
  students,
  creditRate: initialRate,
}) {
  const [internships, setInternships] = useState(initialInternships);
  const [applications, setApplications] = useState(initialApplications);
  const [creditRate, setCreditRate] = useState(initialRate);

  const [activeTab, setActiveTab] = useState("internships");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Software Engineering");
  const [department, setDepartment] = useState("Computer Science");
  const [mode, setMode] = useState("REMOTE");
  const [duration, setDuration] = useState("3 Months");
  const [stipend, setStipend] = useState("₹15,000/month");
  const [maxCredits, setMaxCredits] = useState("4");
  const [requirements, setRequirements] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleCreateInternship = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const res = await createInternshipAction({
        title,
        company,
        location,
        category,
        department,
        mode,
        duration,
        stipend,
        maxCredits: Number(maxCredits) || 4,
        requirements,
        description,
        deadline,
      });

      if (res.success && res.internship) {
        setInternships([res.internship, ...internships]);
        setMessage("Internship listing created successfully.");
        setShowCreateModal(false);
        setTitle("");
        setCompany("");
        setLocation("");
        setDescription("");
        setRequirements("");
      } else {
        setError(res.error || res.message || "Failed to create internship.");
      }
    } catch {
      setError("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteInternship = async (id) => {
    if (!confirm("Are you sure you want to delete this internship?")) return;

    try {
      const res = await deleteInternshipAction(id);
      if (res.success) {
        setInternships(internships.filter((item) => item.id !== id));
        setMessage(res.message || "Internship removed.");
      } else {
        setError(res.error || res.message || "Failed to delete internship.");
      }
    } catch {
      setError("Failed to delete.");
    }
  };

  const handleUpdateStatus = async (applicationId, status) => {
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const res = await updateApplicationStatusAction({
        applicationId,
        status,
      });

      if (!res.success) {
        setError(res.error || "Failed to update application status.");
      } else {
        setApplications((prev) =>
          prev.map((app) => (app.id === applicationId ? { ...app, status } : app))
        );
        setMessage(res.message || "Status updated successfully.");
      }
    } catch {
      setError("An error occurred while updating application status.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateCreditRate = async (newRate) => {
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const res = await updateCreditConversionRate(newRate);
      if (res.success) {
        setCreditRate(newRate);
        setMessage("NEP-2020 Credit Conversion Rate updated.");
      } else {
        setError(res.error || "Failed to update credit conversion rate.");
      }
    } catch {
      setError("Failed to update credit conversion rate.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {message && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 text-sm border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
          <span>{message}</span>
          <button onClick={() => setMessage(null)} className="font-bold ml-4">✕</button>
        </div>
      )}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 text-sm border border-rose-200 dark:border-rose-800 flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-bold ml-4">✕</button>
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab("internships")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === "internships"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          <Briefcase className="h-4 w-4" />
          Internships ({internships.length})
        </button>

        <button
          onClick={() => setActiveTab("applications")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === "applications"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          <FileCheck className="h-4 w-4" />
          Applications ({applications.length})
        </button>

        <button
          onClick={() => setActiveTab("students")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === "students"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          <Users className="h-4 w-4" />
          Enrolled Students ({students.length})
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
            activeTab === "settings"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          <Settings className="h-4 w-4" />
          Academic Credit Rules
        </button>
      </div>

      {activeTab === "internships" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              Active Institutional Listings
            </h2>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition"
            >
              <PlusCircle className="h-4 w-4" />
              Post New Internship
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internships.map((internship) => (
              <div
                key={internship.id}
                className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                        {internship.mode}
                      </span>
                      <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 mt-2">
                        {internship.title}
                      </h3>
                      <p className="text-xs text-zinc-500 flex items-center gap-1 mt-0.5">
                        <Building className="h-3 w-3" />
                        {internship.company} • {internship.location || "Remote"}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteInternship(internship.id)}
                      className="text-zinc-400 hover:text-rose-600 p-1"
                      title="Delete Internship"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 line-clamp-3">
                    {internship.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                  <span>{internship.stipend || "Unpaid"}</span>
                  <span className="font-semibold text-purple-600 dark:text-purple-400">
                    {internship.maxCredits} Academic Credits
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "applications" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Student Internship Applications
          </h2>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            {applications.length === 0 ? (
              <p className="p-8 text-center text-sm text-zinc-400">No applications received yet.</p>
            ) : (
              applications.map((app) => (
                <div key={app.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                      {app.student.name || "Student"} ({app.student.email})
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Applied for <strong className="text-zinc-700 dark:text-zinc-300">{app.internship.title}</strong> at {app.internship.company}
                    </p>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Submitted on {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        app.status === "ACCEPTED"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : app.status === "REJECTED"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {app.status}
                    </span>

                    {app.status === "PENDING" && (
                      <div className="flex items-center gap-1.5">
                        <button
                          disabled={isSubmitting}
                          onClick={() => handleUpdateStatus(app.id, "ACCEPTED")}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium"
                        >
                          <CheckCircle className="h-3 w-3" /> Accept
                        </button>
                        <button
                          disabled={isSubmitting}
                          onClick={() => handleUpdateStatus(app.id, "REJECTED")}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium"
                        >
                          <XCircle className="h-3 w-3" /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === "students" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Registered Students
          </h2>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
            {students.map((student) => (
              <div key={student.id} className="p-4 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 flex items-center justify-center font-bold text-xs">
                    {student.name ? student.name[0].toUpperCase() : "S"}
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{student.name || "Student"}</p>
                    <p className="text-xs text-zinc-500">{student.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-medium">
                    {student.branch || "Engineering"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "settings" && (
        <div className="max-w-xl p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
          <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-bold text-base">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h3>Credit Framework Parameters</h3>
          </div>
          <p className="text-xs text-zinc-500">
            Configure institutional conversion metrics aligned with National Education Policy standards.
          </p>

          <div className="space-y-3 pt-2">
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
              Hours Required per Academic Credit
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="10"
                max="100"
                value={creditRate}
                onChange={(e) => setCreditRate(Number(e.target.value))}
                className="w-32 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
              />
              <button
                disabled={isSubmitting}
                onClick={() => handleUpdateCreditRate(creditRate)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold"
              >
                Save Conversion Rate
              </button>
            </div>
            <p className="text-[11px] text-zinc-400">
              National standard is typically 30–40 logged and supervisor-verified hours per 1 credit.
            </p>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 w-full max-w-2xl my-8 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
                Post Institutional Internship
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-zinc-400 hover:text-zinc-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateInternship} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold">Job Role</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Software Developer Intern"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Company/Organization</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Google India"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Software Engineering"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Department</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Computer Science & Engineering"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Mode</label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  >
                    <option value="REMOTE">REMOTE</option>
                    <option value="HYBRID">HYBRID</option>
                    <option value="ONSITE">ONSITE</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold">Duration</label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="3 Months"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Stipend</label>
                  <input
                    type="text"
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    placeholder="₹20,000/month"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Max Academic Credits</label>
                  <input
                    type="number"
                    value={maxCredits}
                    onChange={(e) => setMaxCredits(e.target.value)}
                    min="1"
                    max="12"
                    className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold">Job Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Jalandhar, India"
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Deadline</label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Requirements (comma-separated)</label>
                <input
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="React, Vite, Node.js, SQL, DSA"
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Role Description & Learning Outcomes</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe internship scope and academic work expectations..."
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-500 hover:text-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                >
                  {isSubmitting ? "Posting..." : "Publish Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

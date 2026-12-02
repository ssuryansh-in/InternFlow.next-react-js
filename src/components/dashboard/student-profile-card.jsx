import { useState } from "react";
import {
  User as UserIcon,
  GraduationCap,
  BookOpen,
  Building2,
  Award,
  CheckCircle2,
  Edit3,
  Loader2,
  AlertCircle,
  Save,
  X,
} from "lucide-react";
import { updateStudentAcademicProfileAction } from "@/actions/profile.actions";
import { formatSemesterToYear } from "@/lib/academic-utils";

export function StudentProfileCard({ user, initialUser, onSaved }) {
  const effectiveUser = user || initialUser || { id: "" };
  const isProfileIncomplete = !effectiveUser.rollNumber || !effectiveUser.branch;

  const [isEditing, setIsEditing] = useState(isProfileIncomplete);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const initialAcademicYear =
    typeof effectiveUser.academicYear === "string"
      ? effectiveUser.academicYear
      : formatSemesterToYear(
          typeof effectiveUser.academicYear === "number"
            ? effectiveUser.academicYear
            : effectiveUser.semester
        );

  const [formData, setFormData] = useState({
    name: effectiveUser.name || "",
    rollNumber: effectiveUser.rollNumber || "",
    branch: effectiveUser.branch || "",
    academicYear: initialAcademicYear,
    college: effectiveUser.college || effectiveUser.institution || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await updateStudentAcademicProfileAction({
        name: formData.name.trim(),
        rollNumber: formData.rollNumber.trim(),
        branch: formData.branch.trim(),
        academicYear: formData.academicYear.trim(),
        college: formData.college.trim(),
      });

      if (!res.success) {
        setErrorMessage(res.error || "Failed to update profile. Please try again.");
      } else {
        if (res.user) {
          setFormData({
            name: res.user.name || "",
            rollNumber: res.user.rollNumber || "",
            branch: res.user.branch || "",
            academicYear: res.user.academicYear || "3rd Year",
            college: res.user.college || res.user.institution || "",
          });
        }
        setSuccessMessage("Academic Profile Saved Successfully");
        setIsEditing(false);
        if (onSaved) onSaved(res.user);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setErrorMessage(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-7 shadow-sm transition">
      {successMessage && (
        <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
            {successMessage}
          </span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
          <span className="text-sm font-medium text-rose-800 dark:text-rose-200">
            {errorMessage}
          </span>
        </div>
      )}

      {!isEditing ? (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                  {formData.name || effectiveUser.name || "Student Profile"}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3 h-3" /> Verified Student
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Roll No:{" "}
                <span className="font-mono font-medium text-neutral-800 dark:text-neutral-200">
                  {formData.rollNumber || effectiveUser.rollNumber || "Not Set"}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSuccessMessage(null);
                setErrorMessage(null);
                setIsEditing(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition shadow-sm"
            >
              <Edit3 className="w-4 h-4" />
              Update Academic Profile
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                Branch
              </span>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {formData.branch || effectiveUser.branch || "—"}
              </p>
            </div>

            <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                Standing
              </span>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {formData.academicYear || "3rd Year"}
              </p>
            </div>

            <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Building2 className="w-3.5 h-3.5 text-emerald-500" />
                College
              </span>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {formData.college || "—"}
              </p>
            </div>

            <div className="p-3.5 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl border border-neutral-100 dark:border-neutral-800">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                Earned Credits
              </span>
              <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                {effectiveUser.earnedCredits ?? 0} Credits
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                {isProfileIncomplete ? "Complete Your Academic Profile" : "Update Academic Profile"}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Fill in your academic credentials for credit tracking and faculty evaluation.
              </p>
            </div>

            {!isProfileIncomplete && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition text-neutral-900 dark:text-neutral-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Registration Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  placeholder="12418524"
                  className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Branch/Department <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  placeholder="Computer Science"
                  className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Academic Year
                </label>
                <select
                  value={formData.academicYear}
                  onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition text-neutral-900 dark:text-neutral-100"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="Final Year">Final Year</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  University
                </label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="Lovely Professional University"
                  className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none transition text-neutral-900 dark:text-neutral-100"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              {!isProfileIncomplete && (
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition"
                >
                  Cancel
                </button>
              )}

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 active:scale-95 transition shadow-sm"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Academic Profile
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default StudentProfileCard;

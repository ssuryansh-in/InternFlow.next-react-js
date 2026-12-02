import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { calculateCredits } from "@/lib/utils";
import { Award, CheckCircle2, Clock, Star, Calculator, ShieldCheck } from "lucide-react";

export default function CreditsPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { ok, data: res } = await apiRequest("/api/credits");
      if (active && ok && res?.success) {
        setData(res);
      }
      if (active) setLoading(false);
    }
    if (user?.role === "STUDENT") load();
    return () => {
      active = false;
    };
  }, [user?.role]);

  if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user?.role === "SUPERVISOR") return <Navigate to="/supervisor" replace />;

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading academic credits...</div>;
  }

  const workLogs = data?.workLogs || [];
  const evaluations = data?.evaluations || [];
  const hoursPerCredit = data?.hoursPerCredit ?? 30;
  const acceptedApplications = data?.acceptedApplications || [];

  const verifiedHours = workLogs
    .filter((log) => log.status === "VERIFIED")
    .reduce((sum, log) => sum + log.hours, 0);

  const pendingHours = workLogs
    .filter((log) => log.status === "PENDING")
    .reduce((sum, log) => sum + log.hours, 0);

  const earnedCredits = calculateCredits(verifiedHours, hoursPerCredit);

  const targetMaxCredits =
    acceptedApplications.reduce(
      (sum, app) => sum + (app.internship?.maxCredits || 0),
      0
    ) || 4;

  const targetHours = targetMaxCredits * hoursPerCredit;
  const progressPercentage = Math.min(
    100,
    Math.round((verifiedHours / targetHours) * 100)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Academic Credit Mapping & Evaluations
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Automatic academic demonstration credit computation based on supervisor-verified work hours.
        </p>
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/30">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              <Calculator className="h-4 w-4" />
              Credit Conversion Formula (Demonstration)
            </div>
            <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
              {hoursPerCredit} Verified Work Hours = 1 Academic Credit
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Only logs marked as <strong>VERIFIED</strong> by an industry supervisor are counted toward academic credit calculation.
            </p>
          </div>
          <div className="rounded-lg bg-white px-5 py-3 text-center shadow-xs dark:bg-slate-900">
            <span className="text-xs text-slate-500">Current Formula Output</span>
            <p className="text-2xl font-bold text-emerald-800 dark:text-emerald-400">
              {verifiedHours} hrs ÷ {hoursPerCredit} = {earnedCredits} Credits
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            Verified Hours
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {verifiedHours} hrs
          </p>
          <p className="mt-1 text-xs text-slate-500">Approved by Supervisor</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase">
            <Clock className="h-4 w-4 text-amber-600" />
            Unverified/Pending Hours
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {pendingHours} hrs
          </p>
          <p className="mt-1 text-xs text-slate-500">Your learning is excluded until verified</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase">
            <Award className="h-4 w-4 text-emerald-700" />
            Demonstration Credits Earned
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-800 dark:text-emerald-400">
            {earnedCredits} / {targetMaxCredits}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {progressPercentage}% toward max mapped credits
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-900 dark:text-white">
            Semester Credit Goal Progress ({verifiedHours} of {targetHours} verified hours)
          </span>
          <span className="font-bold text-emerald-800 dark:text-emerald-400">
            {progressPercentage}%
          </span>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-700 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Complete {Math.max(0, targetHours - verifiedHours)} more verified work hours to reach the full {targetMaxCredits} credit milestone.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-800 dark:text-emerald-400" />
          <h2 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
            Supervisor Performance Evaluations
          </h2>
        </div>

        {evaluations.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No formal supervisor evaluation submitted yet. Evaluations submitted by Supervisor will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {evaluations.map((ev) => (
              <div
                key={ev.id}
                className="rounded-lg border border-slate-200 p-5 dark:border-slate-800"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {ev.internship.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Evaluated by {ev.supervisor?.name || ev.supervisor?.email || "Supervisor"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {ev.rating} / 5
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-md bg-slate-50 p-3 text-center text-xs dark:bg-slate-800/50">
                  <div>
                    <span className="block text-slate-500">Technical</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {ev.technicalSkills}/5
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500">Punctuality</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {ev.punctuality}/5
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500">Communication</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {ev.communication}/5
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  &ldquo;{ev.overallFeedback}&rdquo;
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="text-slate-500">Credit Recommendation:</span>
                  <span
                    className={
                      ev.recommendation !== "NEEDS_IMPROVEMENT"
                        ? "font-semibold text-emerald-700 dark:text-emerald-400"
                        : "font-semibold text-rose-600"
                    }
                  >
                    {ev.recommendation.replaceAll("_", " ")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle, ShieldCheck } from "lucide-react";

/**
 * Displays a consistent, color-coded badge for Application and WorkLog statuses.
 */
export function StatusBadge({ status, className }) {
  const normalized = (status || "PENDING").toUpperCase();

  if (normalized === "ACCEPTED" || normalized === "VERIFIED" || normalized === "APPROVED") {
    return (
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
          className
        )}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {normalized === "ACCEPTED" ? "Accepted" : "Verified"}
      </Badge>
    );
  }

  if (normalized === "REJECTED") {
    return (
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 border-rose-600/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
          className
        )}
      >
        <XCircle className="h-3.5 w-3.5" />
        Rejected
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 border-amber-600/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
        className
      )}
    >
      <Clock className="h-3.5 w-3.5" />
      Pending Review
    </Badge>
  );
}

/**
 * Displays a badge for user roles (STUDENT, SUPERVISOR, ADMIN).
 */
export function RoleBadge({ role }) {
  const normalized = (role || "STUDENT").toUpperCase();
  return (
    <Badge
      variant="outline"
      className="gap-1 border-slate-300 bg-slate-100 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      <ShieldCheck className="h-3 w-3 text-emerald-700 dark:text-emerald-400" />
      {normalized}
    </Badge>
  );
}

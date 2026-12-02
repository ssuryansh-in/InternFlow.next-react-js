import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a Date or ISO date string into a readable format (e.g., "15 Apr 2025")
 */
export function formatDate(date) {
  if (!date) return "N/A";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

/**
 * NEP 2020 Credit Calculation:
 * 1 Academic Credit = 30 verified hours of experiential internship work
 */
export function calculateCredits(hours, hoursPerCredit = 30) {
  if (!hours || hours <= 0) return 0;
  return Number((hours / hoursPerCredit).toFixed(1));
}

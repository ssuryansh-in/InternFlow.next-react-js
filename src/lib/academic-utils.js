export function formatSemesterToYear(sem) {
  if (!sem) return "3rd Year";
  if (sem === 1 || sem === 2) return "1st Year";
  if (sem === 3 || sem === 4) return "2nd Year";
  if (sem === 5 || sem === 6) return "3rd Year";
  if (sem >= 7) return "4th Year";
  return `${sem}th Semester`;
}

export function parseAcademicYearToSemester(val) {
  if (typeof val === "number") return val;
  if (!val) return 5;
  const str = String(val).toLowerCase();
  if (str.includes("1st") || str === "1") return 1;
  if (str.includes("2nd") || str === "2") return 3;
  if (str.includes("3rd") || str === "3") return 5;
  if (str.includes("4th") || str.includes("final") || str === "4") return 7;
  const digits = parseInt(str.replace(/\D/g, ""), 10);
  return Number.isNaN(digits) ? 5 : digits;
}

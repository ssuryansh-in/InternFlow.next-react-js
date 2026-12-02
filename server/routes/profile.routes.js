import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth } from "../lib/auth.js";

const router = Router();

function formatSemesterToYear(sem) {
  if (!sem) return "3rd Year";
  if (sem === 1 || sem === 2) return "1st Year";
  if (sem === 3 || sem === 4) return "2nd Year";
  if (sem === 5 || sem === 6) return "3rd Year";
  if (sem >= 7) return "4th Year";
  return `${sem}th Semester`;
}

function parseAcademicYearToSemester(val) {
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

router.get("/", requireAuth, async (req, res) => {
  if (req.user.role !== "STUDENT") {
    return res.status(403).json({ success: false, error: "Only students have academic profiles." });
  }

  try {
    const dbUser = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        rollNumber: true,
        branch: true,
        semester: true,
        institution: true,
      },
    });

    if (!dbUser) {
      return res.status(404).json({ success: false, error: "User not found." });
    }

    const acceptedApplications = await prisma.application.findMany({
      where: { studentId: req.user.id, status: "ACCEPTED" },
      include: { internship: { select: { maxCredits: true } } },
    });

    const earnedCredits = acceptedApplications.reduce(
      (acc, app) => acc + (app.internship?.maxCredits ?? 0),
      0
    );

    return res.json({
      success: true,
      user: {
        id: dbUser.id,
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        rollNumber: dbUser.rollNumber,
        branch: dbUser.branch,
        academicYear: formatSemesterToYear(dbUser.semester),
        college: dbUser.institution,
        institution: dbUser.institution,
        earnedCredits,
      },
    });
  } catch (error) {
    console.error("GET /api/profile error:", error);
    return res.status(500).json({ success: false, error: "Failed to load profile." });
  }
});

router.put("/", requireAuth, async (req, res) => {
  if (req.user.role !== "STUDENT") {
    return res.status(403).json({ success: false, error: "Only students can update academic profiles." });
  }

  const data = req.body || {};

  if (!data.rollNumber?.trim()) {
    return res.status(400).json({ success: false, error: "Roll number is required." });
  }

  if (!data.branch?.trim()) {
    return res.status(400).json({ success: false, error: "Branch / Department is required." });
  }

  const semesterNumber = parseAcademicYearToSemester(data.academicYear);
  const collegeName = (data.college ?? data.institution ?? "").trim();

  try {
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(data.name?.trim() ? { name: data.name.trim() } : {}),
        rollNumber: data.rollNumber.trim(),
        branch: data.branch.trim(),
        semester: semesterNumber,
        institution: collegeName || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        rollNumber: true,
        branch: true,
        semester: true,
        institution: true,
      },
    });

    const acceptedApplications = await prisma.application.findMany({
      where: { studentId: req.user.id, status: "ACCEPTED" },
      include: { internship: { select: { maxCredits: true } } },
    });

    const earnedCredits = acceptedApplications.reduce(
      (acc, app) => acc + (app.internship?.maxCredits ?? 0),
      0
    );

    return res.json({
      success: true,
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        rollNumber: updated.rollNumber,
        branch: updated.branch,
        academicYear: formatSemesterToYear(updated.semester),
        college: updated.institution,
        institution: updated.institution,
        earnedCredits,
      },
    });
  } catch (error) {
    console.error("PUT /api/profile error:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to save profile. Please try again.",
    });
  }
});

export default router;

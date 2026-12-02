import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole(["SUPERVISOR", "ADMIN"]), async (_req, res) => {
  try {
    const [applications, workLogs, students] = await Promise.all([
      prisma.application.findMany({
        include: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
              institution: true,
              branch: true,
              semester: true,
              rollNumber: true,
            },
          },
          internship: true,
        },
        orderBy: { appliedAt: "desc" },
      }),
      prisma.workLog.findMany({
        include: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
              institution: true,
              branch: true,
            },
          },
          internship: true,
        },
        orderBy: { date: "desc" },
      }),
      prisma.user.findMany({
        where: { role: "STUDENT" },
        select: {
          id: true,
          name: true,
          email: true,
          institution: true,
          branch: true,
          semester: true,
          rollNumber: true,
        },
        orderBy: { name: "asc" },
      }),
    ]);

    return res.json({ success: true, applications, workLogs, students });
  } catch (error) {
    console.error("GET /api/supervisor error:", error);
    return res.status(500).json({ success: false, message: "Failed to load supervisor workspace." });
  }
});

router.post("/evaluations", requireAuth, requireRole(["SUPERVISOR", "ADMIN"]), async (req, res) => {
  try {
    const input = req.body || {};

    if (!input.studentId) {
      return res.status(400).json({ success: false, error: "Student selection is required." });
    }

    let resolvedInternshipId = input.internshipId;
    if (!resolvedInternshipId) {
      const activeApp = await prisma.application.findFirst({
        where: { studentId: input.studentId, status: "ACCEPTED" },
        select: { internshipId: true },
      });
      resolvedInternshipId = activeApp?.internshipId;
    }

    if (!resolvedInternshipId) {
      const anyApp = await prisma.application.findFirst({
        where: { studentId: input.studentId },
        select: { internshipId: true },
      });
      resolvedInternshipId = anyApp?.internshipId;
    }

    if (!resolvedInternshipId) {
      return res.status(400).json({
        success: false,
        error: "No associated internship found for the selected student.",
      });
    }

    const feedbackText =
      input.feedback ||
      input.comments ||
      input.strengths ||
      "Student completed assigned tasks and demonstrated satisfactory performance.";

    const evaluation = await prisma.evaluation.create({
      data: {
        supervisorId: req.user.id,
        studentId: input.studentId,
        internshipId: resolvedInternshipId,
        rating: input.rating ? Number(input.rating) : undefined,
        technicalSkills: input.technicalScore ? Number(input.technicalScore) : undefined,
        communication: input.communication ? Number(input.communication) : undefined,
        overallFeedback: feedbackText,
        recommendation: input.recommendation || undefined,
      },
    });

    return res.status(201).json({
      success: true,
      data: evaluation,
      message: "Performance evaluation recorded successfully.",
    });
  } catch (error) {
    console.error("POST /api/supervisor/evaluations error:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to record evaluation.",
    });
  }
});

export default router;

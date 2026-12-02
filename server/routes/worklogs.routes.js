import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole(["STUDENT"]), async (req, res) => {
  try {
    const workLogs = await prisma.workLog.findMany({
      where: { studentId: req.user.id },
      include: {
        internship: { select: { title: true, company: true } },
      },
      orderBy: { date: "desc" },
    });

    const acceptedApps = await prisma.application.findMany({
      where: { studentId: req.user.id, status: "ACCEPTED" },
      include: {
        internship: { select: { id: true, title: true, company: true } },
      },
    });

    let availableInternships = acceptedApps.map((a) => a.internship);

    if (availableInternships.length === 0) {
      availableInternships = await prisma.internship.findMany({
        where: { status: "OPEN" },
        select: { id: true, title: true, company: true },
      });
    }

    return res.json({
      success: true,
      workLogs,
      internships: availableInternships,
    });
  } catch (error) {
    console.error("GET /api/worklogs error:", error);
    return res.status(500).json({ success: false, message: "Failed to load work logs." });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "STUDENT") {
      return res.status(403).json({
        success: false,
        message: "Only students can log work hours.",
        error: "Only students can log work hours.",
      });
    }

    const data = req.body || {};
    let resolvedInternshipId = data.internshipId;

    if (!resolvedInternshipId) {
      const activeApp = await prisma.application.findFirst({
        where: { studentId: req.user.id, status: "ACCEPTED" },
        select: { internshipId: true },
      });
      resolvedInternshipId = activeApp?.internshipId;
    }

    if (!resolvedInternshipId) {
      const anyApp = await prisma.application.findFirst({
        where: { studentId: req.user.id },
        select: { internshipId: true },
      });
      resolvedInternshipId = anyApp?.internshipId;
    }

    if (!resolvedInternshipId) {
      const openInternship = await prisma.internship.findFirst({
        where: { status: "OPEN" },
        select: { id: true },
      });
      resolvedInternshipId = openInternship?.id;
    }

    if (!resolvedInternshipId) {
      return res.status(400).json({
        success: false,
        message: "No active internship found to attach this work log to.",
        error: "No active internship found to attach this work log to.",
      });
    }

    let fullDescription = (data.description || "").trim();
    const additionalNotes = [];

    if (data.skillsLearned && typeof data.skillsLearned === "string" && data.skillsLearned.trim()) {
      additionalNotes.push(`Skills: ${data.skillsLearned.trim()}`);
    }
    if (data.challenges && typeof data.challenges === "string" && data.challenges.trim()) {
      additionalNotes.push(`Challenges: ${data.challenges.trim()}`);
    }

    if (additionalNotes.length > 0) {
      fullDescription = fullDescription
        ? `${fullDescription}\n\n${additionalNotes.join("\n")}`
        : additionalNotes.join("\n");
    }

    const log = await prisma.workLog.create({
      data: {
        studentId: req.user.id,
        internshipId: resolvedInternshipId,
        date: new Date(data.date),
        hours: Number(data.hours),
        title: data.title?.trim() || "Work Log Entry",
        description: fullDescription || "Timesheet entry",
        status: "PENDING",
      },
      include: {
        internship: { select: { title: true, company: true } },
      },
    });

    return res.status(201).json({
      success: true,
      message: "Work hours logged successfully.",
      log,
    });
  } catch (error) {
    console.error("POST /api/worklogs error:", error);
    const msg = error instanceof Error ? error.message : "Failed to create work log entry.";
    return res.status(500).json({ success: false, message: msg, error: msg });
  }
});

router.patch("/:id/verify", requireAuth, requireRole(["SUPERVISOR", "ADMIN"]), async (req, res) => {
  try {
    const logId = req.params.id;
    const { status, comment, supervisorComment } = req.body || {};

    if (!logId) {
      return res.status(400).json({
        success: false,
        message: "Work log ID is required.",
        error: "Work log ID is required.",
      });
    }

    const targetStatus = status === "REJECTED" ? "REJECTED" : "VERIFIED";
    const resolvedComment = (supervisorComment ?? comment ?? "").trim() || null;

    const updated = await prisma.workLog.update({
      where: { id: logId },
      data: {
        status: targetStatus,
        verifiedBy: req.user.id,
        verifiedAt: new Date(),
        supervisorComment: resolvedComment,
      },
    });

    return res.json({
      success: true,
      message: `Work log marked as ${targetStatus}.`,
      log: updated,
    });
  } catch (error) {
    console.error("PATCH /api/worklogs/:id/verify error:", error);
    const msg = error instanceof Error ? error.message : "Failed to verify timesheet log.";
    return res.status(500).json({ success: false, message: msg, error: msg });
  }
});

export default router;

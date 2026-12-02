import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();
const VALID_STATUSES = new Set(["PENDING", "ACCEPTED", "REJECTED"]);

router.get("/", requireAuth, requireRole(["STUDENT"]), async (req, res) => {
  try {
    const applications = await prisma.application.findMany({
      where: { studentId: req.user.id },
      include: { internship: true },
      orderBy: { appliedAt: "desc" },
    });

    return res.json({ success: true, applications });
  } catch (error) {
    console.error("GET /api/applications error:", error);
    return res.status(500).json({ success: false, message: "Failed to load applications." });
  }
});

router.post("/", requireAuth, async (req, res) => {
  if (req.user.role !== "STUDENT") {
    const msg = "Only students are eligible to apply for internships.";
    return res.status(403).json({ success: false, error: msg, message: msg });
  }

  const { internshipId, coverNote, resumeUrl } = req.body || {};

  if (!internshipId) {
    const msg = "Internship ID is required.";
    return res.status(400).json({ success: false, error: msg, message: msg });
  }

  try {
    const internship = await prisma.internship.findUnique({
      where: { id: internshipId },
    });

    if (!internship) {
      const msg = "Internship opportunity not found.";
      return res.status(404).json({ success: false, error: msg, message: msg });
    }

    const existing = await prisma.application.findFirst({
      where: {
        internshipId,
        studentId: req.user.id,
      },
    });

    if (existing) {
      const msg = "You have already applied for this internship.";
      return res.status(409).json({ success: false, error: msg, message: msg });
    }

    const application = await prisma.application.create({
      data: {
        internshipId,
        studentId: req.user.id,
        status: "PENDING",
        coverNote: coverNote?.trim() || null,
        resumeUrl: resumeUrl?.trim() || null,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      applicationId: application.id,
      data: application,
    });
  } catch (error) {
    console.error("POST /api/applications error:", error);
    const errorMsg = error instanceof Error ? error.message : "Failed to submit application.";
    return res.status(500).json({ success: false, error: errorMsg, message: errorMsg });
  }
});

router.patch("/:id/status", requireAuth, requireRole(["SUPERVISOR", "ADMIN"]), async (req, res) => {
  const applicationId = req.params.id;
  const { status, notes } = req.body || {};

  if (!VALID_STATUSES.has(status)) {
    const msg = `Invalid status: ${status}`;
    return res.status(400).json({ success: false, error: msg, message: msg });
  }

  try {
    const existing = await prisma.application.findUnique({
      where: { id: applicationId },
      include: { internship: true, student: true },
    });

    if (!existing) {
      const msg = "Application record not found.";
      return res.status(404).json({ success: false, error: msg, message: msg });
    }

    await prisma.application.update({
      where: { id: applicationId },
      data: {
        status,
        ...(notes?.trim() ? { adminNotes: notes.trim() } : {}),
      },
    });

    return res.json({
      success: true,
      message: `Application status updated to ${status}.`,
      applicationId,
    });
  } catch (error) {
    console.error("PATCH /api/applications/:id/status error:", error);
    const errorMsg = error instanceof Error ? error.message : "Failed to update application status.";
    return res.status(500).json({ success: false, error: errorMsg, message: errorMsg });
  }
});

export default router;

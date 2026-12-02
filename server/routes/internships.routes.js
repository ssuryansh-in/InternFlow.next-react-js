import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();
const VALID_MODES = new Set(["REMOTE", "HYBRID", "ONSITE"]);

router.get("/", requireAuth, async (req, res) => {
  try {
    const query = String(req.query.q || "").trim();
    const modeFilter = String(req.query.mode || "ALL").toUpperCase();

    const internships = await prisma.internship.findMany({
      where: {
        AND: [
          query
            ? {
                OR: [
                  { title: { contains: query } },
                  { company: { contains: query } },
                  { department: { contains: query } },
                  { description: { contains: query } },
                ],
              }
            : {},
          modeFilter !== "ALL" && VALID_MODES.has(modeFilter)
            ? { mode: modeFilter }
            : {},
        ],
      },
      include: {
        applications: {
          where: { studentId: req.user.id },
          select: { id: true, status: true },
        },
        _count: {
          select: { applications: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ success: true, internships });
  } catch (error) {
    console.error("GET /api/internships error:", error);
    return res.status(500).json({ success: false, message: "Failed to load internships." });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const internship = await prisma.internship.findUnique({
      where: { id: req.params.id },
      include: {
        applications: {
          where: { studentId: req.user.id },
        },
      },
    });

    if (!internship) {
      return res.status(404).json({ success: false, message: "Internship not found." });
    }

    return res.json({ success: true, internship });
  } catch (error) {
    console.error("GET /api/internships/:id error:", error);
    return res.status(500).json({ success: false, message: "Failed to load internship details." });
  }
});

router.post("/", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const data = req.body || {};

    if (!data.title?.trim() || !data.company?.trim() || !data.description?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields (Title, Company, and Description).",
      });
    }

    const parsedDeadline = data.deadline
      ? new Date(data.deadline)
      : new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);

    const internship = await prisma.internship.create({
      data: {
        title: data.title.trim(),
        company: data.company.trim(),
        category: data.category?.trim() || "Engineering",
        department: data.department?.trim() || "Technology",
        location: data.location?.trim() || "Remote",
        mode: VALID_MODES.has(data.mode) ? data.mode : "REMOTE",
        stipend: data.stipend?.trim() || "Unpaid",
        duration: data.duration?.trim() || "3 Months",
        maxCredits: Number(data.maxCredits) || 4,
        deadline: parsedDeadline,
        requirements: data.requirements?.trim() || "Good communication and technical fundamentals.",
        description: data.description.trim(),
        status: "OPEN",
        createdById: req.user.id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Internship posted successfully! It is now live for students to apply.",
      internship,
    });
  } catch (error) {
    console.error("POST /api/internships error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to publish internship. Please check the inputs and try again.",
    });
  }
});

router.delete("/:id", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    await prisma.internship.delete({
      where: { id: req.params.id },
    });

    return res.json({ success: true, message: "Internship listing removed." });
  } catch (error) {
    console.error("DELETE /api/internships/:id error:", error);
    return res.status(500).json({ success: false, message: "Failed to delete internship." });
  }
});

export default router;

import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole(["STUDENT"]), async (req, res) => {
  try {
    const userId = req.user.id;
    const [workLogs, evaluations, creditSetting, acceptedApplications] =
      await Promise.all([
        prisma.workLog.findMany({
          where: { studentId: userId },
          include: { internship: true },
          orderBy: { date: "desc" },
        }),
        prisma.evaluation.findMany({
          where: { studentId: userId },
          include: {
            internship: true,
            supervisor: { select: { name: true, email: true } },
          },
          orderBy: { id: "desc" },
        }),
        prisma.creditSetting.findUnique({
          where: { id: "default-rate" },
        }),
        prisma.application.findMany({
          where: { studentId: userId, status: "ACCEPTED" },
          include: { internship: true },
        }),
      ]);

    return res.json({
      success: true,
      workLogs,
      evaluations,
      hoursPerCredit: creditSetting?.hoursPerCredit ?? 30,
      acceptedApplications,
    });
  } catch (error) {
    console.error("GET /api/credits error:", error);
    return res.status(500).json({ success: false, message: "Failed to load credits data." });
  }
});

export default router;

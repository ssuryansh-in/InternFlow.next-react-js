import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole(["STUDENT"]), async (req, res) => {
  try {
    const userId = req.user.id;
    const [currentUser, applications, workLogs, evaluations, creditSetting] =
      await Promise.all([
        prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            name: true,
            email: true,
            rollNumber: true,
            branch: true,
            semester: true,
            institution: true,
          },
        }),
        prisma.application.findMany({
          where: { studentId: userId },
          include: { internship: true },
          orderBy: { appliedAt: "desc" },
        }),
        prisma.workLog.findMany({
          where: { studentId: userId },
          orderBy: { date: "desc" },
        }),
        prisma.evaluation.findMany({
          where: { studentId: userId },
          orderBy: { id: "desc" },
        }),
        prisma.creditSetting.findUnique({
          where: { id: "default-rate" },
        }),
      ]);

    const hoursPerCredit = creditSetting?.hoursPerCredit ?? 30;
    const totalVerifiedHours = workLogs
      .filter((log) => log.status === "VERIFIED")
      .reduce((sum, log) => sum + log.hours, 0);

    const earnedCredits = Math.floor(totalVerifiedHours / hoursPerCredit);

    return res.json({
      success: true,
      currentUser: currentUser ? { ...currentUser, earnedCredits } : null,
      applications,
      workLogs,
      evaluations,
      hoursPerCredit,
    });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return res.status(500).json({ success: false, message: "Failed to load dashboard data." });
  }
});

export default router;

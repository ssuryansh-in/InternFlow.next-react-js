import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAuth, requireRole } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, requireRole(["ADMIN"]), async (_req, res) => {
  try {
    const [internships, applications, students, creditSetting] = await Promise.all([
      prisma.internship.findMany({
        orderBy: { createdAt: "desc" },
      }),
      prisma.application.findMany({
        include: {
          student: {
            select: {
              id: true,
              name: true,
              email: true,
              branch: true,
              institution: true,
              rollNumber: true,
            },
          },
          internship: true,
        },
        orderBy: { appliedAt: "desc" },
      }),
      prisma.user.findMany({
        where: { role: "STUDENT" },
        select: {
          id: true,
          name: true,
          email: true,
          branch: true,
          institution: true,
          rollNumber: true,
          semester: true,
        },
        orderBy: { name: "asc" },
      }),
      prisma.creditSetting.findUnique({
        where: { id: "default-rate" },
      }),
    ]);

    return res.json({
      success: true,
      internships,
      applications,
      students,
      creditRate: creditSetting?.hoursPerCredit ?? 30,
    });
  } catch (error) {
    console.error("GET /api/admin error:", error);
    return res.status(500).json({ success: false, message: "Failed to load admin data." });
  }
});

router.put("/settings/credit-rate", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const parsedHours = Number(req.body?.hoursPerCredit);
    if (Number.isNaN(parsedHours) || parsedHours < 5 || parsedHours > 120) {
      return res.status(400).json({
        success: false,
        error: "Hours per credit must be a number between 5 and 120.",
      });
    }

    await prisma.creditSetting.upsert({
      where: { id: "default-rate" },
      update: { hoursPerCredit: parsedHours },
      create: {
        id: "default-rate",
        hoursPerCredit: parsedHours,
      },
    });

    return res.json({
      success: true,
      message: `Credit conversion rate updated: ${parsedHours} verified hours = 1 credit.`,
    });
  } catch (error) {
    console.error("PUT /api/admin/settings/credit-rate error:", error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to update credit conversion rate.",
    });
  }
});

export default router;

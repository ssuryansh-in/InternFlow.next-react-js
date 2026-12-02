import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

import authRoutes from "./routes/auth.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import internshipsRoutes from "./routes/internships.routes.js";
import applicationsRoutes from "./routes/applications.routes.js";
import worklogsRoutes from "./routes/worklogs.routes.js";
import creditsRoutes from "./routes/credits.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import supervisorRoutes from "./routes/supervisor.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/internships", internshipsRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/worklogs", worklogsRoutes);
app.use("/api/credits", creditsRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/supervisor", supervisorRoutes);
app.use("/api/admin", adminRoutes);

const distDir = path.resolve(__dirname, "../dist");
if (process.env.NODE_ENV === "production" && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get("/{*path}", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`InternFlow API server running on http://localhost:${PORT}`);
});

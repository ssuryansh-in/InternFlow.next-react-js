import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import VerifyRequestPage from "@/pages/VerifyRequestPage";
import DashboardPage from "@/pages/DashboardPage";
import InternshipsPage from "@/pages/InternshipsPage";
import InternshipDetailPage from "@/pages/InternshipDetailPage";
import ApplicationsPage from "@/pages/ApplicationsPage";
import WorkHoursPage from "@/pages/WorkHoursPage";
import CreditsPage from "@/pages/CreditsPage";
import ProfilePage from "@/pages/ProfilePage";
import SupervisorPage from "@/pages/SupervisorPage";
import AdminPage from "@/pages/AdminPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-request" element={<VerifyRequestPage />} />

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/internships" element={<InternshipsPage />} />
        <Route path="/internships/:id" element={<InternshipDetailPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/work-hours" element={<WorkHoursPage />} />
        <Route path="/credits" element={<CreditsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/supervisor" element={<SupervisorPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

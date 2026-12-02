import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export function DashboardLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] dark:bg-slate-950 flex items-center justify-center text-xs text-slate-500">
        Loading workspace...
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={`/login?callbackUrl=${encodeURIComponent(location.pathname)}`}
        replace
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-slate-950 flex flex-col md:flex-row text-slate-900 dark:text-slate-100">
      <Sidebar userRole={user.role} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          user={{
            id: user.id,
            name: user.name || "Student",
            email: user.email || "",
            role: user.role,
          }}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

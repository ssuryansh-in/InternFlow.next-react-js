import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import { AdminWorkspace } from "@/components/admin/admin-workspace";

export default function AdminPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { ok, data: res } = await apiRequest("/api/admin");
      if (active && ok && res?.success) {
        setData(res);
      }
      if (active) setLoading(false);
    }
    if (user?.role === "ADMIN") {
      load();
    }
    return () => {
      active = false;
    };
  }, [user?.role]);

  if (user?.role === "SUPERVISOR") return <Navigate to="/supervisor" replace />;
  if (user?.role === "STUDENT") return <Navigate to="/dashboard" replace />;
  if (user?.role !== "ADMIN") return <Navigate to="/login" replace />;

  return (
    <div className="space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Admin Portal
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage system configurations, internships, and compliance.
        </p>
      </div>

      {loading || !data ? (
        <div className="p-8 text-sm text-muted-foreground">Loading admin workspace...</div>
      ) : (
        <AdminWorkspace
          internships={data.internships}
          applications={data.applications}
          students={data.students}
          creditRate={data.creditRate}
        />
      )}
    </div>
  );
}

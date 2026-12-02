import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import SupervisorWorkspace from "@/components/supervisor/supervisor-workspace";

export default function SupervisorPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { ok, data: res } = await apiRequest("/api/supervisor");
      if (active && ok && res?.success) {
        setData(res);
      }
      if (active) setLoading(false);
    }
    if (user?.role === "SUPERVISOR" || user?.role === "ADMIN") {
      load();
    }
    return () => {
      active = false;
    };
  }, [user?.role]);

  if (user?.role !== "SUPERVISOR" && user?.role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  if (loading || !data) {
    return <div className="p-8 text-sm text-slate-500">Loading supervisor workspace...</div>;
  }

  return (
    <SupervisorWorkspace
      initialApplications={data.applications}
      applications={data.applications}
      initialWorkLogs={data.workLogs}
      workLogs={data.workLogs}
      students={data.students}
    />
  );
}

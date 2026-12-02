import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/api";
import ProfileForm from "@/components/profile/profile-form";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    const { ok, data } = await apiRequest("/api/profile");
    if (ok && data?.user) {
      setProfileData(data.user);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user?.role === "STUDENT") {
      loadProfile();
    }
  }, [user?.role, loadProfile]);

  if (user?.role === "ADMIN") return <Navigate to="/admin" replace />;
  if (user?.role === "SUPERVISOR") return <Navigate to="/supervisor" replace />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Academic Profile
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Manage your student credentials, Credit tracker and academic verification details.
        </p>
      </div>

      {loading || !profileData ? (
        <div className="p-8 text-sm text-neutral-500">Loading academic profile...</div>
      ) : (
        <ProfileForm
          user={profileData}
          onSaved={(updatedUser) => {
            setProfileData(updatedUser);
            refreshUser();
          }}
        />
      )}
    </div>
  );
}

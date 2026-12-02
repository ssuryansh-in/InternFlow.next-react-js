import { apiRequest } from "@/lib/api";

export async function registerUserAction(data) {
  const { data: res } = await apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res;
}

export async function loginWithPasswordAction(data) {
  const { data: res } = await apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res;
}

export async function sendPasswordResetOtpAction(email) {
  const { data: res } = await apiRequest("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
  return res;
}

export async function verifyOtpAndResetPasswordAction(data) {
  const { data: res } = await apiRequest("/api/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res;
}

export function signInWithGoogleAction() {
  window.location.href = "/api/auth/google";
}

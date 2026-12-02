import { apiRequest } from "@/lib/api";

export async function createInternshipAction(data) {
  const { data: res } = await apiRequest("/api/internships", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res;
}

export async function deleteInternshipAction(id) {
  const { data: res } = await apiRequest(`/api/internships/${id}`, {
    method: "DELETE",
  });
  return res;
}

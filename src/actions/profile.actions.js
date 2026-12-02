import { apiRequest } from "@/lib/api";

export async function updateStudentAcademicProfileAction(data) {
  const { data: res } = await apiRequest("/api/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res;
}

export async function updateStudentProfile(formDataOrInput) {
  if (formDataOrInput instanceof FormData) {
    const input = {
      name: formDataOrInput.get("name") || undefined,
      rollNumber: formDataOrInput.get("rollNumber") || "",
      branch: formDataOrInput.get("branch") || "",
      academicYear: formDataOrInput.get("academicYear") || undefined,
      college:
        formDataOrInput.get("college") ||
        formDataOrInput.get("institution") ||
        undefined,
      institution:
        formDataOrInput.get("institution") ||
        formDataOrInput.get("college") ||
        undefined,
    };
    return updateStudentAcademicProfileAction(input);
  }
  return updateStudentAcademicProfileAction(formDataOrInput);
}

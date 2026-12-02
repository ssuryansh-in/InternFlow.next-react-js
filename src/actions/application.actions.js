import { apiRequest } from "@/lib/api";

export async function applyForInternshipAction(idOrData, coverNoteParam) {
  const payload =
    typeof idOrData === "object" && idOrData !== null
      ? idOrData
      : { internshipId: idOrData, coverNote: coverNoteParam };

  const { data: res } = await apiRequest("/api/applications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return res;
}

export async function applyToInternship(idOrData, coverNote) {
  return applyForInternshipAction(idOrData, coverNote);
}

export async function updateApplicationStatusAction(idOrData, statusParam, notesParam) {
  let applicationId;
  let status;
  let notes;

  if (typeof idOrData === "object" && idOrData !== null) {
    applicationId = idOrData.applicationId;
    status = idOrData.status;
    notes = idOrData.notes;
  } else {
    applicationId = idOrData;
    status = statusParam;
    notes = notesParam;
  }

  const { data: res } = await apiRequest(`/api/applications/${applicationId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, notes }),
  });
  return res;
}

export async function updateApplicationStatus(idOrData, statusParam, notesParam) {
  return updateApplicationStatusAction(idOrData, statusParam, notesParam);
}

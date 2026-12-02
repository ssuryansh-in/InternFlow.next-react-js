import { apiRequest } from "@/lib/api";

export async function createWorkLogAction(data) {
  const { data: res } = await apiRequest("/api/worklogs", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res;
}

export async function verifyWorkLogAction(arg1, arg2, arg3) {
  let logId;
  let status;
  let supervisorComment;

  if (typeof arg1 === "object" && arg1 !== null) {
    logId = arg1.logId || arg1.id || arg1.workLogId || "";
    status = arg1.status === "REJECTED" ? "REJECTED" : "VERIFIED";
    supervisorComment = arg1.comment || arg1.supervisorComment || "";
  } else {
    logId = String(arg1 || "");
    status = arg2 === "REJECTED" ? "REJECTED" : "VERIFIED";
    supervisorComment = arg3 || "";
  }

  const { data: res } = await apiRequest(`/api/worklogs/${logId}/verify`, {
    method: "PATCH",
    body: JSON.stringify({ status, supervisorComment }),
  });
  return res;
}

export const createWorkLog = createWorkLogAction;
export const verifyWorkLog = verifyWorkLogAction;

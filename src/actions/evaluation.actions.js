import { apiRequest } from "@/lib/api";

export async function submitEvaluation(input) {
  const { data: res } = await apiRequest("/api/supervisor/evaluations", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return res;
}

export const submitEvaluationAction = submitEvaluation;

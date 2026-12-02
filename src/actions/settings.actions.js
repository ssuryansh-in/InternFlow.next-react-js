import { apiRequest } from "@/lib/api";

export async function updateCreditConversionRate(hoursPerCredit) {
  const { data: res } = await apiRequest("/api/admin/settings/credit-rate", {
    method: "PUT",
    body: JSON.stringify({ hoursPerCredit }),
  });
  return res;
}

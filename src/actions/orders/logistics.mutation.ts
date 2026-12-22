import { apiClient } from "@/lib/api-client";
import type { LogisticsAgreement } from "@/types/orders.types";
import { mutationOptions } from "@tanstack/react-query";

export const confirmLogisticsAgreementMutation = mutationOptions({
  mutationKey: ["confirmLogisticsAgreement"],
  mutationFn: (orderId: string) =>
    apiClient<LogisticsAgreement>(
      `/v1/orders/${encodeURIComponent(orderId)}/logistics/confirm`,
      { method: "POST" },
    ),
  onSuccess: (data, orderId, _onMutateResult, context) => {
    context.client.setQueryData(["logisticsAgreement", orderId], data);
    void context.client.invalidateQueries({
      queryKey: ["orderDetail", orderId],
    });
    void context.client.invalidateQueries({ queryKey: ["orders"] });
  },
});

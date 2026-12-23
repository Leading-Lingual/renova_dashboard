import { apiClient } from "@/lib/api-client";
import { queryOptions } from "@tanstack/react-query";
import { GetOrdersResponse, LogisticsAgreement, Order, OrderStatus } from "@/types/orders.types";

export interface GetOrdersParams {
  role?: "BUYER" | "SELLER";
  view?: "ALL" | "IN_PROGRESS" | "COMPLETED";
  q?: string;
  status?: OrderStatus;
  from?: string;
  to?: string;
  sort?: string;
  limit?: number;
  cursor?: string;
}

export const getOrdersQuery = (params: GetOrdersParams = {}) =>
  queryOptions({
    queryKey: ["orders", params],
    // refetchInterval: 30 * 1000,
    queryFn: () => {
      const searchParams = new URLSearchParams();

      if (params.limit) {
        searchParams.set("limit", String(params.limit));
      }

      if (params.cursor) {
        searchParams.set("cursor", params.cursor);
      }

      if (params.role) {
        searchParams.set("role", params.role);
      }

      if (params.view) {
        searchParams.set("view", params.view);
      }

      if (params.q) {
        searchParams.set("q", params.q);
      }

      if (params.status) {
        searchParams.set("status", params.status);
      }

      if (params.from) {
        searchParams.set("from", params.from);
      }

      if (params.to) {
        searchParams.set("to", params.to);
      }

      if (params.sort) {
        searchParams.set("sort", params.sort);
      }

      const queryString = searchParams.toString();

      return apiClient<GetOrdersResponse>(`/v1/orders?${queryString}`);
    },
  });

export const getOrderDetailQuery = (orderId: string) =>
  queryOptions({
    queryKey: ["orderDetail", orderId],
    queryFn: () => apiClient<Order>(`/v1/orders/${orderId}`),
    enabled: !!orderId,
  });

export const getLogisticsAgreementQuery = (orderId: string) =>
  queryOptions({
    queryKey: ["logisticsAgreement", orderId],
    queryFn: ({ signal }) =>
      apiClient<LogisticsAgreement>(
        `/v1/orders/${encodeURIComponent(orderId)}/logistics`,
        { signal },
      ),
    enabled: !!orderId,
  });

export interface LogisticsItemStatus {
  canVerifyReceipt: boolean;
  [key: string]: unknown;
}

export const getLogisticsItemQuery = (orderId: string, itemId: string) =>
  queryOptions({
    queryKey: ["logisticsItem", orderId, itemId],
    queryFn: ({ signal }) =>
      apiClient<LogisticsItemStatus>(
        `/v1/orders/${encodeURIComponent(orderId)}/logistics/items/${encodeURIComponent(itemId)}`,
        { signal },
      ),
    enabled: Boolean(orderId && itemId),
    staleTime: 0,
    refetchOnMount: "always" as const,
  });

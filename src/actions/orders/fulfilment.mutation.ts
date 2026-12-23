import { mutationOptions } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { Order } from "@/types/orders.types";

export interface SellerHandoverReport {
  kind: "SELLER_HANDOVER";
  handedOver: boolean;
  materialMatches?: boolean;
  quantityKg: number;
  recipient: "BUYER" | "AUTHORIZED_REPRESENTATIVE" | "NOBODY";
  accurate: boolean;
  notes?: string;
}

export interface BuyerVerificationReport {
  kind: "BUYER_VERIFICATION";
  received: boolean;
  materialMatches?: boolean;
  quantityKg: number;
  condition?: "GOOD" | "FAIR" | "POOR" | "CONTAMINATED" | "DAMAGED";
  notes?: string;
}

function createSubmission(report: SellerHandoverReport | BuyerVerificationReport, images: File[]) {
  const body = new FormData();
  body.set("report", JSON.stringify(report));
  images.forEach((image) => body.append("images", image));
  return body;
}

export const submitSellerHandoverMutation = mutationOptions({
  mutationKey: ["sellerHandover"],
  mutationFn: ({ orderId, report, images }: { orderId: string; report: SellerHandoverReport; images: File[] }) =>
    apiClient<Order>(`/v1/orders/${encodeURIComponent(orderId)}/handover`, {
      method: "POST",
      body: createSubmission(report, images),
    }),
});

export const submitBuyerVerificationMutation = mutationOptions({
  mutationKey: ["buyerVerification"],
  mutationFn: ({ orderId, report, images }: { orderId: string; report: BuyerVerificationReport; images: File[] }) =>
    apiClient<Order>(`/v1/orders/${encodeURIComponent(orderId)}/verify`, {
      method: "POST",
      body: createSubmission(report, images),
    }),
});

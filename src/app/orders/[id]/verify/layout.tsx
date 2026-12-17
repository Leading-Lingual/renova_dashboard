import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order verification",
  description: "Verify delivered materials or confirm order fulfillment.",
};

export default function OrderVerificationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

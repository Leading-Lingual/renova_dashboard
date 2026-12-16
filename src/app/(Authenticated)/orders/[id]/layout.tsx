import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order details",
  description: "Review order status, items, and fulfillment details on Renova.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


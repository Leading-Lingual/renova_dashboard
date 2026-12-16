import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders",
  description: "Track your Renova purchases, sales, and order status.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


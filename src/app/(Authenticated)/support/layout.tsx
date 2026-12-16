import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with your Renova account, orders, and recycling activities.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


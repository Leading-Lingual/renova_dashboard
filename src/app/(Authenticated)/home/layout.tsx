import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Review your Renova activity, environmental impact, listings, and purchases.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


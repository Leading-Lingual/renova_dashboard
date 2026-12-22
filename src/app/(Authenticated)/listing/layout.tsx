import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My listings",
  description: "Create and manage your recyclable material listings on Renova.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


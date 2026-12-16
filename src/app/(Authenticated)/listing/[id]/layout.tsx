import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Listing details",
  description: "View details and manage a recyclable material listing on Renova.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace item",
  description: "View recyclable material details and purchase information on Renova.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account settings",
  description: "View and update your Renova profile, identity, and account settings.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


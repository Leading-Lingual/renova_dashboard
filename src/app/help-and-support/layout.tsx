import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help and support",
  description: "Find answers and support for using Renova's recycling marketplace and services.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


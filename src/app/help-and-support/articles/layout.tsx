import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help articles",
  description: "Read guides and articles about using Renova.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


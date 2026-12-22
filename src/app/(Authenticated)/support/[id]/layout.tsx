import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support request",
  description: "View updates and details for your Renova support request.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


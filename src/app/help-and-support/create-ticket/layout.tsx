import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a support ticket",
  description: "Send a question or issue to Renova support.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


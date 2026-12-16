import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify your identity",
  description: "Submit identity details to verify your Renova account.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


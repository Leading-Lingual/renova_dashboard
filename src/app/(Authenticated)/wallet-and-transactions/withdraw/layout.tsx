import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Withdraw funds",
  description: "Request a withdrawal from your Renova wallet.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


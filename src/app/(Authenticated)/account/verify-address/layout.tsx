import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify your address",
  description: "Verify your address to complete your Renova account profile.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


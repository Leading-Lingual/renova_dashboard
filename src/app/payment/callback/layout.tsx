import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verifying payment",
  description: "Confirm your payment and view your Renova order.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


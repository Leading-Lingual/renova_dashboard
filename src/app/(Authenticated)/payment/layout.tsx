import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment",
  description: "Choose a payment method to complete your Renova order.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


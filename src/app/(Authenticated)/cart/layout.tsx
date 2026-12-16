import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping cart",
  description: "Review recyclable materials in your Renova cart before checkout.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


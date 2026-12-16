import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recyclables marketplace",
  description: "Browse recyclable materials available to buy from the Renova marketplace.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a listing",
  description: "List recyclable materials on Renova and connect with interested buyers.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


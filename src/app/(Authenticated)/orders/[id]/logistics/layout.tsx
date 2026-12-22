import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coordinate Logistics",
  description: "Review order contacts and confirm pickup or delivery arrangements with the other party.",
};

export default function LogisticsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

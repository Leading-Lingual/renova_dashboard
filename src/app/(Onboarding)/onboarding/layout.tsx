import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Set up your account",
  description: "Complete your Renova profile and choose the activities that fit your account.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


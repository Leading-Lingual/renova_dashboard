import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help article",
  description: "Read an article from the Renova help center.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


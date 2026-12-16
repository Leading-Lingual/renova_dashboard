import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a Renova account to buy or sell recyclable materials and take part in a circular economy.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


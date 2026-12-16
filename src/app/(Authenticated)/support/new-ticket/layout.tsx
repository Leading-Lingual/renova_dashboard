import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact support",
  description: "Submit a support request to the Renova customer care team.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wallet and transactions",
  description: "Review your Renova wallet balance, withdrawals, and transaction history.",
};

export default function RouteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}


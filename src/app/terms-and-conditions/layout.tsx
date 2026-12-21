import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms that apply when using Renova Africa.",
};

export default function TermsAndConditionsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

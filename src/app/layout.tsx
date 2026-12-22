import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Providers from "./Provider";

const satoshi = localFont({
  src: "./fonts/Satoshi-Regular.otf",
  variable: "--font-satoshi",
});

export const metadata: Metadata = {
  title: {
    default: "Renova - Recycle for a better future",
    template: "%s - Renova",
  },
  description:
    "Renova connects people and businesses to recycling, reusable materials, and a more sustainable future across Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col overflow-hidden h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

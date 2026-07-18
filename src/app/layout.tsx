import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Atmosphere from "@/components/Atmosphere";
import ProCursor from "@/components/ProCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HOLDB20",
  description:
    "Help the community reach the final trading volume goal to unlock the Community Reward.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-fg font-sans selection:bg-base-blue/30 selection:text-fg">
        <Atmosphere />
        <ProCursor />
        {children}
      </body>
    </html>
  );
}

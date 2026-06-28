import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { CampaignProvider } from "../context/CampaignContext";
import { DashboardProvider } from "../context/DashboardContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roster",
  description: "AI Operating System for Influencer Agencies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <CampaignProvider>
          <DashboardProvider>
            {children}
          </DashboardProvider>
        </CampaignProvider>
      </body>
    </html>
  );
}
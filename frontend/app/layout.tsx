import type { Metadata } from "next";
import SiteLayout from "../main_page/site-layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio and selected projects",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body><SiteLayout>{children}</SiteLayout></body>
    </html>
  );
}

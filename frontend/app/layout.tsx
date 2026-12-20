import type { Metadata } from "next";
import SiteLayout from "../main_page/site-layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bam ♡ Portfolio",
  description: "A little corner for Bam's creative work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body><SiteLayout>{children}</SiteLayout></body>
    </html>
  );
}

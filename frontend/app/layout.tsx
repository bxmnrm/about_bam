import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Thai } from "next/font/google";
import { LanguageProvider } from "../components/language-provider";
import { ThemeProvider } from "../components/theme-provider";
import ThemedShell from "../components/themed-shell";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-thai",
  display: "swap",
});

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin), alternates: { canonical: "./" } } : {}),
  title: {
    default: "Narumon (Bam) — Portfolio",
    template: "%s · Narumon",
  },
  description:
    "Software Developer portfolio of Narumon (Bam) — web applications, UX-focused engineering, testing, and practical AI.",
  openGraph: {
    title: "Narumon (Bam) — Portfolio",
    description:
      "Software Developer portfolio of Narumon (Bam) — web applications, UX-focused engineering, testing, and practical AI.",
    type: "website",
  },
};

const initScript = `
try {
  var savedTheme = window.localStorage.getItem("portfolio-theme");
  var theme = (savedTheme === "draft1" || savedTheme === "draft2" || savedTheme === "draft3") ? savedTheme : "draft1";
  document.documentElement.dataset.theme = theme;
  var savedLang = window.localStorage.getItem("portfolio-lang");
  var lang = (savedLang === "en" || savedLang === "th") ? savedLang : "en";
  document.documentElement.lang = lang;
} catch (e) {
  document.documentElement.dataset.theme = "draft1";
  document.documentElement.lang = "en";
}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="draft1"
      className={`${ibmPlexSans.variable} ${ibmPlexSansThai.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body>
        <LanguageProvider>
          <ThemeProvider>
            <ThemedShell>{children}</ThemedShell>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

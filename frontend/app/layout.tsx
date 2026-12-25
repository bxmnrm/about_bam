import type { Metadata } from "next";
import { LanguageProvider } from "../components/language-provider";
import { ThemeProvider } from "../components/theme-provider";
import ThemedShell from "../components/themed-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bam ♡ Portfolio",
  description: "Portfolio featuring three switchable design prototypes: Pastel, Slide, and Minimal.",
};

const initScript = `
try {
  var savedTheme = window.localStorage.getItem("portfolio-theme");
  var theme = (savedTheme === "draft1" || savedTheme === "draft2" || savedTheme === "draft3") ? savedTheme : "draft3";
  document.documentElement.dataset.theme = theme;
  var savedLang = window.localStorage.getItem("portfolio-lang");
  var lang = (savedLang === "en" || savedLang === "th") ? savedLang : "en";
  document.documentElement.lang = lang;
} catch (e) {
  document.documentElement.dataset.theme = "draft3";
  document.documentElement.lang = "en";
}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="draft3" suppressHydrationWarning>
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

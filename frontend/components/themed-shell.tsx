"use client";

import { useTheme } from "./theme-provider";
import ThemeSwitcher from "./theme-switcher";
import LangSwitcher from "./lang-switcher";
import controls from "./floating-controls.module.css";
import Draft1Layout from "../themes/draft1/main_page/site-layout";
import Draft2Layout from "../themes/draft2/main_page/site-layout";
import Draft3Layout from "../themes/draft3/main_page/site-layout";

export default function ThemedShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const { theme } = useTheme();

  const Layout =
    theme === "draft1"
      ? Draft1Layout
      : theme === "draft2"
        ? Draft2Layout
        : Draft3Layout;

  return (
    <>
      <Layout>{children}</Layout>
      <div className={controls.dock}>
        <LangSwitcher />
        <ThemeSwitcher />
      </div>
    </>
  );
}

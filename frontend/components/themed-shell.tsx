"use client";

import SiteLayoutThemed from "./pages/site-layout";
import ThemeSwitcher from "./theme-switcher";
import LangSwitcher from "./lang-switcher";
import ProfileAvatar from "./profile-avatar";
import controls from "./floating-controls.module.css";

export default function ThemedShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteLayoutThemed>{children}</SiteLayoutThemed>
      <ProfileAvatar />
      <div className={controls.dock}>
        <LangSwitcher />
        <ThemeSwitcher />
      </div>
    </>
  );
}

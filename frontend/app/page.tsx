"use client";

import { useTheme } from "../components/theme-provider";
import Draft1Home from "../themes/draft1/main_page/home";
import Draft2Home from "../themes/draft2/main_page/home";
import Draft3Home from "../themes/draft3/main_page/home";

export default function Page() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Home />;
  if (theme === "draft2") return <Draft2Home />;
  return <Draft3Home />;
}

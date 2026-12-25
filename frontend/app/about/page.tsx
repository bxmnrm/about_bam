"use client";

import { useTheme } from "../../components/theme-provider";
import Draft1About from "../../themes/draft1/app/about/page";
import Draft2About from "../../themes/draft2/app/about/page";
import Draft3About from "../../themes/draft3/app/about/page";

export default function AboutPage() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1About />;
  if (theme === "draft2") return <Draft2About />;
  return <Draft3About />;
}

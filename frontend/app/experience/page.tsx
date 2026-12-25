"use client";

import { useTheme } from "../../components/theme-provider";
import Draft1Experience from "../../themes/draft1/app/experience/page";
import Draft2Experience from "../../themes/draft2/app/experience/page";
import Draft3Experience from "../../themes/draft3/app/experience/page";

export default function ExperiencePage() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Experience />;
  if (theme === "draft2") return <Draft2Experience />;
  return <Draft3Experience />;
}

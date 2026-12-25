"use client";

import { useTheme } from "../../components/theme-provider";
import Draft1Skills from "../../themes/draft1/app/skills/page";
import Draft2Skills from "../../themes/draft2/app/skills/page";
import Draft3Skills from "../../themes/draft3/app/skills/page";

export default function SkillsPage() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Skills />;
  if (theme === "draft2") return <Draft2Skills />;
  return <Draft3Skills />;
}

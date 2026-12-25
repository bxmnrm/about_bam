"use client";

import { useTheme } from "../../components/theme-provider";
import Draft1Projects from "../../themes/draft1/app/projects/page";
import Draft2Projects from "../../themes/draft2/app/projects/page";
import Draft3Home from "../../themes/draft3/main_page/home";

export default function ProjectsPage() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Projects />;
  if (theme === "draft2") return <Draft2Projects />;
  return <Draft3Home />;
}

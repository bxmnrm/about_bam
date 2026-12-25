"use client";

import { useTheme } from "../../../components/theme-provider";
import Draft1Project from "../../../themes/draft1/app/projects/[slug]/page";
import Draft2Project from "../../../themes/draft2/app/projects/[slug]/page";
import Draft3Project from "../../../themes/draft3/app/projects/[slug]/page";

export default function ProjectThemeSwitch({ slug }: { slug: string }) {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Project slug={slug} />;
  if (theme === "draft2") return <Draft2Project slug={slug} />;
  return <Draft3Project slug={slug} />;
}

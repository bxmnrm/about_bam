"use client";

import { useTheme } from "../../components/theme-provider";
import Draft1Contact from "../../themes/draft1/app/contact/page";
import Draft2Contact from "../../themes/draft2/app/contact/page";
import Draft3Contact from "../../themes/draft3/app/contact/page";

export default function ContactPage() {
  const { theme } = useTheme();
  if (theme === "draft1") return <Draft1Contact />;
  if (theme === "draft2") return <Draft2Contact />;
  return <Draft3Contact />;
}

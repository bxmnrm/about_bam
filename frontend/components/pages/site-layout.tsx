"use client";

import { createThemed } from "../themed";
import Draft1Layout from "../../themes/draft1/main_page/site-layout";

type LayoutProps = { children: React.ReactNode };

const SiteLayoutThemed = createThemed<LayoutProps>({
  draft1: Draft1Layout,
  draft2: () => import("../../themes/draft2/main_page/site-layout"),
  draft3: () => import("../../themes/draft3/main_page/site-layout"),
});

export default SiteLayoutThemed;

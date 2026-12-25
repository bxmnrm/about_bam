"use client";

import { createThemed } from "../themed";
import Draft3Layout from "../../themes/draft3/main_page/site-layout";

type LayoutProps = { children: React.ReactNode };

const SiteLayoutThemed = createThemed<LayoutProps>({
  draft1: () => import("../../themes/draft1/main_page/site-layout"),
  draft2: () => import("../../themes/draft2/main_page/site-layout"),
  draft3: Draft3Layout,
});

export default SiteLayoutThemed;

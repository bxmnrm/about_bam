"use client";

import { createThemed } from "../themed";
import Draft1 from "../../themes/draft1/app/about/page";

const AboutPage = createThemed({
  draft1: Draft1,
  draft2: () => import("../../themes/draft2/app/about/page"),
  draft3: () => import("../../themes/draft3/app/about/page"),
});

export default AboutPage;

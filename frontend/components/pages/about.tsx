"use client";

import { createThemed } from "../themed";
import Draft3 from "../../themes/draft3/app/about/page";

const AboutPage = createThemed({
  draft1: () => import("../../themes/draft1/app/about/page"),
  draft2: () => import("../../themes/draft2/app/about/page"),
  draft3: Draft3,
});

export default AboutPage;

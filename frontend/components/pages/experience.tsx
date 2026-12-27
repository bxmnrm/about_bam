"use client";

import { createThemed } from "../themed";
import Draft1 from "../../themes/draft1/app/experience/page";

const ExperiencePage = createThemed({
  draft1: Draft1,
  draft2: () => import("../../themes/draft2/app/experience/page"),
  draft3: () => import("../../themes/draft3/app/experience/page"),
});

export default ExperiencePage;

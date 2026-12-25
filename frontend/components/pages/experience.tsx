"use client";

import { createThemed } from "../themed";
import Draft3 from "../../themes/draft3/app/experience/page";

const ExperiencePage = createThemed({
  draft1: () => import("../../themes/draft1/app/experience/page"),
  draft2: () => import("../../themes/draft2/app/experience/page"),
  draft3: Draft3,
});

export default ExperiencePage;

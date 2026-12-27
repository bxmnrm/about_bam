"use client";

import { createThemed } from "../themed";
import Draft1 from "../../themes/draft1/app/skills/page";

const SkillsPage = createThemed({
  draft1: Draft1,
  draft2: () => import("../../themes/draft2/app/skills/page"),
  draft3: () => import("../../themes/draft3/app/skills/page"),
});

export default SkillsPage;

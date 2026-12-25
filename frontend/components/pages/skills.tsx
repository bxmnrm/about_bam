"use client";

import { createThemed } from "../themed";
import Draft3 from "../../themes/draft3/app/skills/page";

const SkillsPage = createThemed({
  draft1: () => import("../../themes/draft1/app/skills/page"),
  draft2: () => import("../../themes/draft2/app/skills/page"),
  draft3: Draft3,
});

export default SkillsPage;

"use client";

import { createThemed } from "../themed";
import Draft1Projects from "../../themes/draft1/app/projects/page";

const ProjectsPage = createThemed({
  draft1: Draft1Projects,
  draft2: () => import("../../themes/draft2/app/projects/page"),
  draft3: () => import("../../themes/draft3/main_page/home"),
});

export default ProjectsPage;

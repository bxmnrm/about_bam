"use client";

import { createThemed } from "../themed";
import Draft3Home from "../../themes/draft3/main_page/home";

const ProjectsPage = createThemed({
  draft1: () => import("../../themes/draft1/app/projects/page"),
  draft2: () => import("../../themes/draft2/app/projects/page"),
  draft3: Draft3Home,
});

export default ProjectsPage;

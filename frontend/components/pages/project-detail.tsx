"use client";

import { createThemed } from "../themed";
import Draft3Project from "../../themes/draft3/app/projects/[slug]/page";

const ProjectDetailPage = createThemed<{ slug: string }>({
  draft1: () => import("../../themes/draft1/app/projects/[slug]/page"),
  draft2: () => import("../../themes/draft2/app/projects/[slug]/page"),
  draft3: Draft3Project,
});

export default ProjectDetailPage;

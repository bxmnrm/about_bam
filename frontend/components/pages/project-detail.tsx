"use client";

import { createThemed } from "../themed";
import Draft1Project from "../../themes/draft1/app/projects/[slug]/page";

const ProjectDetailPage = createThemed<{ slug: string }>({
  draft1: Draft1Project,
  draft2: () => import("../../themes/draft2/app/projects/[slug]/page"),
  draft3: () => import("../../themes/draft3/app/projects/[slug]/page"),
});

export default ProjectDetailPage;

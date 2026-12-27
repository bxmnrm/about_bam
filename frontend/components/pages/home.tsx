"use client";

import { createThemed } from "../themed";
import Draft1 from "../../themes/draft1/main_page/home";

const HomePage = createThemed({
  draft1: Draft1,
  draft2: () => import("../../themes/draft2/main_page/home"),
  draft3: () => import("../../themes/draft3/main_page/home"),
});

export default HomePage;

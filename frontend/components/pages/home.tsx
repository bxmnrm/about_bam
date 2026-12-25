"use client";

import { createThemed } from "../themed";
import Draft3 from "../../themes/draft3/main_page/home";

const HomePage = createThemed({
  draft1: () => import("../../themes/draft1/main_page/home"),
  draft2: () => import("../../themes/draft2/main_page/home"),
  draft3: Draft3,
});

export default HomePage;

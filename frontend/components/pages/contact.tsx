"use client";

import { createThemed } from "../themed";
import Draft1 from "../../themes/draft1/app/contact/page";

const ContactPage = createThemed({
  draft1: Draft1,
  draft2: () => import("../../themes/draft2/app/contact/page"),
  draft3: () => import("../../themes/draft3/app/contact/page"),
});

export default ContactPage;

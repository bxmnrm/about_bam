import type { Metadata } from "next";
import ExperiencePage from "../../components/pages/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Cooperative education internship at PEA NE3 in web development, UX/UI, and automated testing.",
};

export default function Page() {
  return <ExperiencePage />;
}

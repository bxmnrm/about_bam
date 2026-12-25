import type { Metadata } from "next";
import SkillsPage from "../../components/pages/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills, languages, and soft skills.",
};

export default function Page() {
  return <SkillsPage />;
}

import CaseStudy from "../../../../../components/case-study";
import type { Project } from "../../../../../lib/projects";
import styles from "./project.module.css";

export default function ProductionLineManagement({ project }: { project: Project }) {
  return <CaseStudy project={project} styles={styles} />;
}


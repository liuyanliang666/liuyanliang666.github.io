import { Projects } from "@/components/work/Projects";
import { work } from "@/resources";
import { getProjects } from "@/utils/utils";
import { EmptyNote, Section } from "./Section";

export function ProjectsSection() {
  return (
    <Section id="projects" title={work.label}>
      {getProjects().length === 0 ? <EmptyNote /> : <Projects />}
    </Section>
  );
}

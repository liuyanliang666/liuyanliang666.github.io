import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/utils/utils";

/** Project cards, newest first, minus any slugs in exclude. */
export function Projects({ exclude = [] }: { exclude?: string[] }) {
  const projects = getProjects().filter((post) => !exclude.includes(post.slug));

  return (
    <div className="project-grid">
      {projects.map((post) => (
        <ProjectCard
          key={post.slug}
          slug={post.slug}
          title={post.metadata.title}
          summary={post.metadata.summary}
          link={post.metadata.link}
        />
      ))}
    </div>
  );
}

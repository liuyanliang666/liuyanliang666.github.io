import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

interface ProjectCardProps {
  slug: string;
  title: string;
  summary?: string;
  /** External link from the project's frontmatter, usually its repository */
  link?: string;
}

/** The card opens the project page; the chip goes straight to the repository. */
export function ProjectCard({ slug, title, summary, link }: ProjectCardProps) {
  const onGitHub = Boolean(link && link.includes("github.com"));

  return (
    <article className="project-card">
      <div className="project-head">
        <h3 className="project-name">
          <Link href={"/work/" + slug}>{title}</Link>
        </h3>
        {link && (
          <a
            className="chip"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            title={onGitHub ? "GitHub repository" : "Project link"}
            aria-label={title + (onGitHub ? " on GitHub" : " project link")}
          >
            {onGitHub ? <FaGithub aria-hidden /> : <HiArrowTopRightOnSquare aria-hidden />}
          </a>
        )}
      </div>
      {summary?.trim() && <p className="project-desc">{summary}</p>}
    </article>
  );
}

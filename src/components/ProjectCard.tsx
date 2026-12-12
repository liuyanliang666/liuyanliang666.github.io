import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

/**
 * The hover beam's fading tail. Each layer is an outline of the border drawing
 * the beam to a different length (as a share of the border, out of 100), all
 * ending at the same head. The k-th shortest is drawn at opacity 1/k, so where
 * n layers overlap they add up to n/BEAM_STEPS of the full colour: a linear
 * fade from head to tail. Styled and animated as .project-beam in theme.css.
 */
const BEAM_LENGTH = 12;
const BEAM_STEPS = 24;
const BEAM_LAYERS = Array.from({ length: BEAM_STEPS }, (_, i) => {
  const dash = (BEAM_LENGTH * (i + 1)) / BEAM_STEPS;
  return { dasharray: `0 ${100 - dash} ${dash} 0`, opacity: 1 / (i + 1) };
});

interface ProjectCardProps {
  slug: string;
  title: string;
  summary?: string;
  /** External link from the project's frontmatter, usually its repository */
  link?: string;
}

/** The card opens the project page; the chip goes straight to the repository. */
export function ProjectCard({ slug, title, summary, link }: ProjectCardProps) {
  const onGitHub = Boolean(link?.includes("github.com"));

  return (
    <article className="project-card">
      <svg className="project-beam" aria-hidden="true">
        {BEAM_LAYERS.map(({ dasharray, opacity }) => (
          <rect
            key={dasharray}
            width="100%"
            height="100%"
            rx="13"
            pathLength="100"
            strokeDasharray={dasharray}
            opacity={opacity}
          />
        ))}
      </svg>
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

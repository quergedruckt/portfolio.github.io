import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectTile({ project, tone }: { project: Project; tone: 1 | 2 | 3 }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`tile tile--${tone}`}
      aria-label={`${project.title}, case study`}
    >
      <span className="tile__meta">
        <span>{project.number}</span>
        <span>{project.year}</span>
      </span>
      <ProjectVisual project={project} />
      <span className="tile__foot">
        <span>
          <span className="tile__title">{project.title}</span>
          <span className="tile__tags">{project.tags}</span>
        </span>
        <span className="tile__go arrow" aria-hidden="true">
          ↗
        </span>
      </span>
    </Link>
  );
}

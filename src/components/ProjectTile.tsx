import Link from "next/link";
import type { Project } from "@/data/portfolio";
import type { Locale } from "@/i18n/config";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectTile({
  project,
  tone,
  lang,
  caseStudyLabel,
}: {
  project: Project;
  tone: 1 | 2 | 3;
  lang: Locale;
  caseStudyLabel: string;
}) {
  return (
    <Link
      href={`/${lang}/work/${project.slug}/`}
      className={`tile tile--${tone}`}
      aria-label={`${project.title}, ${caseStudyLabel}`}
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

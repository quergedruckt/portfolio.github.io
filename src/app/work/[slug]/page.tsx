import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getNextProject, getProject, projects } from "@/data/portfolio";

// Static export: only the projects listed in the data file exist as pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.title, description: project.intro } : {};
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <div className="container">
      <SiteHeader />
      <main>
        <article>
          <header className="case-hero">
            <p className="eyebrow">
              Case study {project.number} · {project.year}
            </p>
            <h1>{project.title}</h1>
            <p className="case-hero__intro">{project.intro}</p>
          </header>

          <dl className="panel case-meta">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="eyebrow">Stack</dt>
              <dd>{project.stack}</dd>
            </div>
            <div>
              <dt className="eyebrow">Result</dt>
              <dd>{project.result}</dd>
            </div>
          </dl>

          <div style={{ marginTop: 40 }}>
            {project.sections.map((section, i) => (
              <section key={section.heading} className="case-section">
                <h2 className="eyebrow">
                  {String(i + 1).padStart(2, "0")} {section.heading}
                </h2>
                <div className="case-section__body">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {i === 1 ? (
                    <figure>
                      <pre className="code-block">
                        <code>{project.code.source}</code>
                      </pre>
                      <figcaption className="code-caption">{project.code.caption}</figcaption>
                    </figure>
                  ) : null}
                </div>
              </section>
            ))}
          </div>

          <Link href={`/work/${next.slug}`} className="panel next-project" aria-label={`Next case study: ${next.title}`}>
            <span className="eyebrow">Next case study</span>
            <span className="next-project__title">
              {next.title}{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </Link>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

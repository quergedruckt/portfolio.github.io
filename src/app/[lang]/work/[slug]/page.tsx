import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getNextProject, getProject, projectSlugs } from "@/data/portfolio";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// Static export: only the projects listed in the data file exist as pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getProject(getDictionary(lang), slug);
  return project ? { title: project.title, description: project.intro } : {};
}

export default async function CaseStudy({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const project = getProject(dict, slug);
  if (!project) notFound();

  const t = dict.caseStudy;
  const next = getNextProject(dict, project.slug);

  return (
    <div className="container">
      <SiteHeader lang={lang} dict={dict} />
      <main>
        <article>
          <header className="case-hero">
            <p className="eyebrow">
              {t.label} {project.number} · {project.year}
            </p>
            <h1>{project.title}</h1>
            <p className="case-hero__intro">{project.intro}</p>
          </header>

          <dl className="panel case-meta">
            <div>
              <dt className="eyebrow">{t.role}</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.year}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.stack}</dt>
              <dd>{project.stack}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.result}</dt>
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

          <Link href={`/${lang}/work/${next.slug}/`} className="panel next-project" aria-label={`${t.next}: ${next.title}`}>
            <span className="eyebrow">{t.next}</span>
            <span className="next-project__title">
              {next.title}{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </Link>
        </article>
      </main>
      <SiteFooter dict={dict} />
    </div>
  );
}

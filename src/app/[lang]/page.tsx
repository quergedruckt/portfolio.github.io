import { notFound } from "next/navigation";
import { AboutTile, ContactTile } from "@/components/AboutContact";
import { Hero } from "@/components/Hero";
import { PersonalizeTile } from "@/components/PersonalizeTile";
import { Portrait } from "@/components/Portrait";
import { ProjectTile } from "@/components/ProjectTile";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ExperienceTile, StackTile } from "@/components/Specimens";
import { getProjects } from "@/data/portfolio";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

// The page is three bundles, each with its own heading and a wide gap between them:
// intro, work, about. Tiles inside a bundle sit close together.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const projects = getProjects(dict);

  return (
    <div className="container">
      <SiteHeader lang={lang} dict={dict} />
      <main className="bundles">
        <div className="row">
          <Hero dict={dict} />
          <div className="hero-side">
            <Portrait dict={dict} />
            <PersonalizeTile dict={dict} />
          </div>
        </div>

        <section id="work" className="bundle" aria-labelledby="work-heading">
          <h2 id="work-heading" className="bundle__title">
            {dict.work.heading}
          </h2>
          <div className="row">
            {projects.map((project, i) => (
              <ProjectTile
                key={project.slug}
                project={project}
                tone={((i % 3) + 1) as 1 | 2 | 3}
                lang={lang}
                caseStudyLabel={dict.work.caseStudy}
              />
            ))}
          </div>
        </section>

        <section id="about" className="bundle" aria-labelledby="about-heading">
          <h2 id="about-heading" className="bundle__title">
            {dict.about.heading}
          </h2>
          <div className="row">
            <AboutTile dict={dict} />
            <ExperienceTile dict={dict} />
          </div>
          <div className="row">
            <StackTile dict={dict} />
            <ContactTile dict={dict} />
          </div>
        </section>
      </main>
      <SiteFooter dict={dict} />
    </div>
  );
}

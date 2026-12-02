import { AboutTile, ContactTile } from "@/components/AboutContact";
import { Hero } from "@/components/Hero";
import { PersonalizeTile } from "@/components/PersonalizeTile";
import { Portrait } from "@/components/Portrait";
import { ProjectTile } from "@/components/ProjectTile";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ExperienceTile, StackTile } from "@/components/Specimens";
import { projects } from "@/data/portfolio";

// The page is three bundles, each with its own heading and a wide gap between them:
// intro, work, about. Tiles inside a bundle sit close together.
export default function Home() {
  return (
    <div className="container">
      <SiteHeader />
      <main className="bundles">
        <div className="row">
          <Hero />
          <div className="hero-side">
            <Portrait />
            <PersonalizeTile />
          </div>
        </div>

        <section id="work" className="bundle" aria-labelledby="work-heading">
          <h2 id="work-heading" className="bundle__title">
            Selected work
          </h2>
          <div className="row">
            {projects.map((project, i) => (
              <ProjectTile key={project.slug} project={project} tone={((i % 3) + 1) as 1 | 2 | 3} />
            ))}
          </div>
        </section>

        <section id="about" className="bundle" aria-labelledby="about-heading">
          <h2 id="about-heading" className="bundle__title">
            About
          </h2>
          <div className="row">
            <AboutTile />
            <ExperienceTile />
          </div>
          <div className="row">
            <StackTile />
            <ContactTile />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

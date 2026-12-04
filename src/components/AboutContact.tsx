import { profile } from "@/data/portfolio";
import type { Dictionary } from "@/i18n";

// The "About" bundle heading on the page names this tile, so it has no eyebrow of its own.
export function AboutTile({ dict }: { dict: Dictionary }) {
  return (
    <section className="panel about" aria-label={dict.about.bioLabel}>
      <p className="about__statement">{dict.about.statement}</p>
      <p className="about__body">{dict.about.body}</p>
    </section>
  );
}

export function ContactTile({ dict }: { dict: Dictionary }) {
  return (
    <a href={`mailto:${profile.email}`} className="contact">
      <span className="contact__title">{dict.about.cta}</span>
      <span className="contact__mail">
        {profile.email}
        <span className="arrow" aria-hidden="true" style={{ fontSize: 24, marginLeft: 16 }}>
          ↗
        </span>
      </span>
    </a>
  );
}

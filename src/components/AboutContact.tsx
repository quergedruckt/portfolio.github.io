import { profile } from "@/data/portfolio";

// The "About" bundle heading on the page names this tile, so it has no eyebrow of its own.
export function AboutTile() {
  return (
    <section className="panel about" aria-label="Bio">
      <p className="about__statement">{profile.about.statement}</p>
      <p className="about__body">{profile.about.body}</p>
    </section>
  );
}

export function ContactTile() {
  return (
    <a href={`mailto:${profile.email}`} className="contact">
      <span className="contact__title">{profile.cta}</span>
      <span className="contact__mail">
        {profile.email}
        <span className="arrow" aria-hidden="true" style={{ fontSize: 24, marginLeft: 16 }}>
          ↗
        </span>
      </span>
    </a>
  );
}

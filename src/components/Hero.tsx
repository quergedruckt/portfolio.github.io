import { profile } from "@/data/portfolio";

export function Hero() {
  const { headline } = profile;

  return (
    <section className="panel hero" aria-labelledby="hero-heading">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
        <p className="eyebrow" style={{ fontSize: 13 }}>
          {profile.role}
        </p>
        <p className="availability">
          <span className="availability__dot" aria-hidden="true" />
          {profile.availability}
        </p>
      </div>
      <h1 id="hero-heading">
        {headline.before}
        <mark>{headline.highlight}</mark>
        {headline.after}
      </h1>
      <p className="hero__intro">{profile.intro}</p>
    </section>
  );
}

import type { Dictionary } from "@/i18n";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero } = dict;

  return (
    <section className="panel hero" aria-labelledby="hero-heading">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
        <p className="eyebrow" style={{ fontSize: 13 }}>
          {hero.role}
        </p>
        <p className="availability">
          <span className="availability__dot" aria-hidden="true" />
          {hero.availability}
        </p>
      </div>
      <h1 id="hero-heading">
        {hero.headline.before}
        <mark>{hero.headline.highlight}</mark>
        {hero.headline.after}
      </h1>
      <p className="hero__intro">{hero.intro}</p>
    </section>
  );
}

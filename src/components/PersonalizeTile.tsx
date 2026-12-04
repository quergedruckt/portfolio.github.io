"use client";

import type { Dictionary } from "@/i18n";
import { ACCENTS, setPreference, usePreference, type Theme } from "@/lib/preferences";

// Accent color and theme live in one tile: both are "make the page yours" controls.
export function PersonalizeTile({ dict }: { dict: Dictionary }) {
  const t = dict.personalize;
  const accent = usePreference("accent", "lime");
  const theme = usePreference<Theme>("theme", "dark");
  const isDark = theme === "dark";

  return (
    <section className="panel personalize" aria-labelledby="personalize-heading">
      <div>
        <h3 id="personalize-heading" className="eyebrow">
          {t.heading}
        </h3>
        <div className="swatches">
          {ACCENTS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="swatch"
              style={{ background: option.color }}
              aria-label={t.accents[option.id]}
              aria-pressed={accent === option.id}
              onClick={() => setPreference("accent", option.id)}
            />
          ))}
        </div>
        <p className="muted" style={{ marginTop: 20, fontSize: 15 }}>
          {t.hint}
        </p>
      </div>

      <div className="personalize__theme">
        <span id="theme-label">{isDark ? t.dark : t.light}</span>
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-labelledby="theme-label"
          className="switch"
          onClick={() => setPreference("theme", isDark ? "light" : "dark")}
        >
          <span className="switch__knob" />
        </button>
      </div>
    </section>
  );
}

"use client";

import { ACCENTS, setPreference, usePreference, type Theme } from "@/lib/preferences";

// Accent color and theme live in one tile: both are "make the page yours" controls.
export function PersonalizeTile() {
  const accent = usePreference("accent", "lime");
  const theme = usePreference<Theme>("theme", "dark");
  const isDark = theme === "dark";

  return (
    <section className="panel personalize" aria-labelledby="personalize-heading">
      <div>
        <h3 id="personalize-heading" className="eyebrow">
          Make it yours
        </h3>
        <div className="swatches">
          {ACCENTS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="swatch"
              style={{ background: option.color }}
              aria-label={option.label}
              aria-pressed={accent === option.id}
              onClick={() => setPreference("accent", option.id)}
            />
          ))}
        </div>
        <p className="muted" style={{ marginTop: 20, fontSize: 15 }}>
          Pick the accent. The whole page follows.
        </p>
      </div>

      <div className="personalize__theme">
        <span id="theme-label">{isDark ? "Dark mode" : "Light mode"}</span>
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

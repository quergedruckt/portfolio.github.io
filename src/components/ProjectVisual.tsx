import type { Project } from "@/data/portfolio";

// Small CSS-drawn compositions instead of screenshots. Purely decorative.
export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "components") {
    return (
      <span className="visual" aria-hidden="true">
        <span className="v-card" style={{ left: 0, top: 0 }} />
        <span className="v-avatar" style={{ left: 16, top: 18, borderRadius: "50%" }} />
        <span className="v-bar v-bar--strong" style={{ left: 58, top: 20 }} />
        <span className="v-bar v-bar--soft" style={{ left: 58, top: 36 }} />

        <span className="v-card" style={{ right: 0, top: 84 }} />
        <span className="v-avatar" style={{ right: 16, top: 102, borderRadius: 8 }} />
        <span className="v-bar v-bar--strong" style={{ right: 58, top: 104 }} />
        <span className="v-bar v-bar--soft" style={{ right: 58, top: 120 }} />

        <span className="v-button">Button</span>
      </span>
    );
  }

  if (project.visual === "metric") {
    return (
      <span className="visual visual--metric" aria-hidden="true">
        <span className="metric__label">LCP</span>
        <span className="metric__value">{project.metric}</span>
        <span className="metric__track" />
        <span className="metric__fill" />
      </span>
    );
  }

  return (
    <span className="visual" aria-hidden="true">
      <span
        style={{ left: 10, top: 20, width: 150, height: 150, borderRadius: "50%", background: "var(--tile-muted)" }}
      />
      <span
        style={{ left: 90, top: 50, width: 150, height: 150, borderRadius: "50%", border: "3px solid var(--tile-fg)" }}
      />
      <span
        style={{ left: 170, top: 10, width: 110, height: 110, borderRadius: 28, background: "var(--tile-fg)", transform: "rotate(14deg)" }}
      />
      <span
        style={{ left: 210, top: 150, width: 60, height: 60, borderRadius: "50%", background: "var(--accent)" }}
      />
    </span>
  );
}

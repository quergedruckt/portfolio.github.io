import { techStack } from "@/data/portfolio";
import type { Dictionary } from "@/i18n";

export function ExperienceTile({ dict }: { dict: Dictionary }) {
  return (
    <section className="panel specimen experience" aria-labelledby="experience-heading">
      <h3 id="experience-heading" className="eyebrow">
        {dict.experience.heading}
      </h3>
      <ol className="experience__list">
        {dict.experience.jobs.map((job) => (
          <li key={job.company + job.years}>
            <span className="experience__role">{job.role}</span>
            <span className="experience__company">{job.company}</span>
            <span className="experience__years">{job.years}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function StackTile({ dict }: { dict: Dictionary }) {
  return (
    <section className="panel tech" aria-labelledby="tech-heading">
      <h3 id="tech-heading" className="eyebrow">
        {dict.stack.heading}
      </h3>
      <div className="tech__groups">
        {techStack.map((group) => (
          <div key={group.id}>
            <h4 className="tech__label">{dict.stack.groups[group.id]}</h4>
            <ul className="tech__list">
              {group.items.map((item) => (
                // Icon tile. Focusable so keyboard users can reveal the label like hover does.
                <li key={item.name} className="tech-item" tabIndex={0}>
                  <svg
                    className="tech-item__icon"
                    viewBox={"viewBox" in item.icon ? item.icon.viewBox : "0 0 24 24"}
                    aria-hidden="true"
                  >
                    <path d={item.icon.path} />
                  </svg>
                  <span className="tech-item__label">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

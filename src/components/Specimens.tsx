import { experience, techStack } from "@/data/portfolio";

export function ExperienceTile() {
  return (
    <section className="panel specimen experience" aria-labelledby="experience-heading">
      <h3 id="experience-heading" className="eyebrow">
        Experience
      </h3>
      <ol className="experience__list">
        {experience.map((job) => (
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

export function StackTile() {
  return (
    <section className="panel tech" aria-labelledby="tech-heading">
      <h3 id="tech-heading" className="eyebrow">
        Stack
      </h3>
      <div className="tech__groups">
        {techStack.map((group) => (
          <div key={group.label}>
            <h4 className="tech__label">{group.label}</h4>
            <ul className="tech__list">
              {group.items.map((item) =>
                item.icon ? (
                  // Icon tile. Focusable so keyboard users can reveal the label like hover does.
                  <li key={item.name} className="tech-item" tabIndex={0}>
                    <svg className="tech-item__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={item.icon.path} />
                    </svg>
                    <span className="tech-item__label">{item.name}</span>
                  </li>
                ) : (
                  <li key={item.name} className="chip">
                    {item.name}
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

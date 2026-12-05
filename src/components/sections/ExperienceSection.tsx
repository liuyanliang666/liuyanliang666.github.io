import { about } from "@/resources";
import { EmptyNote, Section } from "./Section";

export function ExperienceSection() {
  const { work } = about;

  return (
    <Section id="experience" title={work.title}>
      {work.experiences.length === 0 ? (
        <EmptyNote />
      ) : (
        <div className="exp-list">
          {work.experiences.map((experience, index) => (
            <div className="exp-item" key={experience.company + "-" + index}>
              {experience.logo && (
                <img className="exp-logo" src={experience.logo} alt="" width={48} height={48} />
              )}
              <div className="exp-content">
                <h3 className="exp-title">
                  {experience.link ? (
                    <a href={experience.link} target="_blank" rel="noopener noreferrer">
                      {experience.company}
                    </a>
                  ) : (
                    experience.company
                  )}
                </h3>
                <p className="exp-period">{experience.timeframe}</p>
                <p className="exp-detail">{experience.role}</p>
                {experience.achievements.length > 0 && (
                  <ul className="exp-notes">
                    {experience.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

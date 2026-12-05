import { about } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import { Section } from "./Section";

export function SkillsSection() {
  const { technical } = about;

  return (
    <Section id="skills" title={technical.title}>
      <div className="skill-list">
        {technical.skills.map((skill, index) => (
          <div key={skill.title + "-" + index}>
            <h3 className="skill-title">{skill.title}</h3>
            {skill.description && <p className="skill-desc">{skill.description}</p>}
            {skill.tags && skill.tags.length > 0 && (
              <div className="tag-row">
                {skill.tags.map((tag) => {
                  const Icon = tag.icon ? iconLibrary[tag.icon] : undefined;
                  return (
                    <span className="tag" key={tag.name}>
                      {Icon && <Icon aria-hidden />}
                      {tag.name}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

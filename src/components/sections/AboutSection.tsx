import { about } from "@/resources";
import { Section } from "./Section";

export function AboutSection() {
  const { intro } = about;

  return (
    <Section id="about" title={about.label}>
      <div className="about-text">{intro.description}</div>
      {intro.callout && (
        <p className="callout">
          <strong>{intro.callout.title}</strong> {intro.callout.content}
        </p>
      )}
    </Section>
  );
}

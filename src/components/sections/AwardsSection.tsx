import { about } from "@/resources";
import { EmptyNote, Section } from "./Section";

export function AwardsSection() {
  const { awards } = about;

  return (
    <Section id="awards" title={awards.title}>
      {awards.items.length === 0 ? (
        <EmptyNote />
      ) : (
        <ul className="award-list">
          {awards.items.map((award, index) => (
            <li className="award-item" key={index}>
              <span>{award.title}</span>
              {award.year && <span className="award-year">{award.year}</span>}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

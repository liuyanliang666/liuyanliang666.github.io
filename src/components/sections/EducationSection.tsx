import { about } from "@/resources";
import { EmptyNote, Section } from "./Section";

export function EducationSection() {
  const { studies } = about;

  return (
    <Section id="education" title={studies.title}>
      {studies.institutions.length === 0 ? (
        <EmptyNote />
      ) : (
        <div className="exp-list">
          {studies.institutions.map((institution, index) => (
            <div className="exp-item" key={institution.name + "-" + index}>
              {institution.logo && (
                <img className="exp-logo" src={institution.logo} alt="" width={48} height={48} />
              )}
              <div className="exp-content">
                <h3 className="exp-title">{institution.name}</h3>
                <p className="exp-period">{institution.timeframe}</p>
                <p className="exp-detail">{institution.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

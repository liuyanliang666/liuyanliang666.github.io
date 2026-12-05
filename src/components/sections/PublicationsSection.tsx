import { about } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import { EmptyNote, Section } from "./Section";

export function PublicationsSection() {
  const { publications } = about;

  return (
    <Section id="publications" title={publications.title}>
      {publications.items.length === 0 ? (
        <EmptyNote />
      ) : (
        <ol className="pub-list">
          {publications.items.map((publication, index) => {
            const venue = [publication.venue, publication.year].filter(Boolean).join(" ");
            return (
              <li className="pub-item" key={publication.title + "-" + index}>
                <h3 className="pub-title">{publication.title}</h3>
                <p className="pub-authors">{publication.authors}</p>
                {publication.description && <p className="pub-desc">{publication.description}</p>}
                <div className="pub-links">
                  {venue && <span className="venue-badge">{venue}</span>}
                  {publication.status && <span className="status-badge">{publication.status}</span>}
                  {publication.links?.map((link) => {
                    const Icon = link.icon ? iconLibrary[link.icon] : undefined;
                    return (
                      <a
                        key={link.href + link.label}
                        className="chip"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {Icon && <Icon aria-hidden />}
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}

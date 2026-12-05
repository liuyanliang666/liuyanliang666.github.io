import { HiOutlineMapPin } from "react-icons/hi2";

import { about, person, social } from "@/resources";
import { iconLibrary } from "@/resources/icons";
import { EmailLink } from "./EmailLink";
import { SideNav, type NavSection } from "./SideNav";

export function Sidebar({ sections }: { sections: NavSection[] }) {
  return (
    <header className="sidebar">
      {about.avatar.display && (
        <img className="avatar" src={person.avatar} alt={person.name} width={200} height={200} />
      )}
      <h1 className="site-name">{person.name}</h1>

      {person.tagline && person.tagline.length > 0 && (
        <p className="site-tagline">
          {person.tagline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      )}
      {person.location && (
        <p className="site-location">
          <HiOutlineMapPin aria-hidden />
          {person.location}
        </p>
      )}

      {social.length > 0 && (
        <div className="social-icons">
          {social
            .filter((item) => item.link)
            .map((item) => {
              const Icon = iconLibrary[item.icon];
              if (item.link.startsWith("mailto:")) {
                return (
                  <EmailLink
                    key={item.name}
                    email={item.link.slice("mailto:".length)}
                    label={item.name}
                    showAddress
                  >
                    {Icon && <Icon aria-hidden />}
                  </EmailLink>
                );
              }
              const external = item.link.startsWith("http");
              return (
                <a
                  key={item.name}
                  href={item.link}
                  title={item.name}
                  aria-label={item.name}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {Icon && <Icon aria-hidden />}
                </a>
              );
            })}
        </div>
      )}

      <SideNav sections={sections} />
    </header>
  );
}

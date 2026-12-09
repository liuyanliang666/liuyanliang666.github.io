import type { Metadata } from "next";

import { Footer, Sidebar } from "@/components";
import { AboutSection } from "@/components/sections/AboutSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PublicationsSection } from "@/components/sections/PublicationsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { about, baseURL, person, social, work } from "@/resources";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // In page order. The sidebar nav is built from this list, so a section
  // switched off in content.tsx drops out of both. A section that is on but
  // has no entries yet still shows, with a "Coming soon." line.
  const sections = [
    { id: "about", label: about.label, show: about.intro.display },
    { id: "education", label: about.studies.title, show: about.studies.display },
    { id: "experience", label: about.work.title, show: about.work.display },
    { id: "projects", label: work.label, show: true },
    { id: "publications", label: about.publications.title, show: about.publications.display },
    { id: "awards", label: about.awards.title, show: about.awards.display },
    { id: "skills", label: about.technical.title, show: about.technical.display },
  ].filter((section) => section.show);
  const shown = new Set(sections.map((section) => section.id));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: baseURL,
    image: baseURL + person.avatar,
    jobTitle: person.role,
    email: person.email,
    sameAs: social.map((item) => item.link).filter((link) => link.startsWith("http")),
  };

  return (
    <div className="home">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from our own content, with "<" escaped
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Sidebar sections={sections.map(({ id, label }) => ({ id, label }))} />
      <main className="content">
        {shown.has("about") && <AboutSection />}
        {shown.has("education") && <EducationSection />}
        {shown.has("experience") && <ExperienceSection />}
        {shown.has("projects") && <ProjectsSection />}
        {shown.has("publications") && <PublicationsSection />}
        {shown.has("awards") && <AwardsSection />}
        {shown.has("skills") && <SkillsSection />}
      </main>
      <Footer besideSidebar />
    </div>
  );
}

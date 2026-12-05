"use client";

import { useEffect, useState } from "react";

export type NavSection = { id: string; label: string };

/** Section links for the desktop sidebar, highlighting the section being read. */
export function SideNav({ sections }: { sections: NavSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      // A line just below the top bar: the last section whose top has crossed it wins.
      let current = sections[0]?.id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 140) current = section.id;
      }
      // At the very bottom a short last section may never reach the line. Only
      // once scrolled, though: on a screen tall enough to show the whole page,
      // the top is also the bottom.
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && sections.length > 0) current = sections[sections.length - 1].id;
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <nav className="side-nav" aria-label="Sections">
      {sections.map((section) => (
        <a
          key={section.id}
          href={"#" + section.id}
          className={section.id === active ? "active" : undefined}
          aria-current={section.id === active ? "true" : undefined}
        >
          {section.label}
        </a>
      ))}
    </nav>
  );
}

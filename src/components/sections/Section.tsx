import type { ReactNode } from "react";

/** One titled block of the home page; the id is what the sidebar links to. */
export function Section({
  id,
  title,
  children,
}: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={id + "-title"}>
      <h2 className="section-title" id={id + "-title"}>
        {title}
      </h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

/** Stands in for a section's list until content.tsx has entries for it. */
export function EmptyNote() {
  return <p className="empty-note">Coming soon.</p>;
}

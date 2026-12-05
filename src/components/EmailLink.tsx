"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * A mailto link that also copies the address. mailto: only works for visitors
 * with a mail app set up (many just use webmail), so the copy plus a short
 * "Copied" note means a click always does something.
 */
export function EmailLink({
  email,
  children,
  label,
  showAddress = false,
}: {
  email: string;
  children: ReactNode;
  /** Accessible name when the link content is only an icon */
  label?: string;
  /** Hover tooltip with the address itself */
  showAddress?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    // Not preventDefault: the mailto still opens a mail app where there is one.
    navigator.clipboard?.writeText(email).then(
      () => {
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2000);
      },
      () => {
        // Clipboard refused (permissions, insecure context): the mailto is all we can do.
      },
    );
  };

  return (
    <a
      className="email-link"
      href={"mailto:" + email}
      onClick={copy}
      aria-label={label}
      title={showAddress ? email : undefined}
    >
      {children}
      <span className="copied-tip" aria-live="polite">
        {copied ? "Copied " + email : ""}
      </span>
    </a>
  );
}

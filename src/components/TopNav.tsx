import Link from "next/link";

import { ThemeToggle } from "./ThemeToggle";

export function TopNav() {
  return (
    <nav className="top-nav" aria-label="Site">
      <div className="nav-inner">
        <Link className="nav-home" href="/">
          Home
        </Link>
        <div className="nav-right">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

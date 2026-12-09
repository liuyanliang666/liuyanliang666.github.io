import "@/resources/theme.css";

import type { Metadata } from "next";
import { Newsreader } from "next/font/google";

import { TopNav } from "@/components";
import { baseURL, home, person } from "@/resources";

// Headings only; body copy is Georgia (see theme.css).
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: { default: home.title, template: "%s – " + person.name },
  description: home.description,
  openGraph: {
    type: "website",
    url: "/",
    title: home.title,
    description: home.description,
    images: [home.image],
  },
  twitter: { card: "summary_large_image" },
};

// Runs before first paint so the page never flashes the wrong theme. The
// "data-theme" storage key is the one the previous Once UI site used, so a
// visitor's earlier choice carries over.
const themeInit = [
  "(function(){try{",
  "var saved=localStorage.getItem('data-theme');",
  "var dark=saved==='dark'||((!saved||saved==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);",
  "document.documentElement.setAttribute('data-theme',dark?'dark':'light');",
  "}catch(e){document.documentElement.setAttribute('data-theme','light');}})();",
].join("");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={person.locale ?? "en"} className={newsreader.variable} suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed script defined above, no outside input */}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <TopNav />
        {children}
      </body>
    </html>
  );
}

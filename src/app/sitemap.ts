import { baseURL } from "@/resources";
import { getProjects } from "@/utils/utils";

// Required by output: "export" — emit a static sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap() {
  const today = new Date().toISOString().split("T")[0];

  // The site is one page plus a page per project.
  const projects = getProjects().map((post) => ({
    url: baseURL + "/work/" + post.slug + "/",
    lastModified: post.metadata.publishedAt,
  }));

  return [{ url: baseURL, lastModified: today }, ...projects];
}

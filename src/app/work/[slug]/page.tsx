import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import { HiArrowLeft, HiArrowTopRightOnSquare } from "react-icons/hi2";

import { CustomMDX, Footer, Projects } from "@/components";
import { baseURL, home, person } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getProjects } from "@/utils/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getProjects().find((item) => item.slug === slug);
  if (!post) return {};

  const path = "/work/" + slug + "/";
  return {
    title: post.metadata.title,
    description: post.metadata.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: post.metadata.title,
      description: post.metadata.summary,
      publishedTime: post.metadata.publishedAt,
      images: [post.metadata.image || post.metadata.images[0] || home.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = getProjects();
  const post = projects.find((item) => item.slug === slug);
  if (!post) notFound();

  const { title, summary, publishedAt, images, link } = post.metadata;
  const cover = images[0];
  const onGitHub = Boolean(link?.includes("github.com"));
  const hasOthers = projects.some((item) => item.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: summary,
    datePublished: publishedAt,
    url: baseURL + "/work/" + slug + "/",
    image: cover ? baseURL + cover : undefined,
    author: { "@type": "Person", name: person.name, url: baseURL },
  };

  return (
    <>
      <main className="article-page">
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from our own content, with "<" escaped
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {/* A plain anchor, not next/link: a full load lets the browser land on
            the #projects section itself. */}
        <a className="back-link" href="/#projects">
          <HiArrowLeft aria-hidden /> All projects
        </a>

        <header className="article-header">
          {publishedAt && (
            <p className="article-date">
              <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            </p>
          )}
          <h1 className="article-title">{title}</h1>
          {summary && <p className="article-summary">{summary}</p>}
          {link && (
            <a className="chip" href={link} target="_blank" rel="noopener noreferrer">
              {onGitHub ? <FaGithub aria-hidden /> : <HiArrowTopRightOnSquare aria-hidden />}
              {onGitHub ? "View on GitHub" : "Visit project"}
            </a>
          )}
        </header>

        {cover && <img className="article-cover" src={cover} alt="" />}

        <article className="prose">
          <CustomMDX source={post.content} />
        </article>

        {hasOthers && (
          <section className="related" aria-labelledby="related-title">
            <h2 className="section-title" id="related-title">
              More projects
            </h2>
            <Projects exclude={[slug]} />
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

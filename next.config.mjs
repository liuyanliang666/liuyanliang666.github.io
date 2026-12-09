// Set NEXT_PUBLIC_BASE_PATH to "/<repo-name>" when deploying to a project page
// (e.g. github.com/you/portfolio -> "/portfolio"). Leave it unset for a user
// page repo named <username>.github.io.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — required for GitHub Pages, which has no Node server.
  output: "export",
  basePath,
  // GitHub Pages serves /about as /about/index.html, so emit trailing slashes.
  trailingSlash: true,
  // Hide the "N" dev-tools button that next dev draws in the corner. Compile
  // and runtime errors still show. (It never appears in the exported site.)
  devIndicators: false,
  // Project pages are compiled from .mdx files by next-mdx-remote.
  transpilePackages: ["next-mdx-remote"],
  images: {
    // next/image optimization needs a server; serve the originals instead.
    unoptimized: true,
  },
};

export default nextConfig;

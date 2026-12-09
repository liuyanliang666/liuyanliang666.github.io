# liuyanliang666.github.io

Personal site of Yanliang Liu: open-source projects and research. Built with
[Next.js](https://nextjs.org) as a static export and deployed to GitHub Pages.
The design is adapted from the
[Luka Homepage Template](https://github.com/wzsyyh/luka-homepage-template) (MIT).

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # typechecks and writes the static site to out/
pnpm lint     # Biome
```

To look at the built site, serve `out/` with any static server, e.g.
`python3 -m http.server 3000 --directory out`.

## Editing content

- Page content (about, education, experience, publications, awards, social
  links): [`src/resources/content.tsx`](src/resources/content.tsx). Each section
  has a `display` flag; the sidebar navigation follows it.
- Projects: add an `.mdx` file to `src/app/work/projects`. It becomes a card on
  the home page and a page at `/work/<file-name>/`.
- Colors, fonts and layout: [`src/resources/theme.css`](src/resources/theme.css).
- Icons that content can name: [`src/resources/icons.ts`](src/resources/icons.ts).

## Generated images

- `python3 scripts/make-og-image.py` renders the link-preview image
  (`public/images/og/site.jpg`). Re-run it after changing the name, tagline or
  avatar.
- `python3 scripts/make-favicon.py` cuts the favicon and Apple touch icon from
  `scripts/assets/signature.png`.

## Deployment

Pushing to `main` builds the site and publishes it to GitHub Pages via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Nothing is live
until it is on `main`.

## License

Distributed under the CC BY-NC 4.0 License — see [`LICENSE`](LICENSE).

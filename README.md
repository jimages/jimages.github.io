# jimages.github.io

Source for [jimages.github.io](https://jimages.github.io) — technical research notes
and essays by jimages.

Built with [Astro](https://astro.build), deployed to GitHub Pages via GitHub Actions.

## Local development

Requires Node 22+ (see `.nvmrc`).

```sh
nvm use            # picks up Node 22 from .nvmrc
npm install
npm run dev        # http://localhost:4321
```

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Start dev server at localhost:4321            |
| `npm run build`    | Build production site to `./dist/`            |
| `npm run preview`  | Preview the production build locally          |
| `npm run astro …`  | Run Astro CLI commands (`astro add`, `check`) |

## Writing a post

Drop a Markdown or MDX file into `src/content/blog/`:

```md
---
title: 'Your post title'
description: 'One-line summary used for SEO and listings.'
pubDate: '2026-05-23'
# updatedDate: '2026-06-01'   # optional
# heroImage: './path.jpg'     # optional, must be in src/
---

Body in Markdown / MDX…
```

The frontmatter is schema-validated by `src/content.config.ts`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
with [`withastro/action`](https://github.com/withastro/action) and publishes to
GitHub Pages. Enable Pages → Source: **GitHub Actions** in repo settings the first
time.

## Layout

```
src/
├── components/      reusable Astro components (Header, Footer, …)
├── content/blog/    Markdown / MDX posts
├── layouts/         page layouts (BlogPost)
├── pages/           routes — index, /about, /blog, rss.xml
├── styles/          global CSS
└── consts.ts        SITE_TITLE / SITE_DESCRIPTION / SITE_URL
```

Theme is derived from Astro's official `blog` template (based on
[Bear Blog](https://github.com/HermanMartinus/bearblog/)), trimmed and reworked
for personal use.

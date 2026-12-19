# Adhil P K – portfolio

Source for <https://coded-by-adhil.github.io/portfolio/>: a home page and one case-study page per project.
Built with [Astro](https://astro.build) (static output), Tailwind CSS and TypeScript.

## Run it locally

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

Open the URL it prints (the site lives under `/portfolio`).

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Build the static site into `dist/`            |
| `npm run preview` | Serve the built site                          |
| `npm run check`   | Type-check the project, including frontmatter |

## Where things live

- `src/data/site.ts`: all home-page text, headings and button labels
- `src/content/projects/*.md`: case studies
- `public/Adhil_PK_CV.pdf`: the CV (replace the file, keep the name)
- `public/og.png`: link-preview image. It is a fixed picture showing the name, headline, title and location, so replace it (1200 × 630) if those change

## Add a project

Create a new file in `src/content/projects/`. The file name becomes the address, so `my-project.md` is served at `/portfolio/projects/my-project/`.

```md
---
title: My Project
company: Company name
period: 2024 – 2025
role: Your role
tags: [Laravel, ERP]
result: The one-line outcome
stack: [PHP, Laravel, MySQL]
featured: true
order: 7
summary: One or two sentences, also used as the page's meta description.
diagram: [First step, Second step, Third step] # optional
---

## The problem

...
```

- `order` sets the position on the home page and the "Next project" sequence.
- `featured: true` gives the project a large card; the first featured project gets the wide one, with its diagram. `featured: false` puts it under "More projects".
- Any paragraph or list item containing `[FILL IN` is left out of the site, along with a heading that has nothing left under it.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
One-time setup in the repository: **Settings → Pages → Source: GitHub Actions**.

The address is set by `site` and `base` in `astro.config.mjs`; change them if the repository is renamed.

`robots.txt` is published at `/portfolio/robots.txt`. Search engines only read the one at the domain root, so submit `sitemap-index.xml` directly in Google Search Console.

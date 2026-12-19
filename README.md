# Adhil P K – portfolio

Source for <https://coded-by-adhil.github.io/portfolio/>: a single page with projects, experience, skills and contact details.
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
- `src/content/projects/*.md`: one file per project card
- `public/Adhil_PK_CV.pdf`: the CV (replace the file, keep the name)
- `public/og.png`: link-preview image. It is a fixed picture showing the name, headline, title and location, so replace it (1200 × 630) if those change

## Add a project

Create a new file in `src/content/projects/`. Each file is one card on the home page.

```md
---
title: My Project
company: Company name # optional
period: 2024 – 2025 # optional
summary: One line about the project.
highlights:
  - "What you built"
  - "Another thing you built"
  - "A third"
result: The one-line outcome # optional
stack: [PHP, Laravel, MySQL]
order: 10
---
```

`order` sets the position on the page. Only the fields between the `---` lines are shown;
any text below them is kept as your notes and not published.
Any value containing `[FILL IN` is left off the site.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
One-time setup in the repository: **Settings → Pages → Source: GitHub Actions**.

The address is set by `site` and `base` in `astro.config.mjs`; change them if the repository is renamed.

`robots.txt` is published at `/portfolio/robots.txt`. Search engines only read the one at the domain root, so submit `sitemap-index.xml` directly in Google Search Console.

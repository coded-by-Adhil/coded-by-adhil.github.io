# Prompt for Claude Code

Copy everything below the line into Claude Code, run from inside your `portfolio` repo folder,
after copying this kit's files into the repo (see README steps).

---

Rebuild my portfolio in this repository from scratch. It will be hosted on GitHub Pages at
https://coded-by-adhil.github.io/portfolio/

## Stack
- **Astro** (static output) + **Tailwind CSS** + TypeScript. Static HTML is required so recruiters,
  link previews and Google can read every page.
- `astro.config.mjs`: `site: 'https://coded-by-adhil.github.io'`, `base: '/portfolio'`.
  Every internal link and asset path must respect the base.
- Remove the old Vite/React/shadcn template completely (old `src/`, unused UI components,
  the stray files `npm`, `vite`, `vite_react_shadcn_ts@0.0.0`, `gitignore.txt`, committed `dist/`).
  Show me the list before deleting.
- Add a proper `.gitignore` (node_modules, dist, .astro, .env).

## Content (do not invent anything)
- Home-page text: `src/data/site.ts`. Use it as the single source; no hard-coded copy in components.
- Case studies: `src/content/projects/*.md` as an Astro **content collection** with a typed schema
  (title, company, period, role, tags, result, stack, featured, order, summary, optional diagram).
- CV: `public/Adhil_PK_CV.pdf`. Every "Download CV" button links to it.
- Lines containing `[FILL IN ...]` must not appear on the live site: hide any paragraph or section
  that still contains `[FILL IN`.

## Design
Match `design-reference/home-page-design.html` (an HTML mockup; ignore its `<x-dc>`, `sc-for`
and `DCLogic` wrapper syntax, copy the layout, spacing, colours and typography).
- Colours: background #F6F5F1, ink #121212, muted text #55534E, borders #E3E1DA,
  cards #FFFFFF, accent #1D4ED8, accent-soft #E4EBFD, open-to-work badge #E3F3E8 / #14532D.
- Fonts (self-host with @fontsource): Space Grotesk 500/700 (headings),
  Inter 400/500/600 (body), JetBrains Mono 500 (labels, chips, dates).
- Home sections in order: sticky nav · hero with "In numbers" card · "Experience at" strip ·
  01 Selected work · 02 Experience · 03 Skills + 04 How I use AI (dark card) ·
  05 About + Education · Contact band · footer.
- **Selected work:** first featured project as a wide card with its `diagram` drawn as stacked
  boxes with arrows; the other featured projects as a 2-column grid of cards (tags, title,
  summary, result in accent colour, stack chips, "Read case study →").
  Non-featured projects plus `site.moreProjects` go in a "More projects" grid.

## Case-study pages (`/projects/[slug]`)
This is the most important part of the site. Each page:
1. Back link to Work, tags, title, one-line summary.
2. A facts bar: Role · Company · Period · Stack.
3. A large highlighted **Result** callout.
4. The diagram (if the project has one), same style as on the home page.
5. The Markdown body with comfortable reading width (~70ch), styled h2s, lists and bold.
6. "Next project →" link at the bottom, following `order`.

## Quality bar
- Fully responsive (check 375px, 768px, 1280px); no horizontal scroll on phones.
- Accessible: semantic landmarks, visible focus styles, alt text, colour contrast ≥ 4.5:1,
  `prefers-reduced-motion` respected (only subtle fade-ins, if any).
- SEO: unique `<title>` and meta description per page, Open Graph + Twitter tags,
  `@astrojs/sitemap`, `robots.txt`. Name is spelled **Adhil P K** everywhere.
- Lighthouse 95+ on performance, accessibility, best practices and SEO.

## Deployment
- Add `.github/workflows/deploy.yml` using the official `withastro/action` and
  `actions/deploy-pages` to deploy on every push to `main`.
- Update `README.md`: what the site is, how to run it (`npm install`, `npm run dev`),
  how to add a project (new .md file), how deployment works.

## How to work
Work in small steps and commit after each one with a clear message
(setup → layout & tokens → home sections → case-study pages → SEO → deploy workflow → cleanup).
Run `npm run build` before each commit and fix any errors. Do not push; I will push myself.

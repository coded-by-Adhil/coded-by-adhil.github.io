# Portfolio kit — how to use it

## What's inside
- `src/data/site.ts` — all home-page text
- `src/content/projects/*.md` — six case studies (edit these any time)
- `public/` ← put `Adhil_PK_CV.pdf` here
- `design-reference/home-page-design.html` — the approved design
- `CLAUDE_CODE_PROMPT.md` — the build brief for Claude Code

## Steps
1. **Back up the old site** (optional): `git checkout -b old-portfolio && git push -u origin old-portfolio && git checkout main`
2. **Copy the kit into the repo root:** the `src/`, `design-reference/` folders and `CLAUDE_CODE_PROMPT.md`.
   Move `Adhil_PK_CV.pdf` into `public/`.
3. **Fill in the `[FILL IN ...]` parts** in `speeki-ai.md` and `medq.md` (or leave them; they stay hidden).
4. **Run Claude Code** in the repo and paste the prompt from `CLAUDE_CODE_PROMPT.md`.
5. **Check locally:** `npm run dev`, open the URL it prints.
6. **Turn on GitHub Pages:** repo → Settings → Pages → Source: **GitHub Actions**.
7. **Push:** `git push origin main`. Watch the Actions tab; the site goes live at
   https://coded-by-adhil.github.io/portfolio/ in about 1–2 minutes.

## Updating later
- New project → add a new `.md` file in `src/content/projects/`, push.
- New CV → replace `public/Adhil_PK_CV.pdf`, push.

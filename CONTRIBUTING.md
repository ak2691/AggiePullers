# Contributing

## Workflow

1. **Pick or get assigned an issue.** Every piece of work has one, and your page/area is in [docs/ROLES.md](docs/ROLES.md).
2. **Branch from `main`:** `git switch -c <your-name>/<short-topic>`, e.g. `sam/join-page`.
3. **Build in your area.** Stay inside your page file and any new components you create (`src/components/sections/<YourThing>.astro`). If you need to change a **shared** file, mention it in your PR. Shared files: `global.css`, `BaseLayout`, `Navbar`, `Footer`, `ui/*`, `content.config.ts`.
4. **Before pushing:** `npm run format` and `npm run build` must pass.
5. **Open a pull request** to `main`, fill in the template, and add desktop and mobile screenshots. CI must pass, and one reviewer approves.
6. Merging to `main` deploys the live site, so only merge reviewed work.

## Rules

- **Never invent facts.** No made-up sponsors, tiers, members, results, specs or quotes. Use `<Placeholder>` until the team confirms.
- **Use the design tokens.** Write `bg-maroon` and `text-ink`, never `bg-[#500000]`. Changes to tokens go through whoever is handling the design system.
- **Use `url()` for every internal link and `/public` asset**, or links break on GitHub Pages.
- **Accessibility:** real `alt` text, visible focus states, everything usable by keyboard, sufficient contrast.
- **Images:** export web-sized (≤ 2400px wide, JPG/WebP), use descriptive filenames (`2026-tractor-pull-front.jpg`), and put them in the right `public/images/<subject>/` folder.
- **Never commit secrets** or private info (personal phone numbers, sponsor agreements, confidential drawings).

## Design direction

**Not decided yet.** The team will agree on fonts, layout and style before any page gets designed. Until then, keep pages plain and only use the brand colors in `src/styles/global.css`. References and options are in the [brief](docs/project-brief.md) §3–4.

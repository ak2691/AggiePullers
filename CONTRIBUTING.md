# Contributing

## Workflow

Anything on `main` goes live within a couple of minutes, so pick the right path:

**Small, agreed-on changes: push straight to `main`.** Typos, a link, a content update the team already agreed on.

1. `git pull` first.
2. Run `npm run format` and `npm run build`; both must pass. Direct pushes skip CI, and a broken build blocks the next deploy.
3. Commit and `git push`. Mention it in the team chat.

**Everything else: use a pull request.** New sections, anything visual or layout-related, shared files, or anything you're unsure about.

1. Pick or get assigned an issue. See [docs/ROLES.md](docs/ROLES.md) for the suggested split.
2. Branch from `main`: `git switch -c <your-name>/<short-topic>`, e.g. `sam/join-page`.
3. Stay in your area: your page file plus any new components (`src/components/sections/<YourThing>.astro`). If you change a **shared** file (`global.css`, `BaseLayout`, `Navbar`, `Footer`, `ui/*`, `content.config.ts`), say so in the PR.
4. `npm run format` and `npm run build` must pass.
5. Open a PR to `main` with desktop and mobile screenshots. CI must pass, and someone other than you approves before merging.

**Never force-push (`git push --force`) to `main`.**

## Rules

- **Never invent facts.** No made-up sponsors, tiers, members, results, specs or quotes. Use `<Placeholder>` until the team confirms.
- **Use the design tokens.** Write `bg-maroon` and `text-ink`, never `bg-[#500000]`. Changes to tokens go through whoever is handling the design system.
- **Use `url()` for every internal link and `/public` asset**, or links break on GitHub Pages.
- **Accessibility:** real `alt` text, visible focus states, everything usable by keyboard, sufficient contrast.
- **Images:** export web-sized (≤ 2400px wide, JPG/WebP), use descriptive filenames (`2026-tractor-pull-front.jpg`), and put them in the right `public/images/<subject>/` folder.
- **Never commit secrets** or private info (personal phone numbers, sponsor agreements, confidential drawings).

## Design direction

**Still a draft.** The homepage shows the current direction, and [design-direction.md](docs/design-direction.md) explains it. Match it on new pages, and use the fonts and colors in `src/styles/global.css`. References are in the [brief](docs/project-brief.md) §3–4.

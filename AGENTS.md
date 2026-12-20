# Notes for AI assistants (Codex, Claude, etc.)

Codex reads this file automatically. Claude Code reads it through `CLAUDE.md`.

## Project

Website for the **Aggie Pullers**, Texas A&M's ASABE International Quarter Scale tractor team. Astro 7, TypeScript, Tailwind CSS v4. Every push to `main` deploys to GitHub Pages.

Background: `docs/project-brief.md` (goals, brand, references), `docs/club-facts.md` (facts with sources), `docs/design-direction.md` (the look so far).

## The one rule

**Don't work on `main`.** Use a branch and a pull request. Never push to `main` or force-push.

## Guidelines

Creative ideas are welcome. Use your judgment, and do what the user asks.

- **Facts:** don't make up sponsors, people, results, specs or dates. Use `docs/club-facts.md`, or `<Placeholder>` from `@/components/ui/Placeholder.astro` when something is unknown.
- **Links and images:** use `url()` from `@/lib/url` for internal links and `/public` files, or they break on the live site.
- **Scope:** stick mostly to what the user asked for. If a change affects other pages or adds a package, tell them.
- **Look:** the homepage is the reference. Reuse its components, colors and fonts (`src/styles/global.css`) where they fit.
- **Animations:** welcome. Respect `prefers-reduced-motion`. For a fade-in on scroll, add `data-reveal` to the element.
- **Accessibility:** give images useful `alt` text, and make sure things work by keyboard and on phones.
- **Privacy:** the repo is public. No passwords, personal phone numbers or confidential files.
- **Before finishing:** run `npm run format` and `npm run build`, then tell the user what to look at.
- Explain things in plain language. Some team members are new to web development.

## Commands

`npm run dev` (local preview, http://localhost:4321) · `npm run build` · `npm run format` · `npm run preview`. Requires Node 22.23.4 or newer.

## Key paths

| What                            | Where                                  |
| ------------------------------- | -------------------------------------- |
| Pages (file = URL)              | `src/pages/`                           |
| Layout (head, nav, footer)      | `src/layouts/BaseLayout.astro`         |
| Reusable components             | `src/components/{layout,ui,sections}/` |
| Markdown content + templates    | `src/content/{projects,seasons}/`      |
| Content schemas                 | `src/content.config.ts`                |
| Site links, nav, sponsors, team | `src/data/`                            |
| Colors and fonts                | `src/styles/global.css`                |
| Images                          | `public/images/<subject>/`             |

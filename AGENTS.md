# Rules for AI assistants (Codex, Claude, etc.)

This file is read automatically by Codex. Claude Code reads it through `CLAUDE.md`. Every human on the team should know these rules too.

## Project

Website for the **Aggie Pullers**, Texas A&M's ASABE International Quarter Scale tractor team. Astro 7, TypeScript, Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions on every push to `main`.

Project context: `docs/project-brief.md` (goals, brand, references, open questions). Club facts with sources: `docs/club-facts.md`. Who owns what: `docs/ROLES.md`.

## Current status

- **The design is a draft.** The homepage is the working example, and `docs/design-direction.md` describes it. Other pages are still plain placeholders.
- Fonts and brand colors are set in `src/styles/global.css`. Do not add other fonts or colors unless the user asks.

## Design guidance

The design docs are **guidelines, not limits.** Creative ideas are welcome.

- **Read the relevant docs before design work:** `docs/project-brief.md` (brand, imagery, references) and the "Design rules" here once the team adds them.
- **Stay consistent with existing pages.** Before building something new, look at how other pages and `src/components/ui/` already handle it, and reuse or extend that rather than inventing a parallel style. The homepage is the visual reference once it's approved.
- **Animations and interactions are encouraged** even if the docs don't mention them: scroll reveals, hover effects, transitions and the like. Keep them:
  - **Purposeful:** they should support the content, not distract from it.
  - **Accessible:** respect `prefers-reduced-motion` (Tailwind `motion-safe:` / `motion-reduce:`), and never hide content that only appears after an animation.
  - **Lightweight:** CSS or a small `<script>` in the component. Ask before adding an animation library (hard rule 3).
  - **Reusable:** if an effect could be used on other pages, put it in a shared component or utility and mention it, so the site doesn't end up with five different fade-ins.
  - **Scroll effect:** add `data-reveal` to section headings and photos. Don't build another one. Leave it off body text and anything at the top of the page.
- If a creative choice clearly departs from the brief or other pages, propose it and explain why rather than silently changing direction.

## Hard rules

1. **Never invent facts.** No made-up sponsors, sponsor tiers, members, officers, competition results, specs, stats, quotes, dates or contact info. Use `<Placeholder>` from `@/components/ui/Placeholder.astro` for anything not provided by the user.
2. **Stay in scope.** Only edit the files the user asked about, plus new files you create for that task. Before editing any **shared file**, stop and ask:
   - `src/styles/global.css`, `src/layouts/*`, `src/components/layout/*`, `src/components/ui/*`
   - `src/content.config.ts`, `src/lib/*`, `src/data/site.ts`
   - `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig.json`
   - anything in `.github/`
3. **No new dependencies** (`npm install <pkg>`) without the user's explicit OK.
4. **Links and assets:** every internal link and every `/public` asset path must go through `url()` from `@/lib/url`. The site is served under a base path on GitHub Pages, so a bare `href="/join"` breaks in production.
5. **Colors:** use the Tailwind token names (`bg-maroon`, `text-ink`, `bg-stone`, `text-steel`). Never hard-code hex values or arbitrary colors like `bg-[#500000]`.
6. **Content goes in content files, not page code.** Projects and seasons go in `src/content/<type>/` (copy the `_template.md`). Sponsors go in `src/data/sponsors.json`, people in `src/data/team.json`, site links in `src/data/site.ts`.
7. **Accessibility:** meaningful `alt` text on images, semantic HTML (`<nav>`, `<main>`, headings in order), keyboard-usable controls, visible focus.
8. **Git safety:** never push to `main`, never force-push, never run `git reset --hard` or delete branches. Work on a feature branch; the human opens the PR.
9. **Verify before finishing.** Run `npm run build` (includes type and content checks) and `npm run format`, and fix any errors. Then tell the user exactly what to check in the browser.

## How to work

- For anything beyond a small edit, **propose a plan first** (which files, why) and wait for approval.
- Explain changes in plain language. Several team members are new to web development.
- Prefer small, focused changes over large rewrites.

## Commands

`npm run dev` (local preview, http://localhost:4321) · `npm run build` · `npm run format` · `npm run preview`. Requires Node 22.23.4 or newer. `.nvmrc` only sets the version GitHub builds with.

## Key paths

| What                            | Where                                  |
| ------------------------------- | -------------------------------------- |
| Pages (file = URL)              | `src/pages/`                           |
| Layout (head, nav, footer)      | `src/layouts/BaseLayout.astro`         |
| Reusable components             | `src/components/{layout,ui,sections}/` |
| Markdown content + templates    | `src/content/{projects,seasons}/`      |
| Content schemas                 | `src/content.config.ts`                |
| Site links, nav, sponsors, team | `src/data/`                            |
| Brand colors                    | `src/styles/global.css`                |
| Images                          | `public/images/<subject>/`             |

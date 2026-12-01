# Roles & Workflow

These are **guidelines, not strict rules.** The split exists so two people don't build the same thing at once. Swap areas, pair up, or help each other whenever it makes sense. Just say so in the team chat, and assign yourself on the GitHub issue, so nobody duplicates work.

## Suggested split

| Area                                      | Main files                                                                             | Who                      |
| ----------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------ |
| Project coordination, deploy, `AGENTS.md` | GitHub settings, `.github/`, `AGENTS.md`                                               | Lead                     |
| Design system + **Home**                  | `src/styles/global.css`, `src/components/ui/`, `src/pages/index.astro`                 | Dev A                    |
| **Support** + **Join**                    | `src/pages/support.astro`, `src/pages/join.astro`, `src/data/sponsors.json`, `site.ts` | Dev B                    |
| **Engineering, Competition, News, About** | `src/pages/…`, `src/content/`, `src/data/team.json`, `public/images/`                  | Dev C                    |
| Nav + Footer                              | `src/components/layout/`                                                               | Lead (or whoever's free) |

The one thing worth keeping: **have one go-to person for the shared design pieces** (`global.css`, `components/ui/`). Anyone can propose changes there, but routing them through one person keeps the site looking consistent.

## Phases

0. **Decide the design together.** Fonts, light/dark, photo style, which references. Write the decisions into a "Design rules" section of `AGENTS.md`, so every AI session follows them.
1. **Design first, content in parallel.** The design system and homepage get built and approved by the team. Meanwhile, others gather donation, sponsor and recruiting info, export photos from Adobe Express, and fill in content files (`draft: true`). GitHub Pages is already live.
2. **Build the remaining pages** using the shared components. Match the homepage's style.
3. **Launch:** content pass, mobile and accessibility checks, custom domain.

## Working with Claude / Codex

- `AGENTS.md` is the contract. Both tools read it automatically. If an AI keeps doing something wrong, add a rule there (by PR).
- Name your files in every prompt: _"Only edit `src/pages/join.astro` and new files in `src/components/sections/`. Use the components in `src/components/ui/`. Plan first."_
- Use the homepage as the visual reference: _"Match the style of `src/pages/index.astro`."_
- Small, agreed-on fixes can go straight to `main` after `npm run build` passes. Anything bigger or visual: one branch per task (`name/topic`), a small PR, desktop and mobile screenshots. See [CONTRIBUTING.md](../CONTRIBUTING.md).

## Reviewing a PR (anyone)

Anyone can review and approve. Spreading reviews around also helps everyone learn the whole codebase.

1. **CI is green.** If not, send it back.
2. **Files changed tab:** does it only touch what the PR says? Any shared file (`global.css`, `layouts/`, `ui/`, `content.config.ts`, `package.json`, `.github/`) needs a reason.
3. **Screenshots:** does it match the homepage and design rules on desktop and mobile?
4. **Facts:** any names, numbers, sponsors or quotes the team didn't provide? They must be `<Placeholder>`.
5. **Click through it locally** when it's visual or interactive: `gh pr checkout <number>` → `npm install` → `npm run dev`. Check links, the mobile menu (narrow the window) and keyboard Tab navigation.
6. **Squash and merge.** It goes live in about 2 minutes; check the Actions tab, then the live site.

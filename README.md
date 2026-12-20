# Aggie Pullers Website

Website for the **Texas A&M Aggie Pullers**, the ASABE International Quarter Scale Tractor team.

Built with [Astro](https://docs.astro.build), TypeScript and [Tailwind CSS](https://tailwindcss.com/docs). Hosted on GitHub Pages.

- **AI assistant rules:** [AGENTS.md](AGENTS.md)
- **Project brief:** [docs/project-brief.md](docs/project-brief.md)
- **Who owns what:** [docs/ROLES.md](docs/ROLES.md)
- **How we work:** [CONTRIBUTING.md](CONTRIBUTING.md)

## Setup

1. Install [Git](https://git-scm.com), [VS Code](https://code.visualstudio.com) and [Node.js](https://nodejs.org) **22.23.4 or newer**. Check yours with `node -v`; if it is older or missing, install the LTS version. Accept VS Code's recommended extensions when prompted.
2. Clone and install:

   ```bash
   git clone https://github.com/ak2691/AggiePullers.git
   cd AggiePullers
   npm install
   ```

3. Run `npm run dev` and open http://localhost:4321.

## Commands

| Command           | What it does                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Local dev server with hot reload (drafts visible)    |
| `npm run build`   | Type/content check, then production build to `dist/` |
| `npm run preview` | Serve the production build locally                   |
| `npm run format`  | Auto-format everything with Prettier                 |

## Project structure

```
public/images/      photos & logos by subject (team, tractors, engineering, competition, sponsors, brand)
src/
  components/
    layout/         Navbar, Footer
    ui/             small reusable pieces: Button, Section, PageHeader, Placeholder
    sections/       larger page sections (photo carousel, …) built per feature
  content/          Markdown: projects/, seasons/ (each has a _template.md)
  content.config.ts schemas for all content (build fails on bad data)
  data/             site.ts (nav, links, contact), sponsors.json, team.json
  layouts/          BaseLayout: <head>, SEO, nav, footer
  lib/              helpers: url() for links, content queries
  pages/            one file per route
  styles/global.css brand colors and fonts: the single source of truth
docs/               brief, club facts, design direction, roles, original plan PDF
```

## Adding content

No page code needed. The build validates every file against `src/content.config.ts` and names the broken file if a field is missing.

- **Engineering project / competition season:** copy the `_template.md` in `src/content/projects/` or `seasons/`, rename it (the filename becomes the URL) and fill it in. Keep `draft: true` until the facts are verified; drafts only show in `npm run dev`.
- **Sponsors:** `src/data/sponsors.json`, only confirmed sponsors with logo permission, and no `tier` until tiers are confirmed.
- **Officers / advisors:** `src/data/team.json`, only people who agreed to be listed.
- **Donate link, socials, email, interest form:** `src/data/site.ts`. Empty values are hidden.
- **Images:** `public/images/<subject>/`, web-sized (≤2400px), descriptive filenames.

## Deployment

Every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`).

- **First time:** repo **Settings → Pages → Source: GitHub Actions**.
- **Until a custom domain exists:** the site lives at `https://<owner>.github.io/<repo>/`.
- **Custom domain:** add it under Settings → Pages, set the DNS records at the registrar, then set repo variables `SITE=https://<domain>` and `BASE=/`.

## Ownership

The repo should eventually move to a team-owned GitHub organization with at least two officer admins. See the brief, §8.

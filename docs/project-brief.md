# Aggie Pullers Website: Project Brief

Consolidated from everything the team has given us so far (as of 2026-12-01).
Sources:

- `docs/Aggie_Pullers_Website_Implementation_Plan.pdf`: 14-page design and implementation plan
- The team's brand guidelines sheet (image; the original lives in the team's Adobe Express)
- The team's goals message
- Reference sites the team picked

When sources disagree, **the team's own goals and brand guidelines win over the PDF.**

## 1. Identity

- **Public name:** Aggie Pullers (Texas A&M University). The PDF calls the team "TAMU ASABE IQS"; use that only to describe the competition affiliation (ASABE International Quarter Scale Tractor Student Design Competition).
- **Brand voice:** "Not a copy of TAMU." Semi-professional hard workers who get difficult things done in minimal time and enjoy it. They don't win every time; their strength is relentless weekly improvement.
- **Messaging:** members are adaptable, intelligent and relentless. "As a team, we win, lose, and overcome challenges together... teach the next generation of Aggie innovators."

## 2. Goals (the team's own words, in priority order)

1. **Donors:** one place to learn how to donate and how to stay updated with the team.
2. **Recruiting:** inform and recruit students with visually striking media; a clear value proposition for new members.
3. **Stakeholder updates:** events and accomplishments.
4. **Sponsors:** advertise and thank sponsors.

Audiences, in the brand sheet's order: sponsors, students, judges, faculty.

- **Judges** get to know the team through the report, so the site is often their first impression. That argues for real engineering substance.

### What this changes from the PDF

- **Donate / Support is a first-class destination.** The PDF never mentions donations. Add a Support page or combine it with Sponsors ("Support us": donate + sponsor + thank-you wall), and put a Donate button in the nav.
- **News / Updates is in scope.** The PDF lists news as a future enhancement; goal 3 makes it core. Use a simple Markdown news feed.
- **Stay updated:** social links, plus a newsletter or mailing list signup if the team has one (TBD).

## 3. Brand (from the team's brand sheet; overrides the PDF)

### Colors

| Name                    | Hex                   | Notes                                                                                                             |
| ----------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Maroon                  | `#500000`             | Primary. Matches official Aggie Maroon.                                                                           |
| White                   | `#FFFFFF`             | Primary                                                                                                           |
| Dark Grey               | `#202020`             | Matches TAMU secondary. The PDF's `#17191C` is replaced by this.                                                  |
| Light grey tints        | ~`#F2F2F2`, `#707070` | Shown as tints on the sheet                                                                                       |
| Navy / periwinkle tints | ~`#2E3A55`, `#A9B4D6` | Shown as tints of Dark Grey on the sheet. Use rarely.                                                             |
| Warm stone background   | ~`#D6D3C4`            | Brand sheet background. Same as TAMU secondary `#D6D3C4`. Good for light sections instead of the PDF's `#F4F3F0`. |

TAMU's own guidance (marcomm.tamu.edu brand colors): maroon and white about 60–75% of the time, secondary neutrals 20–30%, accents (`#3C0000`, `#732F2F`) 5–10%. "Bold simplicity... use contrast wisely."

### Typography

- The sheet says to follow the A&M brand guide, with handwritten-style fonts on occasion to match the logo.
- Header weights: Extra-light for minor details, Book for subheadings, Medium/Bold for headings.
- The sheet shows a condensed display font and a wide geometric primary font, but doesn't name them. **TODO: get exact font names from the Adobe Express file.**
- The PDF suggests Oswald + Inter + IBM Plex Mono. **Not decided:** pick with the team.

### Logo

- Full logo: a chain-wreath roundel with "AGGIE PULLERS" and a thumbs-up hand, plus a Texas flag and a checkered flag. Simplified version: the roundel only.
- The sheet notes that the full logo is large and hard to adapt. Lean on other elements and alternate logos.
  - Nav and favicon: the roundel.
  - Footer and hero: the full logo, sparingly.
- **TODO: SVG or high-res PNG logo files.**
- Don't use official TAMU marks unless licensing is confirmed.

### Imagery

- Bright color, high contrast.
- Mostly the team focused and working: vertical shots, close-ups, faces, conversations, crowds working on the tractor.
- Mood: bright and fast; teamwork, diligence, speed, movement.
- All photos are in the team's Adobe Express. **TODO: export originals at full resolution** (not screenshots).

## 4. Visual direction (reference sites)

> **Status: NOT DECIDED.** These are references and one possible direction, to discuss with the team. The site currently has no design applied on purpose.

1. **[TAMU Drillbotics](https://www.tamudrillbotics.com/) (see also [/sponsors](https://www.tamudrillbotics.com/sponsors)): team favorite.**
   - Blueprint grid, crosshair marks, monospace labels (`TIER · 01 / 04`), numbered sections.
   - Subsystem status panel.
   - Tiered sponsors page.
   - Maroon used as a sparing accent.
2. **[TAMU SAE](https://www.tamusae.org/): second favorite.**
   - Full-screen action-photo hero with very large type.
   - Photo-forward sections.
   - Maroon nav. Avoid its rounded-card grids.
3. **[UConn Formula SAE](https://uconnformulasae.com/about.html): also liked.**
   - Utility strip above the nav (socials + Donate).
   - Separate history and results pages.
4. **[TAMU Visual Style](https://marcomm.tamu.edu/creative-platform/visual-style/) (team-recommended):** TAMU's official colors, fonts and photo rules. Use it for proportions and consistency, but the brand sheet says not to copy TAMU.
5. Brand sheet references: [TAMU Mechanical Engineering](https://engineering.tamu.edu/mechanical/index.html), [Subaru Motorsports](https://www.subaru.com/motorsports.html).

**One possible direction (proposal only):** a Drillbotics-style technical system (grid, mono labels, numbered sections) on maroon, white, `#202020` and stone, broken up by full-bleed, bright, high-contrast action photos (TAMU SAE / Subaru Motorsports energy). It should feel gritty and hard-working, not polished corporate.

## 5. Proposed site map (draft, needs team sign-off)

| Page        | Purpose                                                                            | Goal      |
| ----------- | ---------------------------------------------------------------------------------- | --------- |
| Home        | Photo hero, who we are, highlights, latest news, sponsor strip, Join + Donate CTAs | all       |
| About       | Mission, history, officers/advisors, subteams                                      | 2, 3      |
| Engineering | Tractor and subsystems; per-subsystem pages                                        | 2, judges |
| Competition | ASABE IQS overview, archive by year, results                                       | 3         |
| News        | Events and accomplishments feed                                                    | 3         |
| Support     | How to donate, sponsor, stay updated; sponsor thank-you wall                       | 1, 4      |
| Join        | Value proposition, roles, time commitment, interest form                           | 2         |

Decided (2026-12-01): Support and Sponsors are **one Support page**: donate, sponsor, stay updated, and the sponsor thank-you wall. The nav links to it as "Support" with a Donate button.

## 6. Tech (from the PDF, unchanged)

- Astro + TypeScript + Tailwind CSS.
- Content in Markdown/JSON (`src/content`, `src/data`).
- GitHub Pages with a GitHub Actions deploy.
- Custom domain bought by the agriculture department/team (TBD).
- No database or login. Homepage first, approved, then the remaining pages.

### Static site: no server, no database

The site is plain HTML built from files in the repo. Git is effectively the database: edit a Markdown/JSON file, push, and the site rebuilds. This keeps hosting free and leaves nothing to maintain after members graduate.

Dynamic-sounding features use third-party services, linked from `src/data/site.ts`:

| Need                        | Approach                                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Donations                   | Link to a giving page (Texas A&M Foundation or the department's; ask the agriculture department). Never process payments on the site. |
| Join / interest form        | Google Form or Microsoft Form, linked or embedded (`joinFormUrl`).                                                                    |
| Contact / sponsor inquiries | `mailto:` a team email, or a form service like Formspree.                                                                             |
| Stay updated                | Mailchimp / Buttondown / a signup form (`newsletterUrl`), plus social links.                                                          |
| Videos, Instagram           | Embed YouTube or Instagram posts directly.                                                                                            |

A server or database would only be needed for member logins, on-site payments, or user-generated content. None of these are goals; if one comes up, prefer a third-party service. **Later option:** if non-technical officers need to post news without Git, add a Git-based CMS (Decap CMS, Pages CMS) after launch. It's still no server.

## 7. Hard rules

- **Never invent** sponsors, tiers, members, results, specs or history. Use clearly labeled placeholders.
- Only verified sponsor info and approved logos. No sponsor tiers until the team confirms them.
- No private contact info, sponsor agreements or confidential drawings in the public repo.
- Confirm members are OK with identifiable photos.
- Accessibility: contrast, alt text, keyboard navigation, focus states.

## 8. Open items

- [ ] Export photos and logo files from Adobe Express
- [ ] Exact font names from the brand sheet
- [ ] Sponsor list and whether tiers exist (asking the team)
- [ ] Donation method/link (university giving page? direct?) and any mailing list
- [ ] Domain name (agriculture team purchasing)
- [ ] Officers, advisors, competition results, history

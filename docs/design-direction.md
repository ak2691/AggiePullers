# Design direction (draft)

> **Status: draft.** The homepage is the working example. These are suggestions, not rules, so try things.

## The idea

Open with one big, dark action photo and a huge headline. Below it, keep the page bright, simple and photo-led. It should feel like a working student shop: confident and hands-on, not corporate.

## Look

| Part             | Draft choice                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| Headlines        | Anton, uppercase, very large                                                                     |
| Body text        | Archivo, regular and medium                                                                      |
| Handwritten note | Permanent Marker, slightly tilted, best for short asides                                         |
| Colors           | Existing tokens only: maroon, white, ink, stone, steel                                           |
| Shapes           | Square corners, flat color blocks, no shadows or gradients                                       |
| Buttons          | One main style: maroon on light, white on dark                                                   |
| Photos           | Large and bright: pulling, shop work, faces. Full-width or half-width, not small thumbnail grids |

## Homepage sections, in order

1. Full-screen tractor photo, headline, Join button. Donate is always in the nav.
2. Who we are, in two sentences.
3. Tractor photo carousel (below).
4. What the judges score.
5. Join, next to a shop photo.
6. Support, next to sponsor logos.

## Tractor carousel

A side-view tractor tows three photos in, stops so people can look, then drives off. Three sets take turns: the shop, the pit, the competition. Homepage only.

- Needs a pause button, and must stay still under `prefers-reduced-motion`.
- All photos must be reachable without waiting for the animation.
- CSS or a small script, no new package.
- Mix wide, standard and tall photos. They all get the same height.
- The tractor is drawn from photos of number 19: silver frame, engine over the rear wheels, orange case. Orange is only for this drawing.

## Scroll effect

Section headings and photos fade in once as you reach them: add `data-reveal` to the element. Body text, the top of the page and the carousel stay as they are.

## Better to skip

- The Drillbotics look: `01 / 02` section labels, typewriter font, blueprint grid lines. It reads as AI-generated.
- Rounded card grids, glowing effects, and an icon on everything.
- Copying a reference site's layout, wording or slogan.

## Writing

Plain and specific. Say what the team does, not how great it is. Skip slogans that could belong to any team.

Use the club's own lines first: "Fabricate your future" (their tagline) and "Bring the drive; we'll teach you the rest."

Other lines on the homepage: "We build the tractor", "In the shop and at the competition", "pulling is only part of it".

Facts and sources are in [club-facts.md](club-facts.md).

# Spring Gloss · Fingerbrush Care Iconic

Exercise 2 of the Olivia Garden case study: the web page for the Spring Gloss limited edition, built from my Figma design (exercise 1).

## Focus section: the Hero

The brief asked for one section from exercise 1. I coded the full page so the layout and transitions could be tested in real conditions, with the **Hero** as the main focus.

I picked it because it carries the core visual idea of the edition (the drop shape, the lighting, the four shades) and concentrates the main technical challenges: scroll-driven transitions, keyboard navigation, mobile adaptation, reduced-motion handling, and a clean fallback without JavaScript.

The surrounding sections (The story, Six reasons, Counter) are included to give the hero its full page context.

## How to open it

Open `index.html` directly in a browser. No build step and no local server required.

## Folder structure

```
index.html
README.md
assets/
  scss/           the styles in Sass, one file per section
  style.css       compiled from scss/
  js/             the script, one file per section or component
  script.js       compiled from js/
  fonts/          Albert Sans (embedded in a CSS file) and its licence
images/           packshots and salon photos (WebP)
  svg/            logo, icons, drop
lib/              empty, no library needed in the end
```

## Technical choices

- **Code reuse.** I reused and adapted navigation, footer and slider from my previous projects, which allowed me to spend more time refining the animations, edge cases, and overall polish.
- **Sass partials & custom properties.** The styles are split into partials by section (compiled to `style.css`) for easier reading and maintenance, while colours, spacing, and typography stay in CSS custom properties mapped to Figma tokens, with `clamp()` and two breakpoints (`960px` and `760px`).
- **Vanilla JavaScript.** A single deferred script with zero external libraries. The hero and "Six reasons" pin via `position: sticky`; JS tracks scroll progress and toggles classes while CSS handles the movement.
- **Semantic HTML & accessibility.** One `h1` in the hero, an `h2` per slide and section, `h3` for beats and features. Full keyboard navigation on pagination bullets and menu, visible focus states, skip link, and `prefers-reduced-motion` support.
- **One SVG drop.** A single SVG path reused across overlays, pagination bullets, CTA button, and the mobile menu mask.
- **Local file support.** Because browsers block local fonts and ES modules over `file://`, the variable font is embedded in base64 and the script runs as a standard deferred file so the page works with a double-click.
- **Performance.** WebP images with explicit `width`/`height`, lazy loading below the fold, mobile-sized assets, and SVGO-optimised icons.

## Assets

- **Packshots, logo & icons:** Olivia Garden (case study files).
- **Salon photos:** Olivia Garden placeholders from another edition (credited on the page).
- **Font:** Albert Sans, SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).

## SEO

- Title, description, canonical, Open Graph and Twitter tags with a 1200 × 630 share image, and the product in JSON-LD (`ProductGroup` with the four shades as variants).
- The page is set to `noindex, nofollow`: it's a prototype for the case study, it shouldn't show up in Google.

## AI usage

I used Claude (Anthropic) during development. The text across the page and this README was largely generated from my rough notes, and I used it to help structure ideas, refactor parts of the JS, and check details like SEO, heading hierarchy (`h2`), and ARIA attributes (`aria-expanded`, `aria-controls`). It also suggested base64-encoding the font to avoid local `file://` loading issues.

## What I would improve with more time

- Replace placeholder salon photos with real shots for each shade.
- Test across more physical devices, especially Safari on iOS (sticky sections and CSS masks).
- Switch back to standard WOFF2 files and ES modules once deployed on a server.

## Bonus: WordPress / ACF architecture

In production, this page maps to an ACF Flexible Content field with one layout per section so the marketing team can build future editions independently:

- **Edition slider (hero):** Opening slide fields (label, two-part title, intro, CTA link) + a **Shades** repeater (name, restricted palette colour picker, hook, copy, packshot, salon photo, credit). Bullets and scroll progress generate dynamically from the repeater.
- **Story:** Label, title, beats repeater (2–4 rows of title + copy), two images, and credit.
- **Features:** Label, title, and a repeater (up to 6 items) with an icon select, title, and copy. Callout dot coordinates stay locked in the template since they depend on the packshot.
- **Counter:** Label, title, copy, CTA link, with specs pulled directly from the product post to avoid duplicate data entry.
- **Options page & template locks:** Shared links/footer in an options page; drop shape, lighting, animations, fonts, brand colours, and heading levels locked in the template. Text fields set to *Translate* in WPML; assets and colours set to *Copy*.
# D3 Market Soluciones · Landing

## Direction

A Spanish language agency landing for Peruvian business owners exploring services from their phone or desktop. Preserve the original multicolor logo and blue identity, with a bright background that makes the original device mockups prominent.

## Color

Original identity: blue #004192, red #F40E0F, yellow #f7b804, white. CSS tokens expressed in OKLCH in `src/styles/global.css`. Blue carries navigation, calls to action, featured plan and final contact section; yellow marks emphasis; red is used sparingly. Blue tinted neutrals for secondary backgrounds and borders.

## Typography

Manrope, selected from Google Fonts for sturdy, approachable letterforms and a compact agency voice. Self-hosted variable Latin font. Bold display text with -0.035em tracking. Hero capped at 68px, secondary display at 43px, body at 15px. Smaller details increase on small screens where needed.

## Layout and components

- Responsive one-page structure with anchor navigation.
- Split hero with original responsive website mockup, restrained geometric orbit, original logo.
- Interactive service explorer rather than repeated feature cards.
- Process as a real three-step sequence.
- Three plan cards for direct comparison, pricing from reference with availability note.
- Native details FAQ, labeled contact form that prepares a WhatsApp message.
- Solid button styles, 7px button corners, 12px panel corners, visible focus.

## Behavior

Keyboard service tabs, collapsible mobile navigation, Escape dismissal, reduced motion, static content visible before JS, no data persistence or analytics. Contact form opens WhatsApp with a prepared message; the visitor sends it themselves.

## Astro implementation

Static Astro project with a layout and one component per landing section. Browser behavior is bundled from `src/scripts/landing.js`; source assets live in `public/assets/`. The generated `dist/` directory is not edited directly.

# Jekyll Rebuild Design Spec

This file is the source handoff for recoding the current Next site in Jekyll. The goal is visual parity, not a redesign. Keep the page structure, colors, spacing, typography, and section order as close to the current implementation as possible.

## Source Files To Mirror

- Page composition: `app/page.tsx`
- Section order registry: `lib/sections.config.ts`
- Copy and data: `lib/sitetext.ts`
- Global tokens and utilities: `app/globals.css`
- Layout fonts and metadata: `app/layout.tsx`
- Section components: `components/sections/*.tsx`

## Overall Page Order

Render the homepage sections in this exact order:

1. Navbar
2. Hero
3. Services
4. Seniors strip
5. Team
6. Practice information
7. Testimonials
8. Contact
9. Footer

The current Next app renders every enabled entry from `homeSections`. In Jekyll, use includes in the same order, for example:

```liquid
{% include navbar.html %}
{% include hero.html %}
{% include services.html %}
{% include seniors.html %}
{% include team.html %}
{% include practice-info.html %}
{% include testimonials.html %}
{% include contact.html %}
{% include footer.html %}
```

## Content Data Model

Move `lib/sitetext.ts` into a Jekyll data file such as `_data/sitetext.yml`. Preserve the same hierarchy:

- `meta`
- `nav`
- `hero`
- `specializedCare`
- `seniors`
- `team.members`
- `testimonials.reviews`
- `contact`
- `practiceInfo.groups`
- `footer`

Use Liquid loops for arrays:

- Team members
- Testimonials
- Contact reason options
- Practice info groups and items

## Global Design System

### Brand Feel

The site should feel like a calm clinical sanctuary: professional physiotherapy, soft botanical movement, airy surfaces, high trust, and restorative energy. Do not make it look like a generic medical template or a dense clinic admin dashboard.

### Color Tokens

Use these exact colors as CSS variables in the Jekyll theme:

```css
:root {
  --color-background: #fdfaf5;
  --color-surface: #fdfaf5;
  --color-surface-container-lowest: #ffffff;
  --color-surface-container-low: #f9f7f2;
  --color-surface-container: #f4f1eb;
  --color-surface-container-high: #ebe8e0;
  --color-surface-container-highest: #e0e2ed;
  --color-primary: #0059bb;
  --color-primary-container: #0070ea;
  --color-on-primary: #ffffff;
  --color-on-surface: #181c23;
  --color-on-surface-variant: #414754;
  --color-secondary-container: #a4c1ff;
  --color-on-secondary-container: #2f4e85;
  --color-outline-variant: #c1c6d7;
}
```

Common utility styles:

```css
body {
  background: var(--color-background);
  color: var(--color-on-surface);
  font-family: "Manrope", sans-serif;
}

.font-headline {
  font-family: "Noto Serif", serif;
}

.gradient-cta {
  background: linear-gradient(135deg, #0059bb 0%, #0070ea 100%);
}

.botanical-overlay {
  mix-blend-mode: multiply;
  pointer-events: none;
  animation: drift 20s ease-in-out infinite alternate;
}

@keyframes drift {
  0% { transform: scale(1.1) rotate(0deg) translate(0, 0); }
  50% { transform: scale(1.15) rotate(2deg) translate(10px, 10px); }
  100% { transform: scale(1.1) rotate(-1deg) translate(-5px, 5px); }
}

.material-symbols-outlined {
  font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
```

### Fonts And Icons

Load these in the Jekyll layout head:

```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;700&family=Manrope:wght@400;500;600;800&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
```

Use Noto Serif for brand text and major headings. Use Manrope for body, form labels, buttons, cards, and metadata.

### Responsive Container Rules

- Use `max-width: 80rem` / `max-w-7xl` for broad content sections.
- Use horizontal padding equivalent to `px-8`.
- Use generous vertical rhythm: most sections are `py-24`; practice info is `py-16`; seniors strip is `py-20`.
- Mobile layouts stack vertically. Desktop layouts switch at roughly `768px` and `1024px`.

## Section Specifications

### 1. Navbar

Purpose: fixed top navigation and primary booking CTA.

Layout:

- Fixed at top, full width, `z-index: 50`.
- Background: white at 80% opacity with backdrop blur.
- Inner container: `max-width: 80rem`, horizontal padding `2rem`, vertical padding `1rem`.
- Use flex row: brand left, nav links center/right, CTA right.
- Hide nav links below medium breakpoint. Keep brand and CTA visible.

Visuals:

- Brand: Noto Serif, `text-2xl`, bold, blue.
- Links: Noto Serif, `text-lg`, wide tracking.
- First link should look active: blue text and hover underline/bottom border.
- CTA: pill button, gradient background, white text, medium shadow.

Anchors:

- Services: `#services`
- Team: `#team`
- Booking CTA: `#contact`

### 2. Hero

Purpose: first-viewport identity and conversion section.

Layout:

- `section` with `position: relative`, `min-height: 850px`, flex centered vertically, overflow hidden.
- Background: `--color-background`.
- Full-section decorative botanical image positioned absolute inset 0 behind content.
- Content container sits above image with `z-index: 10`.
- Text block max width about `48rem`; centered on mobile, left aligned from medium breakpoint.

Botanical asset:

```text
https://lh3.googleusercontent.com/aida-public/AB6AXuDtXfWk9GSK6ESv8H_4vhjP9ESVN6zaeGfH2sSCtmX2CGwKP1yITIaPgDrnBRr8SMs57OYql4Xte3uKUxHW-U_uEcYTEIKmVxdzL3EeylcU8NYCpfaxUYTL_9pKpjHvyL9_ErBuLaxLdpxt7gGuzCubISPE2UMLphRLBKRP5JFVNcA7R2hjn3C2A0WerYb39AIDCaxDqNC07r8tLHep8tonP1kBz7pG1L-JCLvKicCD7cIy7GHQpz_I3Cvs7ZVa9QidDJLP1vJd8yw
```

Image styling:

- Width and height 100%.
- `object-fit: cover`.
- Scale around 1.1.
- Opacity 20%.
- Apply `.botanical-overlay`.

Text:

- Tagline: primary blue, uppercase, bold, Manrope, `letter-spacing: 0.2em`, small.
- H1: Noto Serif, primary blue, `text-6xl` mobile and about `text-9xl` desktop, tight line height.
- Second title line is italic.
- Body copy: muted surface text, `text-xl` mobile and `text-2xl` desktop, relaxed line height, max width around `42rem`.

Buttons:

- Stack on mobile.
- Row with gap on small screens and above.
- Primary: gradient pill, white text, large padding, bold, hover scale.
- Secondary: white pill, primary text, ghost border using `outline-variant` at low opacity.

### 3. Services

Purpose: three core service cards.

Layout:

- Section id: `services`.
- Padding: `py-24 px-8`.
- Background: current implementation uses `--color-background`; keep it unless intentionally matching the older outline, which used `surface-container-low`.
- Inner container: `max-width: 80rem`.
- Header left aligned with Noto Serif heading and short blue rounded divider.
- Cards grid: one column mobile, three columns at medium breakpoint.
- Gap: `2rem`.

Cards:

- White/surface-lowest background.
- Padding: `2.5rem`.
- Border radius: `0.75rem`.
- Hover lifts upward about `0.5rem`.
- No strong borders or black shadows.

Each card includes:

- Icon well: 56x56px, rounded, pale primary background.
- Material icon in primary blue, 30px-ish.
- Noto Serif card title, `text-2xl`.
- Muted body text with relaxed line height.

Current icons:

- Neck & Back Pain: `accessibility_new`
- Headaches & Migraines: `psychology`
- Orthopaedic Conditions: `skeleton`

The "learn more" links are currently commented out. Do not show them unless the content/data is updated.

### 4. Seniors Strip

Purpose: prominent offer strip for Wednesday pensioners.

Layout:

- Full-width blue band using `--color-primary`.
- Text color white.
- Padding: `py-20`.
- Minimum height: 160px.
- Inner content: flex column on mobile, row on desktop, centered vertically, space-between.
- Use gap around `1.5rem`.

Left cluster:

- Material icon `elderly`, large, secondary-container color.
- Title: Noto Serif, `text-xl`.
- Description: small, secondary-container color.

Right cluster:

- Offer pill: translucent white background, backdrop blur, white border at 20% opacity.
- CTA: white pill with primary blue text.

Mobile caution: if the offer text gets tight, allow wrapping or stack the offer and CTA.

### 5. Team

Purpose: profile section for the clinician.

Layout:

- Section id: `team`.
- Padding: `py-24 px-8`.
- Background: `--color-background`.
- Inner max width: about `64rem`.
- Header centered with large Noto Serif heading and supporting copy.

Member layout:

- If one member: center a single card with max width around `36rem`.
- If multiple members later: responsive grid, one column mobile, two columns desktop, large gaps.

Image card:

- Rounded corners: currently `rounded-2xl`.
- Background: `surface-container-high`.
- Overflow hidden.
- Image aspect ratio: 4 / 5.
- Object-fit: cover.
- Start grayscale; remove grayscale on hover.
- Soft shadow.

Overlay buttons:

- Position bottom right.
- Two circular 48x48px buttons.
- White background, primary icon.
- Hover flips to primary background with white icon.
- Icons: `mail`, `calendar_today`.

Text:

- Name: Noto Serif, `text-3xl`.
- Role: primary blue, bold, uppercase, small, wide tracking.
- Bio: muted, `text-lg`, italic, relaxed line height.

Team image URL is currently remote in `_data/sitetext.yml` equivalent. Keep the same URL unless a local asset is supplied.

### 6. Practice Information

Purpose: compact service metadata from the practice profile.

Layout:

- Padding: `py-16 px-8`.
- Background: `--color-background`.
- Thin top boundary using `outline-variant` at about 15% opacity.
- Inner max width: `80rem`.
- Heading: Noto Serif, primary blue, `text-3xl`, centered on mobile and left aligned on desktop.

Grid:

- One column mobile.
- Two columns on small screens.
- Four columns on large screens.
- Gap: `2rem`.

Group layout:

- Header row with Material icon and uppercase label.
- Items list with check-circle icon and small muted text.

Current groups:

- Accessibility: `accessible`
- Amenities: `wc`
- Planning: `calendar_month`
- Payments: `payments`

### 7. Testimonials

Purpose: horizontally scrolling Google review carousel.

Layout:

- Section id: `testimonials`.
- Padding: `py-24 px-8`.
- Background: `--color-background`.
- Header centered.
- Scroller uses flex row, gap `2rem`, horizontal overflow, snap points, no visible scrollbar.

Cards:

- Mobile width: about `85vw`.
- Desktop width: about one third of container minus gap.
- Shrink 0.
- Snap start.
- Background: `surface-container-low`.
- Rounded corners: currently `rounded-2xl`.
- Padding: `2rem`.
- Light border: `outline-variant` at about 15%.
- Flex column so reviewer footer stays at bottom.

Review card content:

- Top row: 5-star rating left, Google G badge right.
- Star icons are Material Symbols with fill enabled. Filled stars use amber `#fbbf24`; empty use light slate.
- Quote is italic muted text.
- Footer has top border at very low opacity.
- Avatar is initial in circular primary-container chip.

Controls:

- Show previous/next circular buttons when there are more than three reviews.
- Buttons are 48x48px circles with low-opacity border.
- Hover fills primary blue and turns icon white.
- Icons: `arrow_left_alt`, `arrow_right_alt`.

JavaScript needed in Jekyll:

- Scroll right every 5000ms.
- Next button scrolls by one card width plus 32px gap.
- If already at end, scroll back to start.
- Previous button scrolls left by one card width plus 32px gap.
- Use smooth scrolling.

Google reviews link:

- Centered below carousel.
- Icon: `open_in_new`.
- Link text from data file.
- Opens in new tab.

### 8. Contact

Purpose: map plus inquiry form.

Layout:

- Section id: `contact`.
- Padding: `py-24 px-8`.
- Inner wrapper: `max-width: 80rem`, centered.
- Wrapper is a two-column panel on large screens and stacked on mobile.
- Rounded outer corners: `rounded-2xl`.
- Overflow hidden.
- Large soft shadow tinted primary at low opacity.

Left column:

- Width 50% on large screens.
- Minimum height 450px.
- Flex column.
- Google Maps iframe fills available space.
- Directions link below map, blue background, white text.

Iframe source pattern:

```liquid
https://maps.google.com/maps?q={{ site.data.sitetext.contact.map.query | url_encode }}&z={{ site.data.sitetext.contact.map.zoom }}&output=embed
```

Right column:

- White background.
- Padding: `3rem` mobile-ish and `4rem` at medium.
- Heading: Noto Serif, primary blue, `text-4xl`.

Form:

- First row has full name and email in two columns at medium breakpoint.
- Reason select full width.
- Message textarea full width, 4 rows.
- Submit button full-width gradient pill.
- Inputs use `surface-container-low` background, no hard border, rounded 0.75rem, padding 1rem.
- Focus shifts to white/surface-lowest and shows a subtle primary ring.

The current form is presentational only. In Jekyll, either keep it as a static form shell or wire it to the existing base site's form provider if one exists.

### 9. Footer

Purpose: quiet closing navigation and practice information.

Layout:

- Top margin: about `5rem`.
- Background: light slate/off-white (`#f8fafc` or equivalent).
- Main grid: one column mobile, four columns desktop.
- Max width: `80rem`.
- Padding: `px-8 py-12`.
- Gap: `2rem`.
- Copyright row below with `px-8 pb-8`.

Columns:

- Brand and tagline
- Connect links
- Legal links
- Location

Visuals:

- Brand: Noto Serif, blue, semi-bold.
- Column headings: primary blue, uppercase, bold, small, wide tracking.
- Links and body text: muted slate, small, underlined links.
- Copyright: lighter muted slate.

## Exact Copy Notes

Use `lib/sitetext.ts` as the source of truth. There are mojibake encoding artifacts in comments and some strings in the current file. When converting to YAML, preserve the intended human text, not the encoding damage:

- `Evidence-Based Care â€¢ Restorative Results` should become `Evidence-Based Care - Restorative Results` or use a real bullet if the Jekyll repo uses UTF-8 cleanly.
- `Wednesday Pensionersâ€™ Day` should become `Wednesday Pensioners' Day`.
- `Â© 2026` should become `(c) 2026` or a proper copyright symbol if UTF-8 is already clean.
- Broken emoji/clap characters in testimonial text can be removed.

For maximum portability, ASCII is acceptable. Visual parity matters more than reproducing corrupted characters.

## Jekyll Implementation Plan

Recommended file structure in the target Jekyll repo:

```text
_data/
  sitetext.yml
_includes/
  navbar.html
  hero.html
  services.html
  seniors.html
  team.html
  practice-info.html
  testimonials.html
  contact.html
  footer.html
assets/
  css/
    site.css
  js/
    testimonials.js
index.html
```

Keep all reusable visual rules in `assets/css/site.css`. Keep section markup in includes. Keep copy in `_data/sitetext.yml`.

## Parity Checklist

Before considering the Jekyll rebuild complete, verify:

- Navbar is fixed, translucent, and blurred.
- Hero is 850px minimum height with pale animated botanical background.
- Hero H1 uses Noto Serif and reaches very large desktop scale.
- CTA buttons are pill-shaped with the same blue gradient.
- Section order matches the current Next app.
- Services render three cards in one row on desktop.
- Seniors strip is a full-width primary blue band.
- Team profile image is grayscale until hover.
- Practice info uses four columns on large desktop.
- Testimonials scroll horizontally, auto-advance, and rewind at the end.
- Contact section is a two-column map/form panel on desktop.
- Footer has four columns on desktop and muted slate text.
- Mobile view stacks cleanly with no text overflow.
- Fonts and Material Symbols load correctly.
- All anchors work: `#services`, `#team`, `#contact`, `#testimonials`.

## Non-Goals

- Do not redesign the brand.
- Do not introduce a landing-page hero different from the current one.
- Do not replace the botanical image with an unrelated stock photo.
- Do not add new sections unless the Jekyll base site already requires them.
- Do not change copy beyond fixing obvious encoding corruption.
- Do not make the form functional unless the target repo already has a known form backend.

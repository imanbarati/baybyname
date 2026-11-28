# DESIGN_SYSTEM.md

Official design reference for BaybyName. Every future page and component follows this file.

## 1. Project overview

- Product: BaybyName
- Type: searchable name atlas (app/product UI with an editorial reference section)
- Surface profile: App/Product UI (B3), with a Content/Editorial page for Zodiacs and About
- Platform: web, TanStack Start on Cloudflare Workers
- Users: parents and name-curious readers looking for pre-modern names with meanings and cultural origin
- Main goal: make a dense dataset browsable without feeling like a spreadsheet

## 2. Brand direction

- Visual style: warm editorial atlas, restrained
- Mood: quiet, scholarly, human
- Personality: heritage editorial
- Design concept: a field-guide atlas on warm paper where every name is a small artifact, and the only motion is a slow drift of warm light behind the page. It shows up in the serif display type, the paper palette, the low shadow elevation, and the single aurora effect.
- Adversarial-review verdict: with the name covered, the concept still reads as an atlas rather than a generic SaaS directory — the serif scale and paper tone carry it. Weakness found and fixed: the first card layout relied on borders; it was replaced with background tint plus a soft shadow.
- References: visual gallery research was not pulled for this build. Reasoning used named exemplars instead: Stripe's restraint in spacing, and the typographic hierarchy of printed almanacs.
- Voice: plain, precise, slightly literary. CTAs use a verb ("Clear all filters", "Browse all names"). Empty state explains the next action; no filler copy.

## 3. Color system

| Role | Color | Hex | Usage |
|---|---|---|---|
| 60% dominant | warm paper | #F5F0E6 | page background, aurora base |
| 30% secondary | cream surface | #FFFCF6 / #FFFDF9 | cards, panels, controls |
| 10% accent | ember | #A23E1D | buttons, links, focus, glyphs |
| supporting | ink | #2A2118 | headings and body |
| supporting | muted umber | #574C3E | secondary copy |
| soft accent | pale ember | #F0E2D8 | chips, input borders |

Rules: backgrounds are paper and cream only. Text is ink or umber. Buttons use ember with white text. Cards are separated by background contrast plus a soft hue-tinted shadow, never by borders. Borders appear only on inputs and selects. Focus uses `:focus-visible` in ember.

Computed contrast (WCAG): ink on paper 13.91:1; umber on paper 7.37:1; ember on paper 5.70:1; white on ember 6.48:1. All pass AA.

Dark mode: not shipped. If added, theme semantic tokens rather than inverting hex, use tinted near-black, raise surface lightness, lower accent chroma, and re-verify every pair.

## 4. Typography system

- Personality: heritage editorial
- Pairing: Fraunces (display, weight 600) + Mulish (body, 400/600/700). Two families, both loaded with `display=swap`.
- Why: Fraunces gives the atlas its printed character; Mulish keeps dense name lists readable.
- Scale: display `clamp(2.5rem, 6vw, 4.5rem)`; h1 `clamp(1.75rem, 3.4vw, 2.5rem)`; h2 `clamp(1.25rem, 2.2vw, 1.5rem)`; h3 1.0625rem; body-lg 1.125rem; body 1rem; body-sm 0.875rem; caption 0.8125rem; button inherits body at 700.
- Body: 16px minimum. Line-height 1.6. Measure capped at ~62ch.
- Responsive: fluid clamps; single-column grid at 420px; no clipped text.

## 5. Layout system

- Container: `min(1120px, 100% - 32px)` desktop, `100% - 24px` mobile.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px (`--s1`…`--s8`). No other spacing values.
- Grid: auto-fill name cards at 260px minimum; four filter columns → two at 760px → one at 420px.
- Page anatomy: topbar → intro (label, headline, one supporting line, result count) → filter controls → card grid or empty state → footer.
- Primary action: search is the one primary affordance on the index; "Clear all" is secondary and only appears when filters are active. Filters live in the URL so back restores state.
- Hero composition: oversized typographic (the headline is the art). No image, no split.
- Mobile: filters stack; cards go single-column; touch targets are at least 48px.
- Breakpoints: 420px, 760px, 1280px.

## 6. Component system

- Base: native CSS + semantic HTML. No component library, no icon library.
- Buttons: `.button` primary ember, `.button-quiet` secondary; min-height 48px; hover/active/focus/disabled defined once.
- Cards: `.card` anchor with full hover/focus/active states; contains name, zodiac glyph, meaning, two tags.
- Badges/tags: `.tag` small paper pill; `.chip` removable filter with accessible label.
- Navbar: `.topbar` with wordmark and three text links; current page marked with `aria-current`.
- Forms: label above input; search and four selects; `aria-live` result counter.
- Empty state: `.empty` with heading, next action, and a clear button.
- No charts or data-viz library.

## 7. Card & section style

- Style: rounded, borderless, soft shadow. Radius 6/12/20px.
- Elevation: one level for cards, a slightly stronger lift on hover. No nested elevated surfaces.
- Gradients: only the two low-opacity radial fields in the background aurora; stops stay within the approved palette. No gradient text.
- Glassmorphism: none.

## 8. Icon system

- No icon library. Zodiac glyphs are Unicode astronomical symbols (♈–♓), used as labelled decoration with `aria-hidden` where the sign name is already present.

## 9. Image & asset rules

- Logo: text wordmark "BaybyName" with the last word in ember; no image asset.
- No photography or generated images in this build. Future imagery should be real, not decorative placeholders, and must declare dimensions.

## 10. Animation & interaction system

- Library: CSS only.
- The single effect: `.aurora::before/::after` radial fields drift via `transform: translate3d()` over 34s/42s alternate; opacity 0.5; `will-change: transform`.
- Hover: cards translate up 4px and lift shadow over 260ms ease-out; active presses scale slightly.
- Reduced motion: aurora animations disabled, all transitions zeroed.
- Async feedback: navigation and search are synchronous; the data view has an empty state but no loading or error state because the dataset is static and local.
- Data view states: populated grid and branded empty state. Loading/error are not applicable and are documented as such.
- Performance targets: LCP < 2.5s, CLS < 0.1, INP < 200ms. Only transform/opacity animate; routes are code-split; fonts use `display: swap`; hashed assets are served by the CDN.

## 11. Accessibility rules

- Contrast computed above; all body pairs pass AA.
- Skip-to-content link, semantic landmarks, one h1 per page, sequential headings.
- Full keyboard operation; `:focus-visible` ring on every interactive element.
- Filter chips carry `aria-label`; result count is `aria-live="polite"`.
- No color-only meaning: zodiac glyph accompanies the sign name.
- `prefers-reduced-motion` respected. Logical properties used for inline spacing.

## 12. Anti-AI-slop rules

- Approved palette: #F5F0E6, #FFFCF6, #FFFD F9, #A23E1D, #2A2118, #574C3E, #F0E2D8, #FFFFFF (button text only).
- Pure white is used only as text on ember; pure black is not used.
- Concept-test verdict: distinctive without the brand name; weakness (bordered cards) fixed.
- Project exception: zodiac glyphs are decorative Unicode, not an icon library; the aurora is the only motion.

## 13. Future page instructions

Reuse these tokens, fonts, components, spacing, and the single motion rule. Add no new visual style without updating this file.

## 14. Update policy

If any color, font, component, spacing, or animation changes, update this file in the same commit.

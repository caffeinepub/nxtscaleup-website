# NXTScaleUp Website

## Current State
New project — no existing pages or components.

## Requested Changes (Diff)

### Add
- Full single-page marketing homepage with 13 sections
- Google Fonts: Poppins (headings) + DM Sans (body)
- Color system: #000000 (black), #E05534 (orange-red accent), white, light gray

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Set up Google Fonts in index.html or index.css
2. Configure Tailwind with custom colors and fonts
3. Build all 13 sections as React components:
   - Navbar (sticky, logo left, links right, CTA button)
   - Hero (dark bg, H1, subheadline, description, 2 CTAs, stats row)
   - About (white bg, paragraph, mission/vision cards, 3 icon cards, CTA)
   - Services (black bg, 3 service cards with icons, CTA)
   - Growth Framework (off-white bg, 4 numbered steps timeline, CTA)
   - Industries (white bg, tag grid, CTA)
   - Why Choose Us (black bg, 3 feature cards, CTA)
   - Case Studies (white bg, 3 case study cards with metrics, CTA)
   - Testimonials (light gray bg, 3 quote cards)
   - Resources (white bg, 3 blog cards with tags, CTA)
   - FAQ (black bg, accordion with 5 Q&As)
   - Final CTA (#E05534 bg, 2 buttons)
   - Footer (dark bg, links, social icons, copyright)
4. Add smooth hover animations on buttons and cards
5. Ensure full responsiveness (mobile + desktop)
6. Add deterministic data-ocid markers on all interactive elements

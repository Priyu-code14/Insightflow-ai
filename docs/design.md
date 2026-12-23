# UI/UX design documentation

## Principles
Clean, data first, calm. One accent colour, flat surfaces, thin borders, one soft shadow. Visual interest comes from real data (trend lines and charts), not decoration. The interface uses only figures that exist in the database; it does not show invented traffic, conversion or session numbers.

## Design tokens (app/globals.css)

| Token | Light | Dark |
| --- | --- | --- |
| background | #f8fafc | #0b1120 |
| surface | #ffffff | #111827 |
| foreground | #0f172a | #f1f5f9 |
| muted | #475569 | #94a3b8 |
| border | #e2e8f0 | #1f2937 |
| primary | #4f46e5 | #818cf8 |
| accent (second chart colour) | #0d9488 | #2dd4bf |
| success / warning / danger | #15803d / #b45309 / #b91c1c | #4ade80 / #fbbf24 / #f87171 |

Type: Geist and Geist Mono. Radius 8 px (controls) and 12 px (cards). Spacing on a 4 px base. Motion is 150 to 200 ms and switches off when the user prefers reduced motion. A very soft primary-colour glow sits behind the page background.

## Layout and navigation
Sidebar 256 px, collapsing to 72 px; on small screens a slide-out drawer. Top bar: workspace, log out, theme. A "skip to content" link comes first for keyboard users.

## States
Every data area has loading ("Loading..." screen), empty ("No messages yet", "No reports yet", "No activity yet"), error (an error screen with Try again) and demo states (labelled).

## Accessibility
Semantic landmarks, labelled form fields, visible focus, keyboard use, text summaries for charts (the charts themselves are hidden from screen readers and not focusable). Automated axe checks (WCAG 2.2 AA) pass on the public pages and the dashboard. In Phase 8 an axe run found a keyboard-focus problem in the chart, which was fixed. Lighthouse on the landing page in Phase 8 (before the visual polish) scored 100 in all four categories on a local build; it was not repeated afterwards.

## Visual style update (22 December 2026)

Dark-first (light and dark both supported), with translucent "glass" cards, a violet-to-indigo gradient on buttons, the active menu item and avatar, gradient-filled charts (area, bar and donut) and a soft glow behind the page. Added a second primary colour (--primary-2: #7c3aed light, #a78bfa dark). Everything that shows data uses real database values. The landing-page preview card is labelled "Sample preview, not real data". Axe (WCAG 2.2 AA) found no violations on the landing page and the dashboard layout in both light and dark mode, using stand-in data on a temporary page. The real signed-in dashboard still needs your own test run.

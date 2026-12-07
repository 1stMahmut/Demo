# Cook ledger: M Powered Life replica


Started: 2026-12-07 14:26 UTC
Time: floor none | cap 3h
Bar: layout 95 | typography 95 | color 95 | imagery 95 | components 95 | interaction 9/10
Calibration offset: none yet
Usage: not readable in this session
Gate: screenshots approved no
Best so far: round 03, `cook/stills/r03/`

## Decisions

Made without asking, one line each.
- 14:27 Used all intake defaults, because the user replied "Yes" without changing any.
- 14:28 Header nav uses Nunito Sans 800 for Avenir LT Heavy, because Avenir is a paid font.
- 14:29 Mobile gets a real responsive layout, because the reference mobile site is only a "desktop only" notice.
- 14:30 Previous retreat entries are plain text, because their 9 gallery pages are outside the 11-page scope.
- 14:30 Contact form opens a mailto draft to connect@m-powered.life, because a static site cannot send mail.
- 14:31 Testimonials are image slides (the originals are images of text), shown in a simple slider with arrows.

## User feedback inbox

Exact words. Close an item only when a still or clip proves it.
- (none yet)

---


## Round 01

Time: 14:31 to 14:36 UTC | Focus: first full build of all 11 pages from DOM measurements of the original.
Changes: cook/build.py generates every page with a shared header and footer; styles.css and app.js written.
Stills: `cook/stills/r01/` | Side by side: `cook/compare/r01/`
Measured: page height deltas -72 to +88 px; worst color cell saturation +0.28 to +0.35 (footer paint too saturated).
Scores: self-scored (no fresh-context critics were run): layout 85, typography 88, color 85, imagery 92, components 88.
Top gaps: 1) text spacing (paragraph rhythm differs from Wix blank-line rhythm) on TBD, Scalp, Energy, Retreats;
2) footer paint at full opacity, the original is 55% opacity over #f1f4e3; 3) logos not cropped like the original.

## Round 02

Time: 14:36 to 14:41 UTC | Focus: layout and color, the two weakest dimensions.
Changes: heading/paragraph spacing system; exact Wix crops for both logos and the footer paint at 55% opacity;
hard line breaks copied from the original (desktop only); bullet and indent styles per page; anchors aligned to the
original's measured positions on Energy, TBD, Scalp, Retreats, Breathwork, About.
Measured: all 11 pages within 3 px of the original's height; color delta per grid cell at most 0.019.
Anchor check (measured with cook/shoot.js and DOM positions): headings, images, pills, sliders and footers within 0 to 5 px.

## Round 03

Time: 14:41 to 14:43 UTC | Focus: mobile and interaction.
Changes: missing space at a hidden mobile line break, mobile list indents. Interaction check (cook/interact.js):
desktop dropdown opens and navigates, slider next/prev wraps, contact form validates and opens a mailto draft,
mobile menu and submenu open. No console errors, no horizontal scroll at 1440 and 390.
Stills: `cook/stills/r03/` | Side by side: `cook/compare/r03/`
Scores: self-scored: layout 96, typography 93, color 98, imagery 97, components 95, interaction 9/10.
Measured: height deltas -3 to 0 px; worst color cell +0.019.
Not checked: fresh-context critics (none run), real phone hardware, Safari.
Known gaps: nav uses Nunito Sans instead of Avenir (paid font) so letter shapes differ slightly; about-page bio uses
EB Garamond where the original falls back from Adobe Caslon; previous-retreat entries are not links (their 9 gallery
pages are out of scope).
Stop check: bar met by self-score only | cap 3h not reached | screenshots approved: waiting on user.

## Round 04

Focus: user feedback.
User feedback inbox:
- "Don't make the mobile version keep it the same with the notice" | round 04 | done, proof: cook/compare/notice.jpg
- "Don't delete the phone version just hide it" | round 04 | done, proof: switch test below
Changes: screens under 1024px show the original's notice (logo, italic message with connect@m-powered.life, photo)
on every page, scaled with screen width like the original. The phone layout stays in styles.css and app.js and is
hidden by the `notice-on` class; MOBILE_NOTICE in cook/build.py switches it.
Measured: breakpoint on the original is exact (notice at 1023px, desktop at 1024px), mine matches. Notice positions
within 1 to 3 px of the original at 390, 750 and 1000px. Switch off: phone version and menu work; switch on: notice only.
Desktop unchanged: all 11 pages within 3 px of the original's height.

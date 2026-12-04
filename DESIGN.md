# DESIGN.md: Pearl Dental Care website

Status: direction supplied by the brief. Not a "draft without direction".
Dials: ENERGY 2 / RHYTHM 3 / MOTION 1.

## Design Read
A dental clinic selling trust to nervous first-time patients, where the real conversion is one WhatsApp message. The design is calm, precise and unhurried. The page should feel like a well-run private practice, not a SaaS landing page.

## Palette (brief values, one accent)
- Deep Navy #102A43: header, hero, Why, Contact, footer. Main text on light.
- Teal #16A6A1: the single accent. Fills for primary buttons (navy text, 5:1) and accents on navy. Never body text on light.
- Teal ink #0B6B67: derived darker teal used only for links on light backgrounds (teal itself fails 4.5:1 on white).
- Warm White #F8FAFC and Soft Beige #F3F0E9: alternating light sections.
- Muted text #46586B on light, #B9C8D6 on navy (both above 4.5:1).

## Type
- Headings: system serif stack (Iowan Old Style, Palatino, Georgia). Reason: reads as established and human, costs zero font requests.
- Body: system sans stack. Reason: fastest load, highest legibility on low-end phones.
- Scale: h1 clamp 2.5 to 4.6rem, h2 2 to 3rem, h3 1.3rem, body 1.0625rem, line length capped at 62ch.

## Identity motif
The arch: the outline of a tooth crown seen from the front. It frames the about and tall gallery images. The hero uses a full-bleed clinic photo with a navy overlay; treatment photos sit inside treatment cards. Dentist placeholders remain text-only until real clinic portraits are supplied. Everything else is square-cornered (4px) so the arch is the one memorable shape.

## Layout and rhythm
- Hero: full-width photo background, navy overlay and left-aligned copy.
- Treatments: responsive photo cards for each treatment.
- Why: navy band, three ruled statements, no icons.
- Dentists: staggered, unequal heights.
- Results: before/after slider, copy right.
- Contact: form left, visit details right.
Each section changes background, column ratio or alignment, so rhythm is not uniform.

## Motion (MOTION 1)
One hero entrance, plus a 12px fade on content blocks as they enter view. Everything stops under prefers-reduced-motion. No looping animation.

## Content rules
- No statistics, awards, certifications, reviews or dentist credentials anywhere.
- Placeholders are written as placeholders: [Dentist name], [Clinic address], [Clinic hours], [Clinic phone]. Images carry "Placeholder image" in the file.
- Reviews section shows an honest empty state until CONFIG.testimonials has real entries.
- No em dashes in any text.

## Configure before launch (js/script.js, CONFIG)
whatsappNumber, phoneNumber, phoneDisplay, address, hours, mapsQuery, clinicName, testimonials. The hero, treatment and clinic-gallery sections use high-resolution stock photo URLs in index.html. Replace stock photos with clinic-owned images before launch where possible. Before-and-after uses separate stock photos only as a visual preview; replace them with a matched, consented patient pair before presenting a real treatment result.

## Delivery Gate report
Block 1 Hard Gate
- R-02 PASS: no em dash in HTML, CSS, JS (grep, 0 matches).
- R-03 PASS: no horizontal overflow at 375, 820, 1366 px (measured). Tap targets 44px or more (measured, 0 failures).
- R-17 PASS: no numbers presented as statistics.
- R-18 PASS: no testimonials invented; honest empty state, renders real ones from CONFIG.
- R-23 PASS: logo is a text wordmark with a configurable name; portraits, interiors, before/after are labelled placeholders.
- R-24 PASS: every nav link resolves to an existing section id (checked, 0 dead anchors).
- R-25 PASS: navy on teal 5.0:1, teal-ink on light above 5:1, muted text above 4.5:1 (calculated).
- R-26 PASS: every button and link has behavior (see click-through).
- R-27 PASS: loading state (reviews, form submit), error state (field errors, missing number toast, blocked popup), empty state (reviews).
- R-28 PASS: all five FAQ questions are about booking, cost, children and urgent pain.
- R-32 PASS: native controls, visible 3px focus ring, Escape closes menu, slider is a native range input.
- R-33 PASS: all changes written in source.
- R-34 PASS: no theme toggle.
- R-35 PASS: click-through recorded below.
- R-36 and R-38 PASS: no invented claims. Three Why statements are flagged in the page for the clinic to confirm.
- R-37 PASS: direction in this file.
- R-39 PASS: cursor pointer set once in base CSS, alt text on all images, labels on all fields, reduced motion respected.
- R-40 PASS: all images have width and height, hero is an eager img with fetchpriority high, script is deferred, no third-party scripts. Lighthouse and Web Vitals: not measured.
Block 2 Purpose-Gate: PASS. No gradients or glows, one flat shadow on the floating button (needed to separate it from content), no glass, no pill buttons, no arrows, no badges, no icon set (three small utility icons only), no background pattern.
Block 3 Liveliness: PASS. Dials declared, focal point per screen (arch image, slider, form), structural whitespace, one accent (teal), one motif (arch), Design Read above.
Block 4: PASS. CTAs are specific ("Ask about whitening"), no buzzwords, 4px radius on controls, palette is the brief's four colors plus two derived tints.

## Click-through record (Chromium, automated)
- 7 nav links, logo, skip link, footer links: scroll to existing ids.
- 15 WhatsApp controls: with a test number set, all open wa.me/<number>?text=... with the right message; treatment buttons carry the treatment name.
- With the placeholder number: every WhatsApp control shows an on-page toast instead of a dead link.
- Click-to-call: becomes tel:+<number> when set; toast when not set.
- Form: empty submit shows three field errors and focuses the first; valid submit opens WhatsApp with name, phone, treatment, date, time and notes.
- Mobile menu opens, closes on link click and on Escape. Before/after slider moves by pointer and arrow keys.
- Console errors: 0 at all three widths.

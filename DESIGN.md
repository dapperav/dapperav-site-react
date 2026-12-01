---
name: Dapper AV Solutions
description: Commercial AV and managed IT for Fort Bend County, clean and light.
colors:
  white: "#ffffff"
  warm-cream-band: "#f7f2ea"
  espresso-ink: "#2a0c03"
  cocoa-text: "#5e4433"
  espresso-panel: "#2f0e04"
  paper-cream: "#faf5ea"
  booking-gold: "#f1b71c"
  booking-gold-hover: "#f6c544"
  gold-text: "#7a5200"
  rust-error: "#a8431f"
typography:
  display:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.2rem + 5vw, 5.25rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Plus Jakarta Sans Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 650
    letterSpacing: "0.06em"
rounded:
  field: "12px"
  card: "16px"
  panel: "28px"
  pill: "999px"
spacing:
  gap: "20px"
  gutter: "24px"
  section: "clamp(80px, 9vw, 128px)"
  wrap: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.booking-gold}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.booking-gold-hover}"
  button-ghost:
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-line:
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.card}"
  hero-panel:
    backgroundColor: "{colors.espresso-panel}"
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.panel}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.field}"
    height: "50px"
---

# Design System: Dapper AV Solutions

## Overview

**Creative North Star: "The Clean Install"**

The site should look like a Dapper AV job looks when it is finished: level, tidy, nothing hanging out, every cable inside the wall. Mostly white and warm cream, with one rounded espresso panel at the top of each page and gold saved for the button that books a survey. A visitor should understand what Dapper AV does, see proof that it is real and find the request button within one screen, with nothing to play with along the way.

Pages are short and calm. Each section says one thing: what we install, who does it, real reviews and real work, how a job goes, then the request. Space and large plain type do the work that gadgets, textures and effects used to do. The structure follows the owner's two references: Inspira's white page, rounded hero panel, simple sections and floating header, and Obsidian's restraint (one slow moment, not many).

Rejected on purpose, by the owner: interactive toys and planners of any kind, dark pages, busy tile boards, glass layers, and a phone number in the header.

**Key Characteristics:**
- White and warm-cream sections; espresso only for the hero panel, dark quote and closing panel.
- Gold appears only on booking buttons and small accents (step numbers, check marks, link underlines).
- One typeface, Plus Jakarta Sans, heavy and tight for headings, plain for body.
- Rounded photo cards, pill buttons, generous section spacing.
- Real photos labeled honestly; stock is always marked "stock, not a Dapper AV job".

## Colors

A warm, quiet palette taken from the logo: cream and espresso, with gold for the one action that matters.

### Primary
- **Booking Gold** (booking-gold): fills the "Book a free site survey" and "Get a free quote" buttons and the header button. Also check-mark discs, step numbers and the underline on text links. Nothing else is gold-filled.

### Neutral
- **White** (white): page ground, cards, form card.
- **Warm Cream Band** (warm-cream-band): alternate section ground, form tips. Cards on it lose their border.
- **Espresso Ink** (espresso-ink): all headings and body text on light grounds.
- **Cocoa Text** (cocoa-text): secondary text, card descriptions, captions. Never used for body paragraphs a visitor must read.
- **Espresso Panel** (espresso-panel): the hero panel, the dark review quote, the "How support works" box, the closing panel and the quote page's side panel.
- **Paper Cream** (paper-cream): text on espresso panels.
- **Gold Text** (gold-text): gold-family text on light grounds (prices, the active nav link), dark enough to read.
- **Rust Error** (rust-error): form errors and invalid fields only.

Hairlines are espresso at 10% (cards, inputs at 22%); they are the only borders.

### Named Rules
**The One Gold Rule.** Gold fill means "book a survey". If a gold button does anything else, it is wrong.

**The Mostly Light Rule.** A page is mostly white and cream. Espresso is a panel, never a whole page.

## Typography

**Display Font:** Plus Jakarta Sans Variable (with system-ui)
**Body Font:** Plus Jakarta Sans Variable (with system-ui)

**Character:** One friendly, geometric family. Headings are heavy (750) and tightly tracked so short statements land hard; body text is regular weight with relaxed leading.

### Hierarchy
- **Display** (750, clamp(2.6rem, 1.2rem + 5vw, 5.25rem), 1.05): the homepage hero only. The second line may be set in gold ("Installed right.").
- **Page title** (750, clamp(2.3rem, 1.2rem + 3.6vw, 4.25rem), 1.05): inner-page heroes and the quote page.
- **Headline** (750, clamp(2rem, 1.4rem + 2.2vw, 3rem), 1.05): section headings.
- **Title** (700, 1.1875rem, 1.25): card, tile and step titles.
- **Body** (400, 1.0625rem, 1.6): paragraphs; section intros run at 1.125rem in cocoa. Keep lines to about 65–75 characters.
- **Label** (650, 0.8125rem, 0.06em, uppercase): only the row of service tags at the foot of the homepage hero.

### Named Rules
**The Two Lines Rule.** Section headings stay short enough to fit in two lines on a desktop.

## Layout

Content sits in a 1180px column with 24px gutters. Sections are separated by clamp(80px, 9vw, 128px) of space and alternate white and cream bands. Grids are three across on desktop (cards, tiles), four across for the steps, and collapse to one column under 960px (two for steps and work photos). The header is a floating white pill that sticks 12px from the top. Section heads are left-aligned: heading, then one sentence; the homepage hero and the closing panel are the only centered blocks.

## Elevation & Depth

Flat. Depth comes from tone (white cards on cream, espresso panels on white) and 1px hairlines, not shadows. Cards lift 3px on hover with a slightly darker hairline; photos inside zoom 4%. The header has a light blur behind it because content scrolls under it; that is the only blur on the site.

### Named Rules
**The No-Shadow Rule.** Nothing rests on a shadow. If something needs to stand out, give it a different ground.

## Shapes

Rounded and soft: 16px cards, 28px panels, 12px form fields, fully round buttons and pills. Photos inside cards are clipped by the card's corners. Check marks sit in small gold discs.

## Components

### Buttons
- **Shape:** fully round (999px), 48px tall (42px in the header).
- **Primary:** booking gold with espresso text, 650 weight. Hover: lighter gold and a 1px lift. Press: 98% scale.
- **Ghost:** cream outline on espresso panels, for the secondary action ("See what we install").
- **Line:** espresso hairline outline on light grounds, for secondary actions inside tiles.

### Cards / Containers
- **Photo card:** white, 16px corners, 1px hairline, a 16:10 photo on top, then title, one line and an underlined "See what we install".
- **Tile:** white with a 28px pad for plans, reasons, home services and bundles; price at the top right in gold text; a gold-disc checklist; the action at the bottom.
- **Dark tile / note box:** espresso panel with cream text for the one thing in a section that should stand apart.

### Inputs / Fields
- **Style:** white, 1.5px hairline (22%), 12px corners, 50px tall, 16px text.
- **Focus:** the border turns espresso. **Error:** rust border and a rust message under the form.

### Navigation
- Floating white pill: logo and "Dapper AV" on the left, Business, Homes, How it works and About in the middle, the gold "Book a free survey" button on the right. No phone number. On phones only the logo and the button stay.

### Hero panel (signature)
- Rounded espresso panel at the top of every page. On the homepage it is centered, with a faint patch-panel photo drifting slowly behind it, the two-tone display headline, two buttons, a trust line and a row of service tags. Inner pages set it left-aligned, with an optional photo on the right and breadcrumbs above the title.

## Do's and Don'ts

### Do:
- **Do** end every page with one clear way to request a survey.
- **Do** label every stock or found photo as not a Dapper AV job, and prefer the owner's real install photos when they exist.
- **Do** keep pages short: one idea per section, left-aligned heads, plenty of space.
- **Do** keep the one slow hero moment and respect reduced motion.

### Don't:
- **Don't** add interactive toys, planners, maps, games or sounds.
- **Don't** put the phone number in the header or make "call us" the main action.
- **Don't** make a page dark, or use gold for anything but booking.
- **Don't** add shadows, glass, gradients or textures.
- **Don't** invent reviews, statistics, logos, prices for commercial work, or credentials.

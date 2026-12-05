# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and managers of businesses in Fort Bend County, Texas: restaurants and bars, offices, retail stores and showrooms, and general contractors or electricians who need a low-voltage sub on a new build. They come to the site to find out whether Dapper AV does what they need, whether it is a real local company they can trust, and how to get someone out to look at the space.

Homeowners are a second audience: TV mounting, home theater, whole-home audio and home networks.

## Product Purpose

dapperav.com is the website of Dapper AV Solutions, an owner-operated AV installer and managed-IT provider based in Richmond, Texas. Its job is to turn a visitor into a request for a free 30–45 minute site survey through the form on /quote/. Success is a filled-in form, not a phone call: the owner prefers the form.

## Positioning

One person does the whole job: Mark Immler surveys the space, installs everything with a cable (TV walls, music, Wi-Fi, cameras, cabling, menu boards, meeting rooms, Microsoft 365) and supports it afterward, never a subcontractor. AV and IT under one roof, installed around business hours, every cable labeled and documented at handover.

## Operating Context

- Service area: Richmond, Rosenberg, Fulshear, Sugar Land, Stafford, Katy and the rest of Fort Bend County. Jobs well outside it carry a trip fee, quoted up front.
- Every job runs the same way: request form, free site survey, itemized proposal in writing, install (before open, after close or on weekends), then support. Care plans are month to month.
- Hours: Monday to Friday, 9am to 5pm Central. Requests get a reply within one business day.
- Commercial work is the priority (owner's decision, 2026-11-18); homes are the secondary path.

## Capabilities and Constraints

- Static Astro site on GitHub Pages. Page URLs, redirects, sitemap and structured data (LocalBusiness, Service, FAQPage, BreadcrumbList) must survive any redesign.
- The request form (Web3Forms) keeps its field ids, names and script; links pre-fill it with `?service=` and `?details=`.
- Google reviews sync nightly into `src/data/reviews.json`; the site reads the rating and reviews from there.
- Commercial work is custom-quoted: never publish prices for business jobs. Home services show honest "From $" starting prices.
- Not licensed for door access control or intercoms (Texas DPS): never advertise them. Not insured yet: never say "insured" or "COI".

## Brand Commitments

- Name: Dapper AV Solutions, "Dapper AV" in short. The roundel logo (espresso, gold and cream) stays as it is. Social account names stay as they are.
- Voice: plain, direct and local. Short sentences, no jargon, no hype.
- The owner's portrait (`src/assets/mark-portrait-full.jpg`) is a real asset and carries the "one person" promise.
- No phone number in the site header: visitors are pointed at the request form (owner's decision, 2026-12-01).
- No interactive toys, planners, gadgets or games (owner's decision, 2026-12-01: "too busy, too many interactive things nobody cares about").

## Evidence on Hand

- Two real 5-star Google reviews: Kenneth Durbin (home theater) and Micaela Sarcone (speakers for her business).
- Two real install photos: an over-mantel TV and soundbar, and a vintage hi-fi cabinet (`src/data/gallery.ts`). Every other photo on the site is stock (Unsplash) or a credited found photo, and is labeled as not a Dapper AV job.
- Facts: 18 years installing AV, 5 years running managed IT, based in Richmond.
- Absent, and never to be invented: customer logos, case studies, statistics, more reviews, awards, certifications, insurance, licences.

## Product Principles

1. Honest or not at all: every claim, number, review and photo is real or plainly labeled.
2. The form is the goal: every page ends in one clear way to request a survey.
3. Commercial first, homes welcome.
4. Simple beats clever: say what we do, show proof, ask for the request. Nothing a visitor has to play with.
5. One person, start to finish: the site should feel like a real local owner, not an agency.

## Accessibility & Inclusion

WCAG AA contrast, visible keyboard focus, 16px form fields (no zoom on phones), 44px touch targets, and every animation respects reduced motion.

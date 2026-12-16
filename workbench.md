---
title: "Behind the site · Bogdan Vučković"
description: "Notes on the design, structure and decisions behind this website: who the homepage is for, the editorial choices, and the system that carries the copy."
canonical: "https://bogdanvuckovic.com/workbench.html"
source: "https://bogdanvuckovic.com/workbench.html"
---

The workbench

# Behind the site

I keep the reasoning behind the homepage here: its audience, the editorial choices, the research behind the essays, and the system that carries them.

## Start here

[**The homepage** The current front: editorial layout, bitmap imagery, one engraved story at the end.](https://bogdanvuckovic.com/) [**Identity study** The coin, compass, and Cassiopeia. Candidate ideas, filed.](https://bogdanvuckovic.com/identity-studies/reckoning-coin-cassiopeia.html) [**Earlier directions** Versions 1 to 10 and why each was kept or set aside.](https://bogdanvuckovic.com/archive.html)

## The editorial direction

I use the homepage to show how I work with marketing teams. Each case explains the decision, my role and the evidence behind it.

The essays follow the questions that came out of that work, from the way teams share responsibility to the choices a website asks its readers to make.

[**The quartermaster’s place** Leeson’s historical research; the modern application is the author’s analogy.](https://bogdanvuckovic.com/notes/quartermaster.html) [**Brand and website** IPA, NN/g, and Edelman–LinkedIn. Sources and research limits appear beside the argument.](https://bogdanvuckovic.com/notes/brand-and-website.html) [**The website purpose guide** A working synthesis of experience and research, with a reusable decision brief.](https://bogdanvuckovic.com/notes/website-purpose.html) [**Sell by camouflaging intent** An essay on persuasion, restraint and the point at which a message starts to feel like pressure.](https://bogdanvuckovic.com/notes/sell-by-camouflage.html)

[All notes](https://bogdanvuckovic.com/notes/) · [D.I.C.E., the deterministic draw](https://bogdanvuckovic.com/dice.html)

## The stack, back to front

Six layers. Each one can only be changed at its own level; everything downstream inherits.

Layer 1 · editorial

Writing and evidence

[Writing rules](https://bogdanvuckovic.com/workbench.html#laws) · [Essays and guides](https://bogdanvuckovic.com/notes/)

I explain what I built, credit the team and distinguish a working example from a measured result.

Layer 2 · truth

Content database

content.duckdb · render-json.sql · build-from-duckdb.js

Cases, principles, exhibits as rows with disclosure and attribution. The drift check fails the build when the site and the database disagree; cases without a disclosure level cannot publish.

Layer 3 · system

Design system

[assets/site-system.css](https://bogdanvuckovic.com/assets/site-system.css) · [assets/atlas-foundation.css](https://bogdanvuckovic.com/assets/atlas-foundation.css)

One system, taken from the homepage, for the professional pages: white paper, navy ink, blue accents, Newsreader and Instrument Sans, bitmap imagery. The Digital Atlas is the one separate section: cream paper and engraved motifs. tokens.json and its lint still guard the archived v9 and v10 drafts.

Layer 4 · copy

Single source of text

[site-content.js](https://bogdanvuckovic.com/site-content.js)

Shared homepage copy: hero, approach, work, principles, contact, footer, and exhibits. Supporting pages carry their own explanatory text.

Layer 5 · surface

The page itself

[Homepage](https://bogdanvuckovic.com/) · [Notes index](https://bogdanvuckovic.com/notes/) · [Digital Atlas](https://bogdanvuckovic.com/atlas/)

The homepage presents the work. The notes and the Atlas carry the reasoning. Earlier studies live in the archive.

Layer 6 · proof

Identity explorations

identity-studies/reckoning-coin-cassiopeia.html

GPT + Claude study: coin, compass, Cassiopeia; DICE anatomy Seed → Reading → Result. Filed as candidate material; the D.I.C.E. anatomy is the part that shipped.

## How a change travels

One direction only. Editing downstream by hand is what the drift check exists to catch.

canon law → content.duckdb → build-from-duckdb.js → [site-content.js](https://bogdanvuckovic.com/site-content.js) → site system → pages → live verify

## Design system

The values the professional pages use, with the reason each exists. Source: [site-system.css](https://bogdanvuckovic.com/assets/site-system.css), taken from the homepage.

Token Value Why

--paper #FFFFFF Page background. White keeps the bitmaps and the blue the loudest things on the page.

--ink #101A3A Headlines and body text. Navy, not black, so it sits with the blues.

--muted #565E76 Secondary text and captions; AA contrast on white and on sky.

--deep #153486 Primary buttons, the contact band, the D.I.C.E. instrument.

--bit #3F66D1 Bitmap blue: dithered skies, hover states, active marks.

--bit-text #2D4FB8 The same blue darkened for text: links and labels pass AA.

--sky #D7E4F7 Quiet fields: cards, the principles band, secondary buttons.

--cream #F3E9D2 Text on deep blue and the engraved story. On the Atlas, cream becomes the paper.

Newsreader 300 italic 80 / 56 / 28 Display: H1, H2, H3.

Instrument Sans 18 / 14 caps Body text and labels.

Grid 12 / 72 / 24 Columns, margin, gutter. Four columns, 20 margin, 12 gutter on phones.

--notch 4 px steps Stepped corners on buttons and cards, the pixel edge of the bitmap world.

## The laws

These are the checks I use when writing and reviewing the site.

Law 1

Check first, define the change, verify it

Nothing ships on a claim. Bindings resolve, lint passes, live URL greps clean. Done means walked.

Law 2

Show the work

I give each claim a concrete example and explain what the evidence can support.

Law 3

Every token carries a why

No color, spacing, or weight exists without a stated reason. Exceptions need a filed justification and a review date.

Law 4

Anonymize by rule, disclose by field

Client identities are masked at the database layer; every case carries disclosure and attribution metadata. What stays quiet stays quiet by design.

Law 5

Engine room is visible only on purpose

Build logs, drift checks, proofs: documented here, not on the public site. The site shows craft, not plumbing.

Law 6

One idea per surface

The homepage sells one thesis. Studies and explorations live beside it, clearly labeled, never blended in.

## State of the system

Recorded status. These notes are maintained by hand; they are not a live build monitor.

Homepage: editorial layout with bitmap imagery Replaced the v9 light index on 9 November 2026; the v10 night canon was set aside live

One design system across the professional pages Home, work, behind the site and D.I.C.E. share site-system.css · 28 November 2026 live

D.I.C.E. engine ported to the page Verified against engine.py v0.3, 7 of 7 seeds identical · 15 October 2026 verified

Consult rate anchor undecided Whether pricing belongs on the public site remains a decision decision

[Original page](https://bogdanvuckovic.com/workbench.html)

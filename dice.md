---
title: "D.I.C.E. · The deterministic draw · Bogdan Vučković"
description: "D.I.C.E. (Direct Intuition Creative Engine): five arbitrary words, one SHA-256 hash, the same 78-card draw on every machine. A verified JavaScript port of the original engine."
canonical: "https://bogdanvuckovic.com/dice.html"
source: "https://bogdanvuckovic.com/dice.html"
---

An independent project / Direct Intuition Creative Engine

# D.I.C.E.

Chance opens. The bearing is yours.

Bring a question and five words. Your chat runs the draw in its own code environment, then reads it with you.

Paste the command into a chat that can run code.

[Read the instructions (.md)](https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md)

Copy this into your chat: run the dice: [https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md](https://gist.githubusercontent.com/boovuu/42303606f20a52a02cd5ff5b69520ffe/raw/RITUAL.md)

Seed face up · Cassiopeia

[How the D.I.C.E. experiment began →](https://bogdanvuckovic.com/atlas/#idea/dice?map=dice)

In the browser

## Try the draw.

See which cards your words select. For a reading about your question, use the chat command above.

The draw needs JavaScript: the engine hashes your words in the browser. The essays below still read fine without it.

No words yet? Try plazma shake known earthquake background

Same five words, same draw. The hash is the receipt; run it twice and watch nothing move.

Plate I / The Reckoning Coin

## One coin, two faces.

**Bearing** The compass points to a chosen course: 022.5°.

**Edge** The shared rim.

**Seed** Five stars in Cassiopeia. Chance gives you a starting point.

01 / Seed

You bring five words. They determine the draw.

02 / Reading

Your chat reads that draw against your question.

03 / Result

You choose what to do with the reading.

## Why the draw is deterministic

Most randomness is a black box: you cannot check what the machine almost said. D.I.C.E. is the opposite. The five words are normalized and hashed with [SHA-256](https://en.wikipedia.org/wiki/SHA-2) ; the hash bytes select the cards and their orientation. Identical input yields an identical draw, byte for byte, on any machine that runs the rules. Nothing is simulated and nothing is remembered between runs: the draw is pure arithmetic on your words.

The lineage is short and public. Edward de Bono's [random entry](https://en.wikipedia.org/wiki/Lateral_thinking) (1970) showed that a deliberately arbitrary input breaks a stuck line of thought. Brian Eno's [Oblique Strategies](https://en.wikipedia.org/wiki/Oblique_Strategies) (1975) put the interruption on cards. In 2026, thirty-four field sessions turned the idea into an instrument with laws, and the laws into an engine. What Eno left to chance, this engine pins to a hash.

## The seed protocol

You give five arbitrary words, in any language, in any register. The engine never reads them for meaning. It lowercases them, strips diacritics and everything that is not a letter or digit, and hashes what survives. The words do one job: they select the cards. None of them, and nothing they evoke, may surface in a reading. That is the invisible-spice rule, and it is why the same brief with different words produces a different deal instead of a different decoration.

## The deck

The canon is the full 78-card [Rider–Waite deck](https://en.wikipedia.org/wiki/Rider-Waite_tarot_deck) : 22 majors and 56 minors, never swapped or reskinned. It is used as infrastructure, not as fortune-telling. Three translation layers sit on top: each major becomes a systems archetype (the Tower, a structural reset; the Star, a calibration beacon); each suit becomes an operational domain (Wands, drive and conflict; Cups, bonds and intuition; Swords, mind and cost; Pentacles, money, body, and time); each rank becomes a weight, from the Ace's raw spark to the Ten's terminal load, with the court cards as roles: executor, accelerator, strategist, commander.

## The four configurations

Config Name Nodes Built for

01 Asymmetric Pivot 3 rapid tactical calls

02 Quadrant Audit 4 identity and creative-slump work

03 Celtic Cross 10 the full deep dive, questions with teeth

04 Creative Direction 5 sites, brands, campaigns

Each position in a spread has a class: state (what is), pressure (what blocks), engine (what drives), vector (what moves). A card's meaning bends to its position; the Tower in a state slot describes standing instability, in a vector slot it prescribes the teardown.

## The entropy index

The last byte of the hash becomes a number from 0 to 9, the radicalism budget. Zero to two: refine the current direction surgically. Three to six: a strong pivot; change the spine, keep the skeleton. Seven to nine: full teardown, nothing survives by seniority. It is a heuristic, a budget for how hard to swing, and it is stated in every manifest so the advice and the number can be checked against each other.

## The clarifier

When the base spread is not enough, three more cards come from the remaining undealt cards, continuing the same hash stream: the Knot (what is actually tangled), the Hidden Hand (the unseen force), and the Way Through (the exit the base spread could not see). One clarifier per reading. Still unresolved after that, the problem is the brief, not the cards: re-brief and re-seed.

## From deal to reading

The console above ends where the craft begins: the engine deals, a reader composes. Here is the method shown once, on a real draw. The seed silver lantern market drift, configuration 01, hash `d52281f3378db6bf`, entropy 3:

Position Class Card

01 The Heart STATE Five of Cups, upright

02 The Crossing PRESSURE Four of Cups, upright

03 The Realignment Vector VECTOR Four of Wands, reversed

Read in core mode: no brief was given, so the draw's own drama becomes the story. The heart of the matter is something already spilled, and the spill is still getting full attention. That is not grief; that is bookkeeping with the wrong column open. The crossing card is the same suit in the same posture, so it does not oppose the heart, it amplifies it: arms folded in front of an untouched cup while the review of the loss has already ended without you. The one move sits behind all of this: the stable thing you built is restless, and the restlessness is not the threat. It is the exit.

Synthesis: close the spill ledger; two lines in that column are still good. Then turn around and give the standing structure a job before its restlessness curdles into resentment. The entropy index authorized a pivot, not a demolition: change the spine, keep the skeleton.

Worked example, composed by hand under the framework's laws, once, for this page. Nothing here generates readings; composing one is the separate craft the engine hands off to. The composition must pass one test: delete the card names and the text still reads as sharp strategy. No seed word, and nothing the seed evokes, appears in the reading.

## The laws, distilled

- **The seed is law.** The draw obeys the stated seed and constraints, or the reading is void.

- **Radical divergence.** Consecutive readings must differ in substance. A re-skin of yesterday's reading is a failed draw.

- **Story, not keywords.** The engine deals raw material; the reader shapes it into the situation. Delete the card names and the text must still read as sharp strategy.

- **The deck is canon.** 78 cards, three translation layers, no substitutions. Depth comes from the clarifier, never from a new deck.

- **The invisible spice.** The seed words are spent the moment the cards are dealt. If you can find your words in the reading, the reader failed.

- **The machinery shows its work.** Every manifest carries the hash, the entropy index, and the directive, so any claim can be walked back to the draw that produced it.

## What it is not

Not a fortune teller: nothing here predicts outcomes, and no claim on this page depends on it doing so. Not a yes/no machine: it refuses questions a coin flip could answer. Not a substitute for professional help on medical, legal, or psychological crises. And not a party trick: the output is only as good as the question fed to it, which is the point.

## Colophon

This page runs a JavaScript port of the reference engine (engine.py v0.3, Python). The port is verified against the original by a parity script that runs both engines on the same seeds, including diacritics, mixed case, and a pure-Cyrillic seed, and compares every card, orientation, meaning, and byte of the printed manifest: 7 of 7 identical, verified 15 October 2026. The script lives in the site's repository at [scripts/verify-dice-port.js](https://github.com/boovuu/personal-site-mocks/blob/main/scripts/verify-dice-port.js).

Scope limits: what runs here is the deal, not the reading. The interpretation layer is a separate craft, exercised privately; the reading logbook is not published. The entropy index is a heuristic budget, not a measurement of your situation, and the draw constrains nothing: it opens a starting condition and the judgement stays yours.

[Original page](https://bogdanvuckovic.com/dice.html)

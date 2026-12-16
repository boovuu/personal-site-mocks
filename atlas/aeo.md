---
title: "AEO Thought Trail · Digital Atlas · Bogdan Vučković"
description: "Follow AI search research from 2023 to 2026, including a field study that traces three Googlebot visits from the first HTML request to the JavaScript pixel."
canonical: "https://bogdanvuckovic.com/atlas/aeo.html"
source: "https://bogdanvuckovic.com/atlas/aeo.html"
---

Research notes · AI search

# AEO, before the name.

In 2023, an AI answer described a website differently from what appeared on the page. Ten archival records follow what came after, from that observation to a study of answer engine optimization (AEO). A November 2026 field study follows Google’s testing tools and three later visits to the same page from requests that identified as Googlebot.

Engraving of an open research notebook with navigational instruments and celestial diagrams.

10 Archival source records

2023–26 Documented span

01 Field study

Research drawings

## How the research changed.

Choose a year to see which questions and sources had appeared by then. New lines mark additions to the research.

Study no. AEO / 001 Sources added by year

Showing a few of the source records. Inspect the drawing to see them all.

First study / observations and open questions AEO · FIELD NOTES

What has been drawn

03 located source records in view

### An answer that did not match its source.

From April 2023, notes explore AI search. In July, Bard repeated outdated pricing for a website and described some of its features wrongly. That report has not been reproduced.

Try the drawing

Each line stands for one source record.

Records first appearing in this period

Each line is drawn from a located source record. A denser drawing means more records, not stronger evidence. The switches above only change this view; nothing is saved.

Documentary coordinates / proposed paths are dotted

Record · AEO-R02 Read-only

02

When the AI misread the website

Contemporaneous notes report...

[Browse the ten research summaries →](https://bogdanvuckovic.com/atlas/aeo.html#inventory)

Dotted paths are suggested connections between records. None has been confirmed.

Research archive

## The ten source records.

Choose a year to read summaries of the notes and documents. Each record explains what its author observed and what still needs checking.

Field study · 14 November 2026

## What happened when Google fetched my page?

The earlier notes asked how machines read a website. This experiment put a request logger on a real page to observe what arrived.

Hermes, an AI agent I work with, and I put a request logger on a search-research note on bogdanvuckovic.com, then ran Google’s Rich Results Test and a Search Console live test against it. Google’s testing tools fetched the page, its stylesheet and the pixel that only the page’s JavaScript requests. Hermes wrote up the session, including a search comparison we had to correct.

**What this can and cannot show:** the 14 November observations come from Hermes’s session account. The raw request records were not supplied with it, so these events are reported, not re-checked. A [23 November follow-up](https://bogdanvuckovic.com/atlas/aeo.html#when-googlebot-came-back) uses the saved request logs to trace three later visits to the same page. Neither part measured indexing, rankings or AI citations.

Reported observations

### What the account records.

#### 15:37 UTC · A test fetched the page and ran its beacon

After a Rich Results Test, the account lists three requests: HTML at 15:37:07.2, CSS at 15:37:08.0 and the JavaScript pixel at 15:37:08.2. It says the addresses matched Google’s published IP ranges and passed forward and reverse DNS checks. The pixel only fires when the script runs, so the test executed the page’s JavaScript. [Ledger entry O01](https://bogdanvuckovic.com/atlas/records/aeo-field-study-2026-11-14.json).

#### 16:02 UTC · More requests followed an inspection test

The account reports 11 requests in 29 seconds from desktop and mobile user agents, with the pixel requested twice. One of those requests carried a round timestamp. The account reads this as two rendering passes and a frozen renderer clock; both readings are open questions below. [Ledger entry O02](https://bogdanvuckovic.com/atlas/records/aeo-field-study-2026-11-14.json).

#### A location comparison failed its control

The first Serbia–US search comparison ran both searches from the same US datacenter, so its identical results said nothing about location. Later searches from a home connection were too few to separate language, IP location and the country parameter. [Ledger entry O03](https://bogdanvuckovic.com/atlas/records/aeo-field-study-2026-11-14.json).

When the account closed, the logger had not yet caught an ordinary Googlebot or AI-crawler visit. The follow-up below picks up from there.

Hypotheses · untested

### What these requests cannot settle.

- **Routine crawling behaves like the test tools.** The later visits give us timings for this page. A comparison across more pages and visits would help establish how often the sequence repeats.

- **Entity consistency increases AI citations.** Test citation frequency and factual accuracy across a fixed question set before and after a documented change.

- **Language outweighs IP location, which outweighs the country parameter.** Repeat controlled comparisons before assigning an order to those influences.

- **A round timestamp means a frozen clock, or the captcha reveals NavBoost machinery.** The supplied evidence shows neither cause.

A fetch, a render, indexing, an appearance in an answer and a useful visit are different outcomes. A record of one cannot stand in for the others.

Field note · 23 November 2026

### When Googlebot came back

After the first tests, I left the logger running. On three later dates, requests that identified as Googlebot fetched the page’s HTML. Each time, the log later recorded a request for the small image that the page’s JavaScript loads. The shortest gap was just under 12 seconds. The longest was nearly 97.

Elapsed time from HTML to pixel across three visits that identified as Googlebot. The adjacent table gives the exact timings.

[Open the full-size chart](https://bogdanvuckovic.com/atlas/records/googlebot-return-visits-2026-11-23.png)

Time from HTML request to pixel request

Visit (UTC) Elapsed time

17 November 42.054 seconds

18 November 11.744 seconds

22 November 96.848 seconds

On 17 and 18 November, the requests identified themselves as Googlebot. DNS verification covers only the 22 November visit. That day, Googlebot requested the stylesheet just before the pixel, and forward and reverse DNS checks confirmed that both source addresses in that sequence belonged to Google.

One other request changed how I read the log. On 19 November, Googlebot-Image fetched the same pixel directly, with no preceding HTML request in that sequence. Counting pixel hits alone would have mixed an image fetch into the evidence for JavaScript execution. The order of the requests is what let me tell them apart.

Timings come from the server log for one instrumented page on bogdanvuckovic.com, reviewed on 23 November 2026. Indexing, rankings and AI citations were outside the scope of this measurement.

How the experiment was set up

The account describes a Cloudflare Worker scoped to one genuine notes page, serving the same content to every visitor. A small inline script requested a pixel when JavaScript ran. The logger recorded page and asset requests. The account says Google’s identity was checked against published IP ranges and reverse-then-forward DNS.

The follow-up compares the page request with the later pixel request, including its referrer and the timestamp value added by the script. The image crawler’s direct request carried neither.

For background, Google documents [JavaScript rendering](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) and identifies [InspectionTool as a testing crawler](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers#google-inspectiontool).

Preserved evidence and what is still missing

[Read the evidence extract and claim ledger](https://bogdanvuckovic.com/atlas/records/aeo-field-study-2026-11-14.json). It keeps short verbatim passages, the reported event times, source section references and a separate hypothesis list. Infrastructure identifiers and visitor-level data are omitted from this public extract.

The full session account is kept unchanged in my private archive. Its SHA-256 fingerprint is `fac5d2bf048616f8c4c2da53f097e6174520881916b74ebf63906097fbf733c4`. If the account is ever shared, the fingerprint shows it is the same file. It cannot show that the events in it happened.

The 23 November follow-up draws on a saved request log and DNS verification for the 22 November visit. The 14 November ledger lists what the original account was missing, including the raw request records and the deployed code.

How this revisits the earlier research

**When the AI misread the website (2023):** the logger shows when a machine reached the page. Whether it then described the site correctly is a separate question. **Traditional results versus SGE (2024):** knowing which pages a crawler fetched is one input to studying why answers cite some sources over others. It does not explain the choice. **Official search guidance (2026):** the experiment gives one site’s data to read the guidance against.

These connections are drawn in hindsight. They do not show that the earlier notes were planned as steps toward this experiment.

For Google’s AI search features, [current guidance](https://developers.google.com/search/docs/appearance/ai-features) keeps the usual SEO fundamentals and describes query fan-out and differing models. Being eligible does not guarantee being included.

Related research

## Questions that grew out of this work.

Some projects draw on the same document. Others explore a similar question. Each connection below explains how the two pieces relate.

Research integrity

## What still needs checking.

[Original page](https://bogdanvuckovic.com/atlas/aeo.html)

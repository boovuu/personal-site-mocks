---
title: "One website, two publishing systems · Bogdan Vučković"
description: "Marketing and content work across a hybrid Sanity + Webflow platform, joined through Vercel document rewrites."
canonical: "https://bogdanvuckovic.com/work/hybrid-publishing.html"
source: "https://bogdanvuckovic.com/work/hybrid-publishing.html"
---

[← Selected work](https://bogdanvuckovic.com/#work)

Furnished rentals · Hybrid publishing and content at scale

# One website, two publishing systems

I work on a website where the application, property data and marketing content do not all live in the same system. The visitor still needs a coherent route from a city guide to a relevant apartment.

**Platform context**

Sanity and React alongside Webflow marketing and editorial surfaces.

**Delivery layer**

Selected Webflow documents served through Vercel rewrites under the main domain.

**My contribution**

Webflow implementation, content systems, Sanity-backed components and verification, alongside the application and content teams.

## Give each system a clear responsibility.

Sanity supplies apartment content to the application. Webflow carries marketing pages and localised editorial guides. My work sits on the marketing and content side of that shared platform, coordinating with the people responsible for the application.

A page can combine Webflow editorial content with apartment cards backed by Sanity. That makes the agreement between the systems part of the page: identifiers, neighbourhood matches, images, destinations and what to show when there is no suitable result.

- **Sanity + React** Application and apartment content, including the data used by listing components.

- **Webflow** Marketing pages, CMS templates, travel guides and localised editorial content.

- **Vercel routing** Selected Webflow documents presented under the main website’s URLs.

Shared platform context. My implementation work covers the Webflow and content boundary.

## The public URL and the publishing origin are different.

A visitor can request a guide on the main domain while Vercel retrieves its document from Webflow. The page remains at the public URL. Here, document rewrite describes how the page is served.

That has a practical consequence: publishing to the Webflow origin can change what a reader sees on the main site for a rewritten route. I treat that as a shared release boundary and check the route, locale, links and metadata with that relationship in mind.

The mapping applies to selected paths. A page working on the Webflow origin does not establish that its route exists on the main domain. The application team owns that routing layer; I coordinate the page and publishing work with them.

## Keep the relationships intact as content grows.

The publishing work spans hundreds of CMS records across city, district, neighbourhood and editorial collections, with English and Spanish content. A reusable template needs the correct content bindings and destinations for each of those contexts.

I audited migrated guides against their Sanity sources, comparing the article body, images, embedded content, metadata and translations. That lets the team distinguish a page that exists in the destination CMS from a page that has retained the information it needs.

I also work on the relationships that make a guide useful. Related neighbourhoods need to belong to the appropriate district. Apartment components need matching Sanity data. An empty collection needs a deliberate presentation in each language.

## Let the content model drive the page.

My Webflow work includes CMS templates and custom components that bring Sanity-backed apartment content into the page. The layouts reuse the site’s card and typography conventions while the runtime handles the data-dependent behaviour.

For travel-guide hubs, I worked through collection bindings, featured articles, locale-aware destinations and native pagination. Server-rendered page states and links that survive a reload make the behaviour easier to check and maintain as the article set grows.

The checks cover the experience in both languages: which articles appear, where a card leads, how the page behaves on a phone and what happens at the end of a list. A shared template still needs that context checked.

## A small field change can affect the whole list.

Images copied from another content system can bring unnecessary file weight into Webflow. I audited those references, replaced oversized assets in the affected content and checked the resulting pages.

At this scale, preserving the content includes preserving its behaviour. A CMS edit can affect a list sorted by modification time. I compared the rendered card order, image references and localised text around bulk changes, with recovery material retained before the updates.

In [What website operations looks like between launches](https://bogdanvuckovic.com/notes/website-operations.html), I use two imaginary city guides to show how replacing a photograph can put a two-year-old story back at the top of the page.

On a site like this, [website operations](https://bogdanvuckovic.com/about/#website-operations) often means working backwards. I trace what a reader sees back to the source content, then work with the people responsible for each system to make and check the change.

## My contribution within a shared platform.

This case draws on the documented publishing topology, source-to-CMS migration audit, component records, pagination checks and image-replacement verification. The Sanity, React and Vercel architecture is shared platform context. My contribution covers Webflow and content implementation, Sanity-backed components, audits and release checks.

[See how a website workspace handles another set of operations →](https://bogdanvuckovic.com/work/website-workspace.html) [Return to the hybrid platform example →](https://bogdanvuckovic.com/#hybrid-publishing)

[Original page](https://bogdanvuckovic.com/work/hybrid-publishing.html)

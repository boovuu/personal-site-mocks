# Bogdan Vučković’s portfolio

[Bogdan Vučković’s public portfolio](https://bogdanvuckovic.com/) collects my case studies and essays. The [portfolio API documentation](https://bogdanvuckovic.com/docs/) shows how to retrieve them. This repository contains the site and the [Node.js client](cli/), published as [bogdanvuckovic-cli on npm](https://www.npmjs.com/package/bogdanvuckovic-cli).

## Portfolio API documentation

Use the [HTTP API reference](https://bogdanvuckovic.com/docs/#http) to list, search and read public pages. The [two-case sandbox](https://bogdanvuckovic.com/sandbox/) accepts the same requests without an API key.

    curl "https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1"

Use the returned ID to [read the case as JSON](https://bogdanvuckovic.com/sandbox/api/v1/pages/work-hybrid-publishing). The [worked example](https://bogdanvuckovic.com/docs/#quickstart) shows the response and how to continue to the next result.

## MCP server, CLI and JavaScript SDK

The [MCP server setup guide](https://bogdanvuckovic.com/docs/mcp/) includes a VS Code configuration. Connect to `https://bogdanvuckovic.com/mcp` over Streamable HTTP. Run `search_docs` with a topic, then call `get_page` with the exact URL of a result.

With Node.js 22 or later, try the [CLI and JavaScript SDK](https://bogdanvuckovic.com/cli/). The [Node.js section of the API docs](https://bogdanvuckovic.com/docs/#client) shows how to read the full case from the terminal.

    npx bogdanvuckovic-cli search "hybrid publishing"

## Site files

- `index.html`: the current homepage, a self-contained editorial page using Petar’s bitmap design. Its copy lives in this file.
- `work/website-workspace.html`: the detailed website workspace case (`work/wos.html` redirects here), linked from the broader enterprise website example.
- `work/hybrid-publishing.html`: the anonymised Sanity + Webflow hybrid publishing case.
- `assets/work-case.css`: the shared case-page layout and typography.
- `workbench.html`: Behind the site, the hub for explanations, design rules, and open decisions.
- `v9-carries-the-work.html`: annotated companion to the homepage.
- `archive.html`: earlier visual directions and identity exploration. Old URLs remain available.

The homepage links to Behind the site in its footer. Supporting pages provide a route back home.

## Updating

Edit current homepage copy in `index.html`. `site-content.js` and `content.duckdb` supply the earlier v9/v10 studies and the workbench; they do not render the current homepage. Use `node build-from-duckdb.js` when editing those legacy content sources. For current changes, run `node scripts/sync-navigation.js --check` and `node scripts/check-tokens.js .`, then review the page on desktop and mobile.

After a push to `main`, the **Update sitemap** workflow discovers published HTML pages on the site's domain. Link a new page from a listed public page, or give it a canonical link to its own HTTPS URL if it should be discoverable on its own. For example, `notes/new-story/index.html` is listed as `/notes/new-story/`. Public links can lead through multiple new pages in the same release.

The workflow excludes drafts, archived design variants, the crawler experiment, redirects, pages marked `noindex`, pages blocked for Googlebot in `robots.txt`, and copies that declare another canonical URL. It removes a repository-backed page when its source is deleted or it becomes ineligible. Routes served outside this repository can still be listed manually.

The workflow updates `lastmod` when a page first becomes public or when its text, links, search metadata, embedded data, or referenced local media and application scripts change. Dates use the mainline commit date in Belgrade time. CSS, favicons, and the shared analytics script are excluded. When the sitemap changes, the workflow commits it and requests a GitHub Pages build. You can rerun it from Actions to retry a publish.

## Draft limitations

The contact address is a placeholder, D.I.C.E. has no live artifact, and price and identity decisions remain open. Workbench status is manually maintained, not live telemetry.

The header and favicon use the identity study’s small Bearing coin. The favicon keeps its white needle and red tip legible on light and dark surfaces with a filled disk. Use `<link rel="icon" type="image/png" sizes="96x96" href="/favicon-compass.png">` on public pages. Keep that URL stable and export the PNG and the browser fallback `/favicon.ico` from `favicon.svg` when the artwork changes.

## Editorial revision · 11 October 2026

The homepage addresses business leaders through direction, judgement, and coordination. Three notes carry the researched thinking: the quartermaster analogy, brand versus website, and a website-purpose guide. `dice.html` adapts the existing identity study’s seed generator into a standalone project study; it is not a completed logbook or a port of the original engine. The author rejected the 38-styles case; it has been removed from current content and the database.

The database exporter now writes inside this checkout. The content drift check compares body copy as well as titles and returns a failure on divergence.

## Cinematic alternative

`cinematic.html` explores a full-screen sea, sky, guiding star and sailing ship. It shares the editorial content and leaves `index.html` intact. The hero uses a generated still image with slow movement; reduced-motion preferences disable the movement.

## Author details

The homepage holds the full author profile in its Person structured data. Run `python3 scripts/sync-author.py` to check for differences on published pages. After updating the homepage profile, use `python3 scripts/sync-author.py --write` to refresh the other full profiles and the About page, then review the diff. Short author references stay as they are.

## Public text formats

The site serves static files directly with GitHub Pages. Keep `.nojekyll` so the Markdown copies and `.well-known` discovery documents remain accessible. The homepage illustrations are unchanged JPEGs in `assets/home/`.

When editing published copy, run `python3 scripts/build-public-indexes.py` from this directory with Beautiful Soup 4 installed. The generator reads sitemap-backed public HTML only. It updates Markdown, section indexes, catalogs and the schema feed. Review the diff and commit the generated files with the source. For a new page, add a canonical URL and a Markdown alternate, commit the HTML locally, run `python3 scripts/update-sitemap.py`, then regenerate. The root `llms.txt` is curated by hand.

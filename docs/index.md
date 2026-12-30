---
title: "Bogdan Vučković’s portfolio API documentation · HTTP v1"
description: "Search my case studies and essays with a read-only HTTP API. Try a request without an API key, then use the page ID to read the full case in Markdown."
canonical: "https://bogdanvuckovic.com/docs/"
source: "https://bogdanvuckovic.com/docs/"
---

HTTP reference · v1

# Bogdan Vučković’s portfolio API docs

Search my case studies and essays with a read-only HTTP API. Try a request without an API key, then use the page ID to read the full case in Markdown.

## Try the API

To find [One website, two publishing systems](https://bogdanvuckovic.com/work/hybrid-publishing.html), search for “hybrid publishing”. Start in the [sandbox](https://bogdanvuckovic.com/sandbox/api/v1/pages), which contains two case studies. Both the sandbox and the full portfolio work without a login or API key.

Open [the search result in your browser](https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1) or run the same request in a terminal.

`curl "https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1"`

The sandbox returns two matches. With `limit=1` you get one case and a cursor for the next one.

```json
{
  "items": [
    {
      "id": "work-hybrid-publishing",
      "title": "One website, two publishing systems · Bogdan Vučković",
      "url": "https://bogdanvuckovic.com/work/hybrid-publishing.html",
      "markdown": "https://bogdanvuckovic.com/work/hybrid-publishing.md",
      "summary": "Marketing and content work across a hybrid Sanity + Webflow platform, joined through Vercel document rewrites.",
      "excerpt": "Furnished rentals · Hybrid publishing and content at scale"
    }
  ],
  "total": 2,
  "next_cursor": "1"
}
```

Use the first ID to [read the case in JSON](https://bogdanvuckovic.com/sandbox/api/v1/pages/work-hybrid-publishing). To see the other match, repeat the search with [`cursor=1`](https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1&cursor=1). In your own code, pass the exact value of `next_cursor` and stop when it is null.

Remove `/sandbox` from the URL to search all published pages.

## HTTP API reference

The base URL for all three requests is `https://bogdanvuckovic.com/api/v1`.

**`GET /search`** takes a `query` parameter. Try [a search for hybrid publishing](https://bogdanvuckovic.com/api/v1/search?query=hybrid%20publishing&limit=1). Each match includes an excerpt, a page ID and a link to the original.

**`GET /pages/{id}`** returns one source. Use `work-hybrid-publishing` to [read the full case](https://bogdanvuckovic.com/api/v1/pages/work-hybrid-publishing). The `text` field contains Markdown and `url` is the address to cite.

**`GET /pages`** lists the collection without a search term. Open the [page list](https://bogdanvuckovic.com/api/v1/pages) and use `limit` to choose between 1 and 20 items. Follow the cursor just as you would for a search.

The [OpenAPI specification](https://bogdanvuckovic.com/openapi.json) lists the parameters, response fields and error codes for all three requests.

**Find an essay by title.** Say you remember the piece about the email a salesperson writes around a link. A [search for website strategy](https://bogdanvuckovic.com/api/v1/search?query=website%20strategy&limit=3) brings up several pages. Look for [What I mean by website strategy](https://bogdanvuckovic.com/notes/website-strategy.html) in the results.

Now [search for the full title](https://bogdanvuckovic.com/api/v1/search?query=What%20I%20mean%20by%20website%20strategy&limit=1). Compare the first `id` from each request. You can use `notes-website-strategy` to [read the essay directly](https://bogdanvuckovic.com/api/v1/pages/notes-website-strategy).

## Use the Node.js client

The [bogdanvuckovic-cli package on npm](https://www.npmjs.com/package/bogdanvuckovic-cli) includes a command-line tool and a JavaScript SDK with TypeScript declarations. With Node.js 22 or later, search the full portfolio from your terminal.

`npx bogdanvuckovic-cli search "hybrid publishing"`

Find `work-hybrid-publishing` in the results. To print the case in Markdown, run the following command.

`npx bogdanvuckovic-cli get work-hybrid-publishing`

For installation instructions, see the [CLI and SDK guide](https://bogdanvuckovic.com/cli/). To write a script, follow the [JavaScript example](https://bogdanvuckovic.com/cli/#javascript). The [client source on GitHub](https://github.com/boovuu/personal-site-mocks/blob/main/cli/portfolio.mjs) shows how `searchPages`, `getPage` and `listPages` call the three HTTP endpoints.

## Connect to the MCP server

Use `https://bogdanvuckovic.com/mcp` as a Streamable HTTP endpoint in your MCP client. It reads the public portfolio without an account or an API key. Keep personal and confidential details out of search terms.

Follow the [MCP server setup guide](https://bogdanvuckovic.com/docs/mcp/) for a VS Code configuration, a worked example and connection troubleshooting.

Find `com.bogdanvuckovic/portfolio-docs` in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.bogdanvuckovic) or open the [server card](https://bogdanvuckovic.com/mcp/server-card) for connection details. If your reader works with ordinary links, use the [site index](https://bogdanvuckovic.com/llms.txt) or [page feed](https://bogdanvuckovic.com/pages.jsonl) instead. Each page in the feed links to its HTML and Markdown versions.

## Search, then check the source

Call `search_docs` with a short `query` such as “hybrid publishing”. You can set `limit` from 1 to 10. The default is five results. Each match includes a title, an excerpt and a canonical URL.

Pass that URL to `get_page` to read the complete text. For this example, open [One website, two publishing systems](https://bogdanvuckovic.com/work/hybrid-publishing.html) and check which work belonged to the application team. If a search comes back empty, try a shorter phrase.

To browse the whole collection, use `resources/list`. Read one of those URIs with `resources/read`. Both reading methods accept only pages in this collection.

## Test in the sandbox

Connect to `https://bogdanvuckovic.com/sandbox/mcp` to test an integration against two fixed case studies. The [sandbox guide](https://bogdanvuckovic.com/sandbox/) includes a sample search, an expected result and a way to check error handling.

## Errors and versioning

If a request fails, read `code` and `hint` in the JSON response. For a 429 response, wait the number of seconds in `Retry-After`. The limit is 600 reads a minute per running instance, shared by callers.

The current API is v1. Read the [versioning and deprecation policy](https://bogdanvuckovic.com/docs/versioning/) before building an integration.

[Original page](https://bogdanvuckovic.com/docs/)

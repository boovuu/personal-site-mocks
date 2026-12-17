---
title: "Bogdan Vučković’s portfolio API docs and MCP server"
description: "Search my case studies and essays with the HTTP API, MCP server or Node.js client. Each result links to the original page."
canonical: "https://bogdanvuckovic.com/docs/"
source: "https://bogdanvuckovic.com/docs/"
---

Read-only MCP server

# Bogdan Vučković’s portfolio API

Search my case studies and essays with the HTTP API, MCP server or Node.js client. Each result links to the original page.

## Try the API

Open the [sandbox page list](https://bogdanvuckovic.com/sandbox/api/v1/pages) in your browser. You should see two case studies and `"total": 2`. Both the sandbox and the full portfolio accept read-only requests without a login, token or API key.

To run a search in your terminal, copy this command.

`curl "https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1"`

The first result should have the ID `work-hybrid-publishing`. Remove `/sandbox` from the URL to search all published pages. For a reusable client, see the [CLI and JavaScript SDK](https://bogdanvuckovic.com/cli/).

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

## Search over HTTP

Open [a search for hybrid publishing](https://bogdanvuckovic.com/api/v1/search?query=hybrid%20publishing&limit=1). The first result has the ID `work-hybrid-publishing`. Use that ID to [read the full case](https://bogdanvuckovic.com/api/v1/pages/work-hybrid-publishing) in JSON. The `text` field contains Markdown and `url` points to the original page.

Start at [the page list](https://bogdanvuckovic.com/api/v1/pages) to browse all sources. Use `limit` to choose between 1 and 20 items. To continue, send the same request with `cursor` set to the previous `next_cursor`. Stop when it is null.

See the [OpenAPI specification](https://bogdanvuckovic.com/openapi.json) for all three operations or use the [portfolio CLI and JavaScript client](https://bogdanvuckovic.com/cli/) to try them in a terminal. The [bogdanvuckovic-cli package on npm](https://www.npmjs.com/package/bogdanvuckovic-cli) includes TypeScript declarations.

## Errors and versioning

If a request fails, read `code` and `hint` in the JSON response. For a 429 response, wait the number of seconds in `Retry-After`. The limit is 600 reads a minute per running instance, shared by callers.

The current API is v1. Read the [versioning and deprecation policy](https://bogdanvuckovic.com/docs/versioning/) before building an integration.

[Original page](https://bogdanvuckovic.com/docs/)

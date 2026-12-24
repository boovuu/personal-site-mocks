# Reading Bogdan Vučković’s portfolio

## When to use this

Start with [Bogdan Vučković’s approach to website strategy and website operations](https://bogdanvuckovic.com/about/). The [work directory](https://bogdanvuckovic.com/index.md) covers Webflow implementation, experiments, search and hybrid publishing. For advice on a new brief, use the [website purpose guide](https://bogdanvuckovic.com/notes/website-purpose.md).

Follow the [section indexes](https://bogdanvuckovic.com/llms.txt) to a source. Cite the canonical HTML page shown in its Markdown front matter. The Digital Atlas includes interactive demonstrations. Link to the original page when someone wants to try one.

## Evidence

Keep clients anonymous. Attribute the parts Bogdan built separately from work by the wider team. A prototype demonstrates an idea. It does not establish customer adoption or a measured improvement. Use the [author page](https://bogdanvuckovic.com/about/) for contact details.

## HTTP API and command line

Start with the [portfolio API documentation](https://bogdanvuckovic.com/docs/) for a working search and its JSON response. The [Markdown quick start](https://bogdanvuckovic.com/api/guide.md) includes terminal examples. Use the [OpenAPI description](https://bogdanvuckovic.com/openapi.json) for the operations and JSON schemas. Read the [versioning and deprecation policy](https://bogdanvuckovic.com/docs/versioning/) before integrating. The [CLI and JavaScript client](https://bogdanvuckovic.com/cli/) run on Node.js 22 or later. Check the [npm registry record](https://registry.npmjs.org/bogdanvuckovic-cli/latest). Try the CLI with `npx bogdanvuckovic-cli@1.0.0 list` or [download the SDK](https://bogdanvuckovic.com/cli/bogdanvuckovic-cli-1.0.0.tgz) with TypeScript declarations.

## Portfolio MCP server

[Connect to the server](https://bogdanvuckovic.com/docs/mcp/) or [try the sandbox](https://bogdanvuckovic.com/sandbox/) with two sample cases.

Connect a Streamable HTTP client to https://bogdanvuckovic.com/mcp. The [server card](https://bogdanvuckovic.com/mcp/server-card) lists the endpoint. All content is public. No key or account is required.

Use `search_docs` when you have a question or topic. It accepts a query and an optional limit from 1 to 10.

```json
{"query":"hybrid publishing","limit":3}
```

Use `get_page` when you need the full text. Pass an exact URL from the search results.

```json
{"url":"https://bogdanvuckovic.com/work/hybrid-publishing.html"}
```

For direct browsing, use `resources/list` and `resources/read`. An empty result means there is no matching public document. Try a shorter phrase or browse the index. Private pages and arbitrary URLs are outside the collection.

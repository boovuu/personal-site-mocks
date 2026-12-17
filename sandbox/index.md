---
title: "Portfolio search sandbox · Test environment"
description: "Try a read-only search against two fixed examples before connecting your client to the full portfolio."
canonical: "https://bogdanvuckovic.com/sandbox/"
source: "https://bogdanvuckovic.com/sandbox/"
---

Test environment

# Portfolio search sandbox

Try a read-only search against two fixed examples before connecting your client to the full portfolio.

## Use the test endpoint

Set the Streamable HTTP server URL in your MCP client to `https://bogdanvuckovic.com/sandbox/mcp`. You can connect without an account or an API key. This test environment uses a snapshot of the workspace and hybrid publishing cases. There are no live integrations or write operations.

## Check a result

Call `search_docs` with `{"query":"hybrid publishing","limit":1}`. The first result should be [One website, two publishing systems](https://bogdanvuckovic.com/work/hybrid-publishing.html). Send its URL to `get_page` and check that the response mentions Sanity.

Call `resources/list` to confirm the collection has two pages. Try a URL outside the collection with `get_page`. The result should flag an error and tell you how to find a published page.

## Read the full collection

Switch to the [public portfolio MCP server](https://bogdanvuckovic.com/docs/mcp/) to include the Digital Atlas and the essays in your search.

## Try the HTTP sandbox

Open the [sandbox page list](https://bogdanvuckovic.com/sandbox/api/v1/pages). You should see two items. Run [the same search over HTTP](https://bogdanvuckovic.com/sandbox/api/v1/search?query=hybrid%20publishing&limit=1) and compare the first result with the MCP result above.

To test a missing page, request `/sandbox/api/v1/pages/home`. The sandbox returns 404 and the error code `page_not_found`. To switch to the full collection, remove `/sandbox` from the path. The [HTTP API reference](https://bogdanvuckovic.com/docs/#http) lists all three endpoints.

[Original page](https://bogdanvuckovic.com/sandbox/)

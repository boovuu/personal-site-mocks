---
title: "Bogdan Vučković’s portfolio API · Read-only MCP server"
description: "Search my published case studies and essays, then open the original page to check the evidence."
canonical: "https://bogdanvuckovic.com/docs/"
source: "https://bogdanvuckovic.com/docs/"
---

Read-only MCP server

# Bogdan Vučković’s portfolio API

Search my published case studies and essays, then open the original page to check the evidence.

## Connect to the MCP server

Use `https://bogdanvuckovic.com/mcp` as a Streamable HTTP endpoint in your MCP client. It reads the public portfolio without an account or an API key. Keep personal and confidential details out of search terms.

Find `com.bogdanvuckovic/portfolio-docs` in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.bogdanvuckovic) or open the [server card](https://bogdanvuckovic.com/mcp/server-card) for connection details. If your reader works with ordinary links, use the [site index](https://bogdanvuckovic.com/llms.txt) or [page feed](https://bogdanvuckovic.com/pages.jsonl) instead. Each page in the feed links to its HTML and Markdown versions.

## Search, then check the source

Call `search_docs` with a short `query` such as “hybrid publishing”. You can set `limit` from 1 to 10. The default is five results. Each match includes a title, an excerpt and a canonical URL.

Pass that URL to `get_page` to read the complete text. For this example, open [One website, two publishing systems](https://bogdanvuckovic.com/work/hybrid-publishing.html) and check which work belonged to the application team. If a search comes back empty, try a shorter phrase.

To browse the whole collection, use `resources/list`. Read one of those URIs with `resources/read`. Both reading methods accept only pages in this collection.

## Test in the sandbox

Connect to `https://bogdanvuckovic.com/sandbox/mcp` to test an integration against two fixed case studies. The [sandbox guide](https://bogdanvuckovic.com/sandbox/) includes a sample search, an expected result and a way to check error handling.

[Original page](https://bogdanvuckovic.com/docs/)

---
title: "Bogdan Vučković’s portfolio CLI · Node.js client"
description: "Search case studies and essays in your terminal, then read the full text in Markdown."
canonical: "https://bogdanvuckovic.com/cli/"
source: "https://bogdanvuckovic.com/cli/"
---

Node.js client

# Bogdan Vučković’s portfolio CLI

Search case studies and essays in your terminal, then read the full text in Markdown.

## Get the client

Use Node.js 22 or later. [Download portfolio.mjs](https://bogdanvuckovic.com/api/portfolio.mjs) and check the [source on GitHub](https://github.com/boovuu/personal-site-mocks/blob/main/cli/portfolio.mjs). The client uses built-in Node modules and connects only to the public portfolio. It needs no account or API key.

Open a terminal in the folder where you saved the file. Run `node portfolio.mjs --help` to see the available commands.

## Search the portfolio

Run `node portfolio.mjs search "hybrid publishing"`. The first result should describe a website running two publishing systems. Look for its `id` in the JSON.

To browse by page, run `node portfolio.mjs list`. If the response contains a `next_cursor` value, add it to the end of the command to get the next set of results. Leave private information out of searches.

## Read a case

Run `node portfolio.mjs get work-hybrid-publishing` to print the complete case. Use the original [case study URL](https://bogdanvuckovic.com/work/hybrid-publishing.html) if you cite it.

## Use JavaScript

From another Node.js module in the same directory, use `import { searchPages, listPages, getPage } from "./portfolio.mjs"`. Each function returns a promise. Pass a topic to `searchPages` or a page ID to `getPage`.

See the [code examples](https://bogdanvuckovic.com/api/guide.md) or open the [portfolio API and MCP guide](https://bogdanvuckovic.com/docs/) for other ways to search.

[Original page](https://bogdanvuckovic.com/cli/)

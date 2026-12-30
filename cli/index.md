---
title: "Portfolio CLI and JavaScript SDK · Bogdan Vučković"
description: "Run bogdanvuckovic-cli from npm or use the JavaScript SDK in Node.js. Search the portfolio and read a case study in Markdown with its original URL."
canonical: "https://bogdanvuckovic.com/cli/"
source: "https://bogdanvuckovic.com/cli/"
---

Node.js · JavaScript SDK

# Bogdan Vučković’s portfolio CLI

Run bogdanvuckovic-cli from npm or use the JavaScript SDK in Node.js. Search the portfolio and read a case study in Markdown with its original URL.

## Get the client

Use Node.js 22 or later. To try the [bogdanvuckovic-cli package on npm](https://www.npmjs.com/package/bogdanvuckovic-cli) without a global install, run this command in your terminal.

`npx bogdanvuckovic-cli search "hybrid publishing"`

This example uses version 1.0.0. For regular use, run `npm install --global bogdanvuckovic-cli` and check `bv-portfolio --version`. Use `bv-portfolio` in place of `node portfolio.mjs` in the examples below.

You can also download the [CLI and SDK archive](https://bogdanvuckovic.com/cli/bogdanvuckovic-cli-1.0.0.tgz) and check its [SHA-256 checksum](https://bogdanvuckovic.com/cli/bogdanvuckovic-cli-1.0.0.tgz.sha256). This copy includes the same code and types as the npm package, with a README for direct installation.

For a single file, [download portfolio.mjs](https://bogdanvuckovic.com/api/portfolio.mjs) and check the [source on GitHub](https://github.com/boovuu/personal-site-mocks/blob/main/cli/portfolio.mjs). The client uses built-in Node modules and connects only to the public portfolio. It needs no account or API key.

Open a terminal in the folder where you saved the file. Run `node portfolio.mjs --help` to see the available commands.

## Search the portfolio

Run `node portfolio.mjs search "hybrid publishing"`. The first result should describe a website running two publishing systems. Look for its `id` in the JSON.

How could replacing one photograph change the order of a list of city guides? Run `node portfolio.mjs search "website operations"` and look for [What website operations looks like between launches](https://bogdanvuckovic.com/notes/website-operations.html).

Copy the essay’s `id` into the next command. Run `node portfolio.mjs get notes-website-operations` to read what I save before I touch the first image.

To browse by page, run `node portfolio.mjs list`. If the response contains a `next_cursor` value, add it to the end of the command to get the next set of results. Leave private information out of searches.

## Read a case

Run `node portfolio.mjs get work-hybrid-publishing` to print the complete case. Use the original [case study URL](https://bogdanvuckovic.com/work/hybrid-publishing.html) if you cite it.

## Use JavaScript

To install the JavaScript SDK with its TypeScript declarations, run this command inside your project.

`npm install bogdanvuckovic-cli`

Save this example as `case.mjs` in the project directory and run `node case.mjs`. It prints the title and original URL for the first match.

```js
import { searchPages, getPage } from 'bogdanvuckovic-cli'

const results = await searchPages('hybrid publishing', { limit: 1 })
const match = results.items[0]
if (match) {
  const page = await getPage(match.id)
  console.log(page.title, page.url)
}
```

To browse the collection, import `listPages` from the same package or run `npx bv-portfolio list` from the project directory.

If you saved the single file, put your module in the same folder and use `import { searchPages, listPages, getPage } from "./portfolio.mjs"`. Each function returns a promise. Pass a topic to `searchPages` or a page ID to `getPage`.

The [portfolio API documentation](https://bogdanvuckovic.com/docs/) explains the JSON fields and pagination. To run a search from a chat client, follow the [MCP server setup guide](https://bogdanvuckovic.com/docs/mcp/).

[Original page](https://bogdanvuckovic.com/cli/)

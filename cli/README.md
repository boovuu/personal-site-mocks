# Bogdan Vučković’s portfolio CLI and JavaScript client

Search public case studies and essays, then read a page in Markdown. This package uses Node.js 22 or later and has no runtime dependencies. It makes read-only requests to bogdanvuckovic.com. No account or API key is required. Use public topics and keep private details out of search queries.

## Use the command line

Run a search without a global install.

    npx bogdanvuckovic-cli@1.0.0 search "hybrid publishing"

To install the command and read the case behind the first match, run the following commands.

    npm install --global bogdanvuckovic-cli
    bv-portfolio list
    bv-portfolio search "hybrid publishing"
    bv-portfolio get work-hybrid-publishing

List and search print JSON. To continue, pass the value of next_cursor as the last argument to the same command. Stop when next_cursor is null. The get command takes a page ID and prints the full Markdown. Errors go to standard error and set a nonzero exit status.

## Use the JavaScript SDK

Install the package in your Node.js project.

    npm install bogdanvuckovic-cli

Use an ES module to look up a source. The package includes TypeScript declarations.

    import { listPages, searchPages, getPage } from 'bogdanvuckovic-cli'

    const results = await searchPages('hybrid publishing', { limit: 1 })
    if (results.items.length) {
      const page = await getPage(results.items[0].id)
      console.log(page.title, page.url)
    }

    const first = await listPages({ limit: 5 })
    if (first.next_cursor) {
      const next = await listPages({ limit: 5, cursor: first.next_cursor })
      console.log(next.items)
    }

The functions reject invalid requests. Search returns an empty list for a valid topic with no matches. Cite the canonical page URL when quoting a source.

## Read more

The [CLI guide](https://bogdanvuckovic.com/cli/) includes a [single-file download](https://bogdanvuckovic.com/api/portfolio.mjs) that you can run with Node.js. The [API guide](https://bogdanvuckovic.com/docs/) describes the HTTP and MCP interfaces. See the [OpenAPI document](https://bogdanvuckovic.com/openapi.json) for response schemas and the [source on GitHub](https://github.com/boovuu/personal-site-mocks/tree/main/cli) for the implementation.

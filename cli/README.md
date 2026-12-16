# Bogdan Vučković’s portfolio CLI and JavaScript SDK

Search public case studies and essays, then read a page in Markdown. The client runs on Node.js 22 or later, uses no third-party dependencies and makes read-only requests to bogdanvuckovic.com. No account or API key is required. Keep private details out of queries.

## Run a search

Use the versioned download from the portfolio. Run this in a terminal to try it without a global installation.

    npx https://bogdanvuckovic.com/cli/bogdanvuckovic-cli-1.0.0.tgz search "hybrid publishing"

To install the client in a project and read the first match, run these commands from the project directory.

    npm install https://bogdanvuckovic.com/cli/bogdanvuckovic-cli-1.0.0.tgz
    npx bv-portfolio list
    npx bv-portfolio search "hybrid publishing"
    npx bv-portfolio get work-hybrid-publishing

List and search print JSON. To continue, pass the value of next_cursor as the last argument to the same command. Stop when next_cursor is null. The get command prints the full Markdown. Errors go to standard error and set a nonzero exit status.

## Use the SDK

The package includes TypeScript declarations. Import its functions in an ES module.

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

The [CLI guide](https://bogdanvuckovic.com/cli/) also offers a [single-file download](https://bogdanvuckovic.com/api/portfolio.mjs). See the [API documentation](https://bogdanvuckovic.com/docs/) for HTTP and MCP examples or [test the API](https://bogdanvuckovic.com/sandbox/) with two case studies. Cite each page’s canonical URL.

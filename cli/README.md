# Bogdan Vučković’s portfolio CLI and JavaScript client

Search public case studies and essays and read the full Markdown on Node.js 22 or later. The client uses built-in modules and makes read-only requests to bogdanvuckovic.com. No account or API key is required. Keep confidential details out of search terms.

## Run the client

Read [the source](https://github.com/boovuu/personal-site-mocks/blob/main/cli/portfolio.mjs) and save [portfolio.mjs](https://bogdanvuckovic.com/api/portfolio.mjs).

    node portfolio.mjs list
    node portfolio.mjs search "hybrid publishing"
    node portfolio.mjs get work-hybrid-publishing

List and search print JSON. If next_cursor is present, pass its value as the last argument to the same command. The get command prints Markdown.

## Import the functions

    import { listPages, searchPages, getPage } from './portfolio.mjs'
    const { items } = await searchPages('hybrid publishing', { limit: 1 })
    if (items.length) console.log((await getPage(items[0].id)).url)

See [the API guide](https://bogdanvuckovic.com/docs/) for the HTTP and MCP interfaces and [the OpenAPI document](https://bogdanvuckovic.com/openapi.json) for field definitions. Cite the canonical page URL when quoting a source.

---
title: "Portfolio MCP server setup · Bogdan Vučković"
description: "Connect my read-only MCP server to VS Code, search for a case study with search_docs and open the source with get_page. No API key is required."
canonical: "https://bogdanvuckovic.com/docs/mcp/"
source: "https://bogdanvuckovic.com/docs/mcp/"
---

Model Context Protocol

# Bogdan Vučković’s portfolio MCP server

Connect my read-only MCP server to VS Code, search for a case study with search_docs and open the source with get_page. No API key is required.

## Connect to the MCP server

Choose Streamable HTTP in your Model Context Protocol (MCP) client. Paste this address into the server URL field.

`https://bogdanvuckovic.com/mcp`

Leave the authentication fields empty. This server can search and read public pages. It cannot change them, open arbitrary links or access private projects. Keep sensitive details out of your search.

Check the endpoint against the [server card](https://bogdanvuckovic.com/mcp/server-card) or look up `com.bogdanvuckovic/portfolio-docs` in the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.bogdanvuckovic).

## Set up VS Code

In VS Code with the Copilot harness, run `MCP: Add Server`, choose HTTP and enter the server URL above. Give the connection a name such as `portfolio`.

If you prefer a project file, this is a complete example for an empty `.mcp.json` at the workspace root. If you already have this file, merge the `portfolio` entry into your existing `mcpServers` object.

```json
{
  "mcpServers": {
    "portfolio": {
      "type": "http",
      "url": "https://bogdanvuckovic.com/mcp",
      "tools": [
        "search_docs",
        "get_page"
      ]
    }
  }
}
```

Use `MCP: List Servers` to check the connection. The [VS Code configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) explains the settings for different environments.

## Check a claim

Ask your MCP client, “Which system supplies apartment data and which one publishes the city guides? Show me the source.”

To reproduce the search yourself, call `search_docs` with `{"query":"hybrid publishing","limit":1}`. The first result should be [One website, two publishing systems](https://bogdanvuckovic.com/work/hybrid-publishing.html).

Pass that result’s exact URL to `get_page`. In the section on each system’s responsibilities, you can verify that Sanity supplies apartment content and Webflow handles editorial guides. Cite the case study itself.

Try a second question on the public server. “Did a story about a railway station really take the place of a story about a market? Quote the sentence that settles it.”

Call `search_docs` with `{"query":"website operations","limit":1}`. Pass the URL of [What website operations looks like between launches](https://bogdanvuckovic.com/notes/website-operations.html) to `get_page`. Under “The thing I save before I start”, I explain that I made up the market and the station. The [image audit and the checks on card order](https://bogdanvuckovic.com/work/hybrid-publishing.html#bulk-changes) were real.

To repeat the first question with just two case studies, change the server URL to `https://bogdanvuckovic.com/sandbox/mcp`. The [sandbox guide](https://bogdanvuckovic.com/sandbox/) gives the expected responses. The essay is only available on the public server.

## Check the connection

**A browser shows 405.** Opening the server address in a tab sends a GET request. The server accepts JSON-RPC requests over POST. Paste the URL into your MCP client, or try [the same search in a browser](https://bogdanvuckovic.com/api/v1/search?query=hybrid%20publishing&limit=1).

**A search returns no results.** Try a shorter phrase. If your client supports resources, use `resources/list` to browse titles and `resources/read` to open a listed URI.

**A page is unknown.** Copy the canonical URL from the result without adding a fragment or tracking parameters. The sandbox accepts only its two listed cases.

See the [HTTP API documentation](https://bogdanvuckovic.com/docs/) or use the [CLI and JavaScript SDK](https://bogdanvuckovic.com/cli/) if your project does not use MCP.

[Original page](https://bogdanvuckovic.com/docs/mcp/)

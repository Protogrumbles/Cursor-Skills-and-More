# Cursor Skills and More

A collection of tools, configurations, and projects for building an AI-powered development workflow in [Cursor](https://cursor.com).

## What's Inside

### AI Systems Explorer

A local-first, graph-based knowledge and execution visualizer that bridges **Obsidian** (knowledge layer) and **GitHub** (implementation layer) into a unified exploration experience. Maps relationships between notes, skills, MCP tools, workflows, repositories, schemas, and outputs across your projects.

- React 19 + TypeScript + Vite + Tailwind CSS 4 + React Flow
- Graph and catalog views with detail panels, filtering, search, and trace flow
- Ready for real Obsidian vault ingestion and GitHub API integration

```bash
cd ai-systems-explorer
npm install
npm run dev
```

## Recommended Cursor Setup

This repo pairs well with a set of MCP servers and Cursor skills for a fully integrated AI workflow. Here's what we use:

### MCP Servers

| Server | Purpose |
|--------|---------|
| [context7](https://github.com/upstash/context7) | Up-to-date library/framework documentation |
| [sequential-thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking) | Step-by-step reasoning for complex problems |
| [memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) | Persistent memory across sessions |
| [obsidian-mcp](https://github.com/StevenStavrakis/obsidian-mcp) | Read/write/search Obsidian vaults |
| [playwright](https://github.com/microsoft/playwright-mcp) | Browser automation and testing |
| [sentry](https://mcp.sentry.dev) | Error monitoring integration |

### Setting Up MCP Servers

Add servers to your `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "sequential-thinking": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    },
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    },
    "obsidian": {
      "command": "npx",
      "args": ["-y", "obsidian-mcp", "/path/to/your/vault"]
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}
```

Replace `/path/to/your/vault` with the absolute path to your Obsidian vault. Multiple vaults can be passed as additional arguments.

## Getting Started

1. Clone the repo
2. Copy the MCP server config above into your `~/.cursor/mcp.json`
3. Restart Cursor to activate the MCP servers
4. Explore the `ai-systems-explorer` project

## License

MIT

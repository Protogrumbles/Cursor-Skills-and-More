# Claude Code Skills and More

A collection of tools, configurations, and projects for building an AI-powered development workflow with [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

> **Looking for the Cursor version?** Switch to the [`main`](https://github.com/Protogrumbles/Cursor-Skills-and-More/tree/main) branch.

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

## Recommended Claude Code Setup

This repo pairs well with a set of MCP servers for a fully integrated AI workflow. Here's what we use:

### MCP Servers

| Server | Purpose |
|--------|---------|
| [context7](https://github.com/upstash/context7) | Up-to-date library/framework documentation |
| [sequential-thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking) | Step-by-step reasoning for complex problems |
| [memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory) | Persistent memory across sessions |
| [obsidian-mcp](https://github.com/StevenStavrakis/obsidian-mcp) | Read/write/search Obsidian vaults |
| [playwright](https://github.com/microsoft/playwright-mcp) | Browser automation and testing |
| [sentry](https://mcp.sentry.dev) | Error monitoring integration |

### Option A: CLI Commands (Recommended)

The fastest way to set up -- run these one at a time:

```bash
# Up-to-date library docs
claude mcp add --scope user --transport stdio context7 -- npx -y @upstash/context7-mcp

# Step-by-step reasoning
claude mcp add --scope user --transport stdio sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking

# Persistent memory across sessions
claude mcp add --scope user --transport stdio memory -- npx -y @modelcontextprotocol/server-memory

# Obsidian vault access (replace the path with your vault)
claude mcp add --scope user --transport stdio obsidian -- npx -y obsidian-mcp /path/to/your/vault

# Browser automation
claude mcp add --scope user --transport stdio playwright -- npx -y @playwright/mcp@latest

# Sentry error monitoring (uses OAuth -- run /mcp in Claude Code to authenticate)
claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp
```

Replace `/path/to/your/vault` with the absolute path to your Obsidian vault. Multiple vaults can be passed as additional arguments.

Verify everything is connected:

```bash
claude mcp list
```

### Option B: Manual JSON Config

Add to your `~/.claude.json` under the `mcpServers` key:

```json
{
  "mcpServers": {
    "context7": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "sequential-thinking": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    },
    "memory": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    },
    "obsidian": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "obsidian-mcp", "/path/to/your/vault"]
    },
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    },
    "sentry": {
      "type": "http",
      "url": "https://mcp.sentry.dev/mcp"
    }
  }
}
```

### Option C: Project-Scoped (Team Sharing)

This repo includes a `.mcp.json` at the root. When your team clones the repo, Claude Code automatically picks up the shared MCP config. Secrets use `${VAR}` syntax so each developer provides their own credentials via environment variables.

## Configuration Scopes

Claude Code supports three scopes for MCP config:

| Scope | Location | Shared? | Use Case |
|-------|----------|---------|----------|
| **User** | `~/.claude.json` | No | Personal servers available in all projects |
| **Project** | `.mcp.json` (repo root) | Yes (via git) | Team-standard tooling |
| **Local** | `~/.claude.json` (project path) | No | Overrides and experiments |

Local > Project > User in precedence.

## CLAUDE.md

This repo includes a `CLAUDE.md` file with project context and conventions that Claude Code reads automatically at the start of each session. Think of it as the Claude Code equivalent of Cursor rules.

## Getting Started

1. Clone the repo
2. Run the `claude mcp add` commands above (or copy the JSON config)
3. Restart Claude Code to activate the MCP servers
4. Verify with `claude mcp list`
5. Explore the `ai-systems-explorer` project

## Tips

- **Tool Search** is enabled by default on Sonnet 4+ and Opus 4+. It dynamically loads only the tools needed per task, cutting context usage by ~85%. Leave it on if you're running multiple MCP servers.
- **Import from Claude Desktop**: If you already have MCP servers configured in Claude Desktop, run `claude mcp add-from-claude-desktop` to bring them over.
- **Multiple vaults**: Pass additional vault paths as extra arguments to the obsidian-mcp command.

## License

MIT

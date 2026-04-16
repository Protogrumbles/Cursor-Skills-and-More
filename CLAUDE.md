# Project: Claude Code Skills and More

An AI-powered development workflow workspace with tools, MCP server configurations, and projects.

## Repository Structure

- `ai-systems-explorer/` — React + TypeScript graph-based knowledge visualizer (Vite, Tailwind CSS 4, React Flow)
- `.mcp.json` — Shared MCP server config for Claude Code (project scope)
- `CLAUDE.md` — This file; project context for Claude Code

## Conventions

- TypeScript for all new code
- Use existing project patterns and dependencies before adding new ones
- Prefer functional React components with hooks
- Tailwind CSS for styling (no CSS modules or styled-components)
- Keep commits focused and descriptive

## MCP Servers Available

This project is configured with MCP servers for library docs (context7), step-by-step reasoning (sequential-thinking), persistent memory, and browser automation (playwright). Obsidian and Sentry require per-user setup — see README.md.

## AI Systems Explorer

The main sub-project. Built with React 19, Vite 8, Tailwind CSS 4, and React Flow. Run with `cd ai-systems-explorer && npm install && npm run dev`. Uses mock data currently; architecture is ready for real Obsidian vault and GitHub API ingestion.

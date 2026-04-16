# AI Systems Explorer

A local-first, graph-first knowledge and execution visualizer that bridges **Obsidian** (knowledge layer) and **GitHub** (implementation layer) into a unified Zettelkasten-inspired exploration experience.

## What This Is

AI Systems Explorer maps the relationships between notes, skills, MCP tools, workflows, repositories, schemas, and outputs across your projects. Each node in the graph can resolve to an Obsidian note, a GitHub repo/file, or both — giving you a single view of how your thinking connects to your execution.

**Current state:** Running on mock data for a "Dinner Duel" card game project. The architecture is ready for real ingestion from an Obsidian vault and GitHub repositories.

## Architecture

```
src/
├── types/           # ExplorerEntity, GraphEdge, ObsidianContext, GitHubContext
├── data/            # Mock data (Dinner Duel project graph)
├── services/
│   ├── obsidian.ts  # Vault scanning stubs (scanVault, parseNote, extractWikiLinks, buildBacklinks)
│   ├── github.ts    # GitHub API stubs (fetchRepoContext, fetchUserRepos, mapEntityToGitHubFiles)
│   └── graphBuilder.ts  # Merge pipeline (buildGraphFromSources, mergeEntities, buildEdgesFromLinks)
├── utils/           # Entity colors, type labels, source detection
├── components/
│   ├── graph/       # React Flow canvas, custom EntityNode, GraphLegend
│   ├── sidebar/     # Left sidebar with sections, filters, search, tag cloud
│   ├── panels/      # Right detail panel with Overview/Context/Implementation/Relationships tabs
│   ├── Toolbar.tsx  # Graph/Catalog toggle, Trace Flow action
│   └── CatalogView.tsx  # Table-based entity listing
├── store.ts         # App state (useReducer + Context)
├── App.tsx          # Shell layout
└── main.tsx         # Entry point
```

## Running

```bash
cd ai-systems-explorer
npm install
npm run dev
```

Opens at `http://localhost:5173/` with mock data loaded.

## Data Model

Every entity supports dual context:

- **ObsidianContext** — note path, title, tags, wiki-link backlinks/outgoing, frontmatter, excerpt
- **GitHubContext** — repo, files, issues, PRs, branch, last commit

Entity types: `knowledge_doc`, `skill`, `mcp_tool`, `workflow`, `repository`, `schema`, `output`, `issue`, `project`

Relation types: `depends_on`, `invokes`, `produces`, `references`, `belongs_to`, `triggered_by`, `blocked_by`, `links_to`, `implemented_by`

## Plugging In Real Obsidian Vault Scanning

**File:** `src/services/obsidian.ts`

1. Implement `scanVault()` to recursively walk your vault directory and find all `.md` files
2. Implement `parseNote()` to extract YAML frontmatter, `[[wiki-links]]`, and `#tags` from each file
3. `buildBacklinks()` already has the algorithm — it just needs real parsed notes as input
4. `notesToEntities()` should map notes to entity types based on folder paths or frontmatter metadata

For local filesystem access, you'll need one of:
- Electron/Tauri for native fs access
- A small local Express server that reads the vault
- The Obsidian Local REST API community plugin

## Plugging In Real GitHub Integration

**File:** `src/services/github.ts`

1. Implement `fetchUserRepos()` using `GET /user/repos` (authenticated) or `GET /users/{owner}/repos`
2. Implement `fetchRepoContext()` to pull repo metadata, file tree, issues, and PRs
3. `mapEntityToGitHubFiles()` should match entities to files by name, path, or content patterns

Authentication: Pass a GitHub PAT via environment variable. The `GitHubConfig` interface already has a `token` field.

## Graph Builder Pipeline

**File:** `src/services/graphBuilder.ts`

`buildGraphFromSources()` is the main entry point. When ready:

1. Call `scanVault()` → `notesToEntities()`
2. Call `fetchUserRepos()` → `fetchRepoContext()` → `reposToEntities()`
3. Call `mergeEntities()` to combine by ID/name
4. Call `buildEdgesFromLinks()` to derive graph edges
5. Return the unified `ExplorerGraph`

Replace the mock data import in `App.tsx` with a call to this pipeline.

## Features

- **Graph View** — React Flow canvas with custom Zettelkasten-style card nodes, type color coding, animated edges for invocations, red edges for blockers
- **Catalog View** — Sortable table with name, type, source, project, status, connection count
- **Detail Panel** — Four-tab inspection: Overview, Context (Obsidian), Implementation (GitHub), Relationships
- **Sidebar** — Sectioned navigation by entity type, source/status filters, search, tag cloud, broken links section
- **Trace Flow** — Select a node and toggle Trace Flow to isolate its immediate upstream/downstream neighbors
- **Legend** — Color-coded type reference on the graph canvas

## Next Steps

- **Real Obsidian ingestion** — Implement vault scanning service
- **Real GitHub ingestion** — Implement API connector
- **MCP integration** — Surface MCP tool availability and invocation history
- **n8n workflows** — Map n8n workflow definitions to workflow entities
- **Persistent state** — Save graph layouts and user preferences locally
- **Multi-project** — Support multiple projects with cross-project edges
- **Search upgrade** — Full-text search across Obsidian note content and GitHub file content

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Flow (@xyflow/react)
- Lucide React (icons)

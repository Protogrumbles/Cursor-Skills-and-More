export type EntityType =
  | 'knowledge_doc'
  | 'skill'
  | 'mcp_tool'
  | 'workflow'
  | 'repository'
  | 'schema'
  | 'output'
  | 'issue'
  | 'project';

export type EntityStatus = 'active' | 'draft' | 'broken' | 'missing' | 'deprecated';

export type RelationType =
  | 'depends_on'
  | 'invokes'
  | 'produces'
  | 'references'
  | 'belongs_to'
  | 'triggered_by'
  | 'blocked_by'
  | 'links_to'
  | 'implemented_by';

export type SourceType = 'obsidian' | 'github' | 'hybrid';

export interface ObsidianContext {
  notePath?: string;
  noteTitle?: string;
  tags?: string[];
  backlinks?: string[];
  outgoingLinks?: string[];
  frontmatter?: Record<string, unknown>;
  excerpt?: string;
}

export interface GitHubContext {
  repo?: string;
  files?: string[];
  issues?: { id: number; title: string; status: string }[];
  prs?: { id: number; title: string; status: string }[];
  branch?: string;
  lastCommit?: string;
}

export interface ExplorerEntity {
  id: string;
  name: string;
  type: EntityType;
  status: EntityStatus;
  description?: string;
  project?: string;
  tags?: string[];
  inputs?: string[];
  outputs?: string[];
  dependencies?: string[];
  backlinks?: string[];
  obsidian?: ObsidianContext;
  github?: GitHubContext;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relation: RelationType;
  label?: string;
}

export interface ExplorerGraph {
  entities: ExplorerEntity[];
  edges: GraphEdge[];
}

export type ViewMode = 'graph' | 'catalog' | 'playbook';
export type DetailTab = 'overview' | 'context' | 'implementation' | 'relationships';

export type SidebarSection =
  | 'overview'
  | 'all_notes'
  | 'skills'
  | 'mcp_tools'
  | 'workflows'
  | 'repositories'
  | 'projects'
  | 'tags'
  | 'broken_links';

export type SourceFilter = 'all' | 'obsidian' | 'github' | 'hybrid';
export type StatusFilter = 'all' | 'active' | 'draft' | 'broken';

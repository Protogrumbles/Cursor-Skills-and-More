import type { ExplorerEntity, EntityType, SourceType, GraphEdge } from '../types';

export const TYPE_COLORS: Record<EntityType, string> = {
  knowledge_doc: '#3b82f6',
  skill: '#a855f7',
  mcp_tool: '#f97316',
  workflow: '#14b8a6',
  repository: '#22c55e',
  schema: '#06b6d4',
  output: '#10b981',
  issue: '#ef4444',
  project: '#6366f1',
};

export const TYPE_LABELS: Record<EntityType, string> = {
  knowledge_doc: 'Document',
  skill: 'Skill',
  mcp_tool: 'MCP Tool',
  workflow: 'Workflow',
  repository: 'Repository',
  schema: 'Schema',
  output: 'Output',
  issue: 'Issue',
  project: 'Project',
};

export const STATUS_COLORS: Record<string, string> = {
  active: '#22c55e',
  draft: '#eab308',
  broken: '#ef4444',
  missing: '#9ca3af',
  deprecated: '#78716c',
};

export function getEntitySource(entity: ExplorerEntity): SourceType {
  const hasObsidian = !!entity.obsidian?.notePath;
  const hasGitHub = !!entity.github?.repo;
  if (hasObsidian && hasGitHub) return 'hybrid';
  if (hasGitHub) return 'github';
  return 'obsidian';
}

export function getSourceIcon(source: SourceType): string {
  switch (source) {
    case 'obsidian': return '◈';
    case 'github': return '⟐';
    case 'hybrid': return '⬡';
  }
}

export function getDependencyCount(entityId: string, edges: GraphEdge[]): number {
  return edges.filter(e => e.source === entityId || e.target === entityId).length;
}

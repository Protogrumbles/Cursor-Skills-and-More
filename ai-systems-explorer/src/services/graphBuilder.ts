import type { ExplorerGraph, ExplorerEntity, GraphEdge } from '../types';
import type { VaultConfig } from './obsidian';
import type { GitHubConfig } from './github';

/**
 * Graph builder service — merges entities from Obsidian and GitHub
 * into a unified ExplorerGraph. Currently returns mock data;
 * replace with real ingestion pipelines when ready.
 */

export interface GraphBuilderConfig {
  obsidian?: VaultConfig;
  github?: GitHubConfig;
}

export async function buildGraphFromSources(
  _config: GraphBuilderConfig
): Promise<ExplorerGraph> {
  // TODO: Real implementation flow:
  // 1. scanVault() → parse notes → notesToEntities()
  // 2. fetchUserRepos() → fetchRepoContext() per repo → reposToEntities()
  // 3. Merge entities, deduplicate by name/path
  // 4. Build edges from wiki-links, dependencies, file references
  // 5. Resolve cross-source links (Obsidian note references a GitHub file)
  console.warn('[graphBuilder] buildGraphFromSources is a stub');
  return { entities: [], edges: [] };
}

export function mergeEntities(
  obsidianEntities: ExplorerEntity[],
  githubEntities: ExplorerEntity[]
): ExplorerEntity[] {
  // TODO: Merge by matching name, path, or explicit ID
  // When both sources have data for the same entity, combine contexts
  const merged = new Map<string, ExplorerEntity>();
  for (const e of [...obsidianEntities, ...githubEntities]) {
    const existing = merged.get(e.id);
    if (existing) {
      merged.set(e.id, {
        ...existing,
        ...e,
        obsidian: { ...existing.obsidian, ...e.obsidian },
        github: { ...existing.github, ...e.github },
        tags: [...new Set([...(existing.tags ?? []), ...(e.tags ?? [])])],
      });
    } else {
      merged.set(e.id, e);
    }
  }
  return Array.from(merged.values());
}

export function buildEdgesFromLinks(entities: ExplorerEntity[]): GraphEdge[] {
  // TODO: Walk entity outgoingLinks, dependencies, inputs/outputs
  // Create typed edges for each relationship found
  const edges: GraphEdge[] = [];
  const entityIds = new Set(entities.map(e => e.id));

  for (const entity of entities) {
    for (const dep of entity.dependencies ?? []) {
      if (entityIds.has(dep)) {
        edges.push({
          id: `${entity.id}->dep->${dep}`,
          source: entity.id,
          target: dep,
          relation: 'depends_on',
        });
      }
    }
  }

  return edges;
}

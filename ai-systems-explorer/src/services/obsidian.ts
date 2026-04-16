import type { ExplorerEntity, ObsidianContext } from '../types';

/**
 * Placeholder for Obsidian vault integration.
 * Replace these stubs with real filesystem access (e.g. via Electron fs,
 * Tauri, or a local server) to parse an actual vault directory.
 */

export interface VaultConfig {
  vaultPath: string;
}

export interface ParsedNote {
  path: string;
  title: string;
  content: string;
  frontmatter: Record<string, unknown>;
  wikiLinks: string[];
  tags: string[];
}

export async function scanVault(_config: VaultConfig): Promise<ParsedNote[]> {
  // TODO: Recursively walk vaultPath, find all .md files
  // Parse YAML frontmatter, extract wiki-links [[...]], extract #tags
  console.warn('[obsidian] scanVault is a stub — returning empty');
  return [];
}

export function parseNote(_filePath: string, _content: string): ParsedNote {
  // TODO: Parse a single .md file:
  // 1. Extract YAML frontmatter between --- delimiters
  // 2. Extract [[wiki-links]] from body
  // 3. Extract #tags from body and frontmatter
  // 4. Build title from filename or frontmatter title field
  throw new Error('parseNote not implemented — stub only');
}

export function extractWikiLinks(_content: string): string[] {
  // TODO: Regex for [[link]] and [[link|alias]] patterns
  // Return array of link targets (without aliases)
  return [];
}

export function buildBacklinks(notes: ParsedNote[]): Map<string, string[]> {
  // TODO: For each note, find all other notes that link to it
  // Return a map of notePath -> array of backlink source paths
  const backlinkMap = new Map<string, string[]>();
  for (const note of notes) {
    for (const link of note.wikiLinks) {
      const existing = backlinkMap.get(link) ?? [];
      existing.push(note.path);
      backlinkMap.set(link, existing);
    }
  }
  return backlinkMap;
}

export function noteToObsidianContext(note: ParsedNote, backlinks: string[]): ObsidianContext {
  return {
    notePath: note.path,
    noteTitle: note.title,
    tags: note.tags,
    backlinks,
    outgoingLinks: note.wikiLinks,
    frontmatter: note.frontmatter,
    excerpt: note.content.slice(0, 200),
  };
}

export function notesToEntities(_notes: ParsedNote[]): ExplorerEntity[] {
  // TODO: Convert parsed notes into ExplorerEntity objects
  // Map note metadata to entity type heuristics (e.g. notes in /skills/ -> 'skill')
  console.warn('[obsidian] notesToEntities is a stub');
  return [];
}

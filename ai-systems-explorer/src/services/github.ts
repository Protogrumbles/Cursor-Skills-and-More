import type { ExplorerEntity, GitHubContext } from '../types';

/**
 * Placeholder for GitHub integration.
 * Replace stubs with calls to GitHub REST/GraphQL API or
 * local git operations via a backend service.
 */

export interface GitHubConfig {
  token?: string;
  owner: string;
  repos?: string[];
}

export interface RepoContext {
  name: string;
  fullName: string;
  description?: string;
  defaultBranch: string;
  lastCommitSha: string;
  lastCommitDate: string;
  files: string[];
  issues: { id: number; title: string; status: string }[];
  prs: { id: number; title: string; status: string }[];
}

export async function fetchRepoContext(
  _config: GitHubConfig,
  _repoName: string
): Promise<RepoContext | null> {
  // TODO: Call GitHub API:
  // GET /repos/{owner}/{repo}
  // GET /repos/{owner}/{repo}/git/trees/{branch}?recursive=1
  // GET /repos/{owner}/{repo}/issues?state=all
  // GET /repos/{owner}/{repo}/pulls?state=all
  console.warn('[github] fetchRepoContext is a stub — returning null');
  return null;
}

export async function fetchUserRepos(_config: GitHubConfig): Promise<string[]> {
  // TODO: GET /users/{owner}/repos or /user/repos (authenticated)
  console.warn('[github] fetchUserRepos is a stub');
  return [];
}

export function mapEntityToGitHubFiles(
  _entity: ExplorerEntity,
  _repoContext: RepoContext
): string[] {
  // TODO: Use entity name/tags to find related files in the repo tree
  // Could match by filename, directory, or content search
  return [];
}

export function repoToGitHubContext(repo: RepoContext): GitHubContext {
  return {
    repo: repo.fullName,
    files: repo.files,
    issues: repo.issues,
    prs: repo.prs,
    branch: repo.defaultBranch,
    lastCommit: repo.lastCommitSha,
  };
}

export function reposToEntities(_repos: RepoContext[]): ExplorerEntity[] {
  // TODO: Convert repo data into ExplorerEntity objects of type 'repository'
  console.warn('[github] reposToEntities is a stub');
  return [];
}

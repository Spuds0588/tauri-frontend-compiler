import { bytesToBase64, isTauriProject, toBytes, toFileMap } from './files.js';
import type {
  FileInput,
  PublishResult,
  TauriProject,
  TriggerResult,
  WorkflowRun,
} from './types.js';

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface GitHubOptions {
  token: string;
  /** GitHub REST API base URL. Defaults to `https://api.github.com`. */
  apiUrl?: string;
  /** Custom fetch implementation. Defaults to global `fetch`. */
  fetch?: FetchLike;
}

export interface PublishProjectOptions extends GitHubOptions {
  /** Repository owner (user or organization). Defaults to the token's user. */
  owner?: string;
  /**
   * Login of the token user. Defaults to the login returned by GitHub when
   * needed. Used to choose `/user/repos` when creating a missing repository.
   */
  login?: string;
  /** Repository name. Defaults to the project name for generated projects. */
  repo?: string;
  /** Branch to commit to. Defaults to the repository's default branch. */
  branch?: string;
  /** Commit message. */
  message?: string;
  description?: string;
  /** Visibility for a newly created repository. Defaults to false (public). */
  private?: boolean;
  /** Create the repository when it does not exist. Defaults to true. */
  createRepo?: boolean;
}

export interface TriggerOptions extends GitHubOptions {
  owner: string;
  repo: string;
  /** Workflow file name or ID. Defaults to `build.yml`. */
  workflow?: string;
  /** Branch or tag to run the workflow on. Defaults to `main`. */
  ref?: string;
  inputs?: Record<string, string>;
  /** Wait for the run to appear and return its URL. Defaults to true. */
  waitForRun?: boolean;
  /** How long to wait for the run to appear. Defaults to 20000 ms. */
  timeoutMs?: number;
  /** Poll interval. Defaults to 1500 ms. */
  intervalMs?: number;
}

export class GitHubApiError extends Error {
  readonly status: number;
  readonly method: string;
  readonly path: string;

  constructor(message: string, status: number, method: string, path: string) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.method = method;
    this.path = path;
  }
}

interface RepoInfo {
  default_branch?: string;
  html_url?: string;
  name?: string;
}

interface GitRef {
  object: { sha: string };
}

interface GitCommit {
  sha: string;
  tree: { sha: string };
}

interface GitHubRunRaw {
  id: number;
  status?: string;
  conclusion?: string | null;
  html_url?: string;
  created_at?: string;
}

function encodeSegment(value: string): string {
  return encodeURIComponent(value);
}

function encodeRefPath(branch: string): string {
  return branch.split('/').map(encodeURIComponent).join('/');
}

function apiBase(options: GitHubOptions): string {
  return (options.apiUrl ?? 'https://api.github.com').replace(/\/+$/, '');
}

async function request<T>(
  options: GitHubOptions,
  method: string,
  path: string,
  body?: unknown,
  extra: { allow404?: boolean; allow409?: boolean } = {},
): Promise<T | undefined> {
  const fetchImpl = options.fetch ?? fetch;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${options.token}`,
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  let response: Response;
  try {
    response = await fetchImpl(apiBase(options) + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new GitHubApiError(
      `Could not reach GitHub (${method} ${path}): ${reason}`,
      0,
      method,
      path,
    );
  }
  if (response.status === 404 && extra.allow404) return undefined;
  if (response.status === 409 && extra.allow409) return undefined;

  const text = await response.text();
  let parsed: unknown;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = undefined;
    }
  }
  if (!response.ok) {
    const message =
      parsed && typeof parsed === 'object' && 'message' in parsed
        ? String((parsed as { message: unknown }).message)
        : text.slice(0, 300) || response.statusText;
    throw new GitHubApiError(
      `${method} ${path} failed with HTTP ${response.status}: ${message}`,
      response.status,
      method,
      path,
    );
  }
  return parsed as T | undefined;
}

/** Return the login of the user that owns the token. */
export async function getAuthenticatedUser(
  options: GitHubOptions,
): Promise<{ login: string; id: number }> {
  const user = await request<{ login: string; id?: number }>(options, 'GET', '/user');
  if (!user?.login) throw new Error('GitHub did not return a user for this token.');
  return { login: user.login, id: user.id ?? 0 };
}

/**
 * Commit all project files to a GitHub repository in one commit, creating the
 * repository when it does not exist. Uses the Git Data API, so text and binary
 * files are written atomically.
 */
export async function publishProject(
  project: FileInput | TauriProject,
  options: PublishProjectOptions,
): Promise<PublishResult> {
  const files = toFileMap(project);
  if (files.size === 0) throw new Error('Cannot publish an empty project.');

  let login = options.login;
  if (!options.owner) {
    login = login ?? (await getAuthenticatedUser(options)).login;
  }
  const owner = options.owner ?? login!;
  const repo = options.repo ?? (isTauriProject(project) ? project.name : undefined);
  if (!repo) {
    throw new Error('publishProject needs options.repo when the project has no name.');
  }

  const repoPath = `/repos/${encodeSegment(owner)}/${encodeSegment(repo)}`;
  let repoInfo = await request<RepoInfo>(options, 'GET', repoPath, undefined, { allow404: true });
  let created = false;
  if (!repoInfo) {
    if (options.createRepo === false) {
      throw new GitHubApiError(
        `Repository ${owner}/${repo} does not exist.`,
        404,
        'GET',
        repoPath,
      );
    }
    // An explicit owner can be a personal account or an organization. Resolve
    // the authenticated login before deciding which create endpoint to use.
    const authenticatedLogin = login ?? (await getAuthenticatedUser(options)).login;
    login = authenticatedLogin;
    const createPath =
      owner.toLowerCase() === authenticatedLogin.toLowerCase()
        ? '/user/repos'
        : `/orgs/${encodeSegment(owner)}/repos`;
    repoInfo = await request<RepoInfo>(options, 'POST', createPath, {
      name: repo,
      description: options.description ?? 'Tauri app',
      private: options.private ?? false,
      auto_init: false,
    });
    created = true;
  }
  if (!repoInfo) throw new Error(`Could not access repository ${owner}/${repo}.`);

  const defaultBranch = repoInfo.default_branch || 'main';
  const branch = options.branch ?? defaultBranch;
  const refPath = `${repoPath}/git/ref/heads/${encodeRefPath(branch)}`;
  const targetRef = await request<GitRef>(options, 'GET', refPath, undefined, {
    allow404: true,
    allow409: true,
  });

  let parentSha: string | undefined = targetRef?.object?.sha;
  let baseTreeSha: string | undefined;

  if (!parentSha && branch !== defaultBranch) {
    const baseRef = await request<GitRef>(
      options,
      'GET',
      `${repoPath}/git/ref/heads/${encodeRefPath(defaultBranch)}`,
      undefined,
      { allow404: true, allow409: true },
    );
    if (baseRef?.object?.sha) {
      parentSha = baseRef.object.sha;
    }
  }
  if (parentSha) {
    const parentCommit = await request<GitCommit>(
      options,
      'GET',
      `${repoPath}/git/commits/${encodeSegment(parentSha)}`,
    );
    baseTreeSha = parentCommit?.tree?.sha;
  }

  const treeEntries: { path: string; mode: string; type: 'blob'; sha: string }[] = [];
  const sortedPaths = [...files.keys()].sort();
  for (const path of sortedPaths) {
    const blob = await request<{ sha: string }>(options, 'POST', `${repoPath}/git/blobs`, {
      content: bytesToBase64(toBytes(files.get(path)!)),
      encoding: 'base64',
    });
    if (!blob?.sha) throw new Error(`GitHub did not return a blob SHA for ${path}.`);
    treeEntries.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
  }

  const treeBody: { tree: typeof treeEntries; base_tree?: string } = { tree: treeEntries };
  if (baseTreeSha) treeBody.base_tree = baseTreeSha;
  const tree = await request<{ sha: string }>(options, 'POST', `${repoPath}/git/trees`, treeBody);
  if (!tree?.sha) throw new Error('GitHub did not return a tree SHA.');

  const commit = await request<{ sha: string }>(options, 'POST', `${repoPath}/git/commits`, {
    message: options.message ?? 'Update project files from the Tauri IDE',
    tree: tree.sha,
    parents: parentSha ? [parentSha] : [],
  });
  if (!commit?.sha) throw new Error('GitHub did not return a commit SHA.');

  if (targetRef) {
    await request(options, 'PATCH', `${repoPath}/git/refs/heads/${encodeRefPath(branch)}`, {
      sha: commit.sha,
      force: false,
    });
  } else {
    await request(options, 'POST', `${repoPath}/git/refs`, {
      ref: `refs/heads/${branch}`,
      sha: commit.sha,
    });
  }

  const htmlBase = (repoInfo.html_url ?? `https://github.com/${owner}/${repo}`).replace(/\/+$/, '');
  return {
    owner,
    repo,
    branch,
    commitSha: commit.sha,
    commitUrl: `${htmlBase}/commit/${commit.sha}`,
    created,
    files: sortedPaths.length,
  };
}

function mapRun(raw: GitHubRunRaw): WorkflowRun {
  return {
    id: raw.id,
    status: raw.status ?? 'queued',
    conclusion: raw.conclusion ?? null,
    htmlUrl: raw.html_url ?? '',
    createdAt: raw.created_at ?? '',
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Trigger a workflow with `workflow_dispatch`. By default it waits briefly for
 * the run to appear and returns its URL.
 */
export async function triggerWorkflow(options: TriggerOptions): Promise<TriggerResult> {
  const workflow = options.workflow ?? 'build.yml';
  const repoPath = `/repos/${encodeSegment(options.owner)}/${encodeSegment(options.repo)}`;
  const workflowPath = `${repoPath}/actions/workflows/${encodeSegment(workflow)}`;
  let ref = options.ref;
  if (!ref) {
    const repoInfo = await request<RepoInfo>(options, 'GET', repoPath);
    ref = repoInfo?.default_branch || 'main';
  }

  await request(options, 'POST', `${workflowPath}/dispatches`, {
    ref,
    ...(options.inputs ? { inputs: options.inputs } : {}),
  });

  const result: TriggerResult = { workflow, ref, run: null };
  if (options.waitForRun === false) return result;

  const timeoutMs = options.timeoutMs ?? 20000;
  const intervalMs = options.intervalMs ?? 1500;
  const deadline = Date.now() + timeoutMs;
  // Allow a small clock difference between the browser and GitHub.
  const since = new Date(Date.now() - 5000).toISOString();

  for (;;) {
    const data = await request<{ workflow_runs?: GitHubRunRaw[] }>(
      options,
      'GET',
      `${workflowPath}/runs?event=workflow_dispatch&branch=${encodeURIComponent(ref)}&per_page=10`,
    );
    const runs = data?.workflow_runs ?? [];
    const match = runs.find((run) => !run.created_at || run.created_at >= since);
    if (match) {
      result.run = mapRun(match);
      if (result.run.htmlUrl) result.runUrl = result.run.htmlUrl;
      return result;
    }
    const remaining = deadline - Date.now();
    if (intervalMs <= 0 || remaining <= 0) return result;
    await sleep(Math.min(intervalMs, remaining));
  }
}

/** Fetch a single workflow run by ID. */
export async function getWorkflowRun(
  options: GitHubOptions & { owner: string; repo: string; runId: number },
): Promise<WorkflowRun> {
  const repoPath = `/repos/${encodeSegment(options.owner)}/${encodeSegment(options.repo)}`;
  const raw = await request<GitHubRunRaw>(
    options,
    'GET',
    `${repoPath}/actions/runs/${options.runId}`,
  );
  if (!raw) throw new Error(`Workflow run ${options.runId} was not found.`);
  return mapRun(raw);
}

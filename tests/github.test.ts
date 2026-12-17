import { describe, expect, it } from 'vitest';
import {
  createTauriProject,
  getWorkflowRun,
  GitHubApiError,
  publishProject,
  triggerWorkflow,
  type FetchLike,
} from '../src/index';

interface MockRepo {
  owner: string;
  name: string;
  default_branch: string;
  html_url: string;
  private: boolean;
}

interface MockRun {
  id: number;
  status: string;
  conclusion: string | null;
  html_url: string;
  created_at: string;
  branch: string;
  workflow: string;
}

interface RecordedRequest {
  method: string;
  path: string;
  url: string;
  body: any;
  authorization: string | null;
}

function createMockGitHub(options: { failAuth?: boolean; suppressRunCreation?: boolean } = {}) {
  const repos = new Map<string, MockRepo>();
  const refs = new Map<string, string>();
  const commits = new Map<string, { tree: string; parents: string[]; message: string }>();
  const trees = new Map<string, Map<string, { content: string; mode: string }>>();
  const blobs = new Map<string, string>();
  const runs: MockRun[] = [];
  const requests: RecordedRequest[] = [];
  let counter = 0;

  const key = (owner: string, repo: string) => `${owner}/${repo}`;

  const fetch: FetchLike = async (url, init = {}) => {
    const method = (init.method ?? 'GET').toUpperCase();
    const headers = (init.headers ?? {}) as Record<string, string>;
    const body = init.body ? JSON.parse(String(init.body)) : undefined;
    const parsed = new URL(url);
    const path = parsed.pathname;
    requests.push({ method, path, url, body, authorization: headers.Authorization ?? null });

    const json = (status: number, data: unknown) =>
      new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json' },
      });
    const notFound = () => json(404, { message: 'Not Found' });
    const noContent = () => new Response(null, { status: 204 });

    if (options.failAuth) return json(401, { message: 'Bad credentials' });

    if (method === 'GET' && path === '/user') return json(200, { login: 'octocat', id: 1 });

    const userRepoCreate = path.match(/^\/user\/repos$/);
    const orgRepoCreate = path.match(/^\/orgs\/([^/]+)\/repos$/);
    if (method === 'POST' && (userRepoCreate || orgRepoCreate)) {
      const owner = orgRepoCreate ? decodeURIComponent(orgRepoCreate[1]!) : 'octocat';
      const name = body.name as string;
      const repoKey = key(owner, name);
      if (repos.has(repoKey)) return json(422, { message: 'Repository creation failed.' });
      const repo: MockRepo = {
        owner,
        name,
        default_branch: 'main',
        html_url: `https://github.com/${owner}/${name}`,
        private: Boolean(body.private),
      };
      repos.set(repoKey, repo);
      return json(201, repo);
    }

    let match = path.match(/^\/repos\/([^/]+)\/([^/]+)$/);
    if (match && method === 'GET') {
      const repo = repos.get(key(decodeURIComponent(match[1]!), decodeURIComponent(match[2]!)));
      return repo ? json(200, repo) : notFound();
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/ref\/heads\/(.+)$/);
    if (match && method === 'GET') {
      const sha = refs.get(`${key(decodeURIComponent(match[1]!), decodeURIComponent(match[2]!))}/${decodeBranch(match[3]!)}`);
      return sha ? json(200, { ref: `refs/heads/${decodeBranch(match[3]!)}`, object: { sha } }) : notFound();
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/commits\/([^/]+)$/);
    if (match && method === 'GET') {
      const sha = decodeURIComponent(match[3]!);
      const commit = commits.get(sha);
      return commit ? json(200, { sha, tree: { sha: commit.tree } }) : notFound();
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/blobs$/);
    if (match && method === 'POST') {
      expect(body.encoding).toBe('base64');
      const sha = `blob-${++counter}`;
      blobs.set(sha, body.content);
      return json(201, { sha });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/trees$/);
    if (match && method === 'POST') {
      const snapshot = new Map<string, { content: string; mode: string }>();
      if (body.base_tree) {
        const base = trees.get(body.base_tree);
        if (!base) return json(422, { message: 'base_tree not found' });
        for (const [entryPath, entry] of base) snapshot.set(entryPath, entry);
      }
      for (const entry of body.tree as { path: string; mode: string; sha: string }[]) {
        const content = blobs.get(entry.sha);
        if (content === undefined) return json(422, { message: `unknown blob ${entry.sha}` });
        snapshot.set(entry.path, { content, mode: entry.mode });
      }
      const sha = `tree-${++counter}`;
      trees.set(sha, snapshot);
      return json(201, { sha });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/commits$/);
    if (match && method === 'POST') {
      const sha = `commit-${++counter}`;
      commits.set(sha, {
        tree: body.tree,
        parents: body.parents ?? [],
        message: body.message,
      });
      return json(201, { sha });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/refs\/heads\/(.+)$/);
    if (match && method === 'PATCH') {
      const repoKey = key(decodeURIComponent(match[1]!), decodeURIComponent(match[2]!));
      const branch = decodeBranch(match[3]!);
      refs.set(`${repoKey}/${branch}`, body.sha);
      return json(200, { object: { sha: body.sha } });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/git\/refs$/);
    if (match && method === 'POST') {
      const repoKey = key(decodeURIComponent(match[1]!), decodeURIComponent(match[2]!));
      expect(body.ref.startsWith('refs/heads/')).toBe(true);
      const branch = body.ref.slice('refs/heads/'.length);
      refs.set(`${repoKey}/${branch}`, body.sha);
      return json(201, { ref: body.ref, object: { sha: body.sha } });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/actions\/workflows\/([^/]+)\/dispatches$/);
    if (match && method === 'POST') {
      const repo = repos.get(key(decodeURIComponent(match[1]!), decodeURIComponent(match[2]!)));
      if (!repo) return notFound();
      const workflow = decodeURIComponent(match[3]!);
      if (workflow !== 'build.yml' && workflow !== '42') return notFound();
      if (!options.suppressRunCreation) {
        runs.unshift({
          id: 100 + runs.length + 1,
          status: 'queued',
          conclusion: null,
          html_url: `${repo.html_url}/actions/runs/${100 + runs.length + 1}`,
          created_at: new Date().toISOString(),
          branch: body.ref,
          workflow,
        });
      }
      return noContent();
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/actions\/workflows\/([^/]+)\/runs$/);
    if (match && method === 'GET') {
      const branch = parsed.searchParams.get('branch');
      const workflow = decodeURIComponent(match[3]!);
      const list = runs.filter(
        (run) => run.workflow === workflow && (!branch || run.branch === branch),
      );
      return json(200, {
        total_count: list.length,
        workflow_runs: list.map((run) => ({
          id: run.id,
          status: run.status,
          conclusion: run.conclusion,
          html_url: run.html_url,
          created_at: run.created_at,
        })),
      });
    }

    match = path.match(/^\/repos\/([^/]+)\/([^/]+)\/actions\/runs\/(\d+)$/);
    if (match && method === 'GET') {
      const run = runs.find((item) => item.id === Number(match![3]));
      return run
        ? json(200, {
            id: run.id,
            status: 'completed',
            conclusion: 'success',
            html_url: run.html_url,
            created_at: run.created_at,
          })
        : notFound();
    }

    return notFound();
  };

  return {
    fetch,
    repos,
    refs,
    commits,
    trees,
    runs,
    requests,
    seedRepo(owner: string, name: string) {
      const repo: MockRepo = {
        owner,
        name,
        default_branch: 'main',
        html_url: `https://github.com/${owner}/${name}`,
        private: false,
      };
      repos.set(key(owner, name), repo);
      return repo;
    },
    snapshot(repoOwner: string, repoName: string, branch: string) {
      const sha = refs.get(`${key(repoOwner, repoName)}/${branch}`);
      if (!sha) throw new Error('missing ref');
      const commit = commits.get(sha);
      if (!commit) throw new Error('missing commit');
      const tree = trees.get(commit.tree);
      if (!tree) throw new Error('missing tree');
      return { sha, commit, tree };
    },
  };
}

function decodeBranch(segment: string): string {
  return segment.split('/').map(decodeURIComponent).join('/');
}

describe('publishProject', () => {
  it('creates a repository and commits all files atomically', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'my-app', framework: 'react' });
    const icon = project.files.get('src-tauri/icons/icon.png') as Uint8Array;
    const result = await publishProject(project, {
      token: 'secret-token',
      fetch: github.fetch,
      private: true,
      description: 'Published from the browser',
    });

    expect(result).toMatchObject({
      owner: 'octocat',
      repo: 'my-app',
      branch: 'main',
      created: true,
      files: project.files.size,
    });
    expect(result.commitUrl).toBe(`https://github.com/octocat/my-app/commit/${result.commitSha}`);

    const repoCreate = github.requests.find((req) => req.path === '/user/repos');
    expect(repoCreate?.method).toBe('POST');
    expect(repoCreate?.body).toMatchObject({
      name: 'my-app',
      private: true,
      auto_init: false,
      description: 'Published from the browser',
    });

    const treeRequest = github.requests.find((req) => req.path.endsWith('/git/trees'));
    expect(treeRequest?.body.base_tree).toBeUndefined();
    const commitRequest = github.requests.find(
      (req) => req.method === 'POST' && req.path.endsWith('/git/commits'),
    );
    expect(commitRequest?.body.parents).toEqual([]);
    expect(commitRequest?.body.message).toContain('Update project files');

    // All requests carry the bearer token and never leak it in the URL.
    for (const req of github.requests) {
      expect(req.authorization).toBe('Bearer secret-token');
      expect(req.url).not.toContain('secret-token');
    }

    const snapshot = github.snapshot('octocat', 'my-app', 'main');
    expect(snapshot.tree.size).toBe(project.files.size);
    const storedIcon = Buffer.from(snapshot.tree.get('src-tauri/icons/icon.png')!.content, 'base64');
    expect(new Uint8Array(storedIcon)).toEqual(icon);
    const storedMain = Buffer.from(snapshot.tree.get('src/main.tsx')!.content, 'base64').toString('utf8');
    expect(storedMain).toBe(project.files.get('src/main.tsx'));
    expect(snapshot.commit.parents).toEqual([]);
  });

  it('creates a missing repository for an explicit personal owner through /user/repos', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'personal-app' });
    const result = await publishProject(project, {
      token: 't',
      owner: 'octocat',
      fetch: github.fetch,
    });
    expect(result.owner).toBe('octocat');
    expect(result.created).toBe(true);
    expect(result.files).toBe(project.files.size);
    expect(
      github.requests.some((req) => req.method === 'POST' && req.path === '/user/repos'),
    ).toBe(true);
    expect(github.requests.some((req) => req.path.startsWith('/orgs/'))).toBe(false);
    const userIndex = github.requests.findIndex((req) => req.path === '/user');
    const createIndex = github.requests.findIndex(
      (req) => req.method === 'POST' && req.path === '/user/repos',
    );
    expect(userIndex).toBeGreaterThan(-1);
    expect(userIndex).toBeLessThan(createIndex);
  });

  it('creates a missing repository for an organization owner through /orgs', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'org-new' });
    const result = await publishProject(project, {
      token: 't',
      owner: 'other-org',
      fetch: github.fetch,
    });
    expect(result.owner).toBe('other-org');
    expect(result.created).toBe(true);
    expect(
      github.requests.some(
        (req) => req.method === 'POST' && req.path === '/orgs/other-org/repos',
      ),
    ).toBe(true);
    expect(github.requests.some((req) => req.path === '/user')).toBe(true);
    expect(github.snapshot('other-org', 'org-new', 'main').tree.size).toBe(project.files.size);
  });

  it('uses options.login to pick the user endpoint without fetching /user', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'login-app' });
    const result = await publishProject(project, {
      token: 't',
      owner: 'octocat',
      login: 'octocat',
      fetch: github.fetch,
    });
    expect(result.created).toBe(true);
    expect(github.requests.some((req) => req.path === '/user')).toBe(false);
    expect(
      github.requests.some((req) => req.method === 'POST' && req.path === '/user/repos'),
    ).toBe(true);
  });

  it('updates an existing branch with a fast-forward commit based on the current tree', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'my-app' });
    const first = await publishProject(project, { token: 't', fetch: github.fetch });
    const firstSnapshot = github.snapshot('octocat', 'my-app', 'main');

    project.files.set('src/main.ts', 'console.log("updated");\n');
    project.files.delete('README.md');
    const second = await publishProject(project, {
      token: 't',
      fetch: github.fetch,
      message: 'Second publish',
    });
    expect(second.created).toBe(false);
    expect(second.commitSha).not.toBe(first.commitSha);
    expect(second.owner).toBe('octocat');

    const secondSnapshot = github.snapshot('octocat', 'my-app', 'main');
    expect(secondSnapshot.commit.parents).toEqual([first.commitSha]);
    const treeRequests = github.requests.filter(
      (req) => req.method === 'POST' && req.path.endsWith('/git/trees'),
    );
    expect(treeRequests[1]!.body.base_tree).toBe(firstSnapshot.commit.tree);
    const patchRef = github.requests.find((req) => req.method === 'PATCH');
    expect(patchRef?.path).toBe('/repos/octocat/my-app/git/refs/heads/main');
    expect(patchRef?.body).toEqual({ sha: second.commitSha, force: false });
    expect(
      Buffer.from(secondSnapshot.tree.get('src/main.ts')!.content, 'base64').toString('utf8'),
    ).toBe('console.log("updated");\n');
    // base_tree files are kept when not overwritten (README.md remains from base_tree).
    expect(secondSnapshot.tree.has('README.md')).toBe(true);
  });

  it('creates a new branch from the default branch when needed', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'branchy' });
    const first = await publishProject(project, { token: 't', fetch: github.fetch });
    const second = await publishProject(project, {
      token: 't',
      fetch: github.fetch,
      branch: 'feature/ui',
    });
    expect(second.branch).toBe('feature/ui');
    expect(github.refs.has('octocat/branchy/feature/ui')).toBe(true);
    const newBranch = github.snapshot('octocat', 'branchy', 'feature/ui');
    expect(newBranch.commit.parents).toEqual([first.commitSha]);
    const createRef = github.requests.find(
      (req) =>
        req.method === 'POST' &&
        req.path.endsWith('/git/refs') &&
        req.body?.ref === 'refs/heads/feature/ui',
    );
    expect(createRef?.body).toEqual({
      ref: 'refs/heads/feature/ui',
      sha: second.commitSha,
    });
  });

  it('uses the organization endpoint for other owners and respects createRepo', async () => {
    const github = createMockGitHub();
    const project = createTauriProject({ name: 'org-app' });
    github.seedRepo('other-org', 'org-app');
    const result = await publishProject(project, {
      token: 't',
      owner: 'other-org',
      fetch: github.fetch,
    });
    expect(result.owner).toBe('other-org');
    expect(result.created).toBe(false);
    expect(github.requests.some((req) => req.path === '/user')).toBe(false);

    github.seedRepo('octocat', 'existing');
    await expect(
      publishProject(project, {
        token: 't',
        repo: 'missing-repo',
        createRepo: false,
        fetch: github.fetch,
      }),
    ).rejects.toMatchObject({ name: 'GitHubApiError', status: 404 });
  });

  it('throws a GitHubApiError with the API message and handles network failures', async () => {
    const project = createTauriProject({ name: 'failing', icon: false }).files;
    const failing = createMockGitHub({ failAuth: true });
    await expect(
      publishProject(project, { token: 'bad', fetch: failing.fetch }),
    ).rejects.toSatisfy((error: unknown) => {
      return (
        error instanceof GitHubApiError &&
        error.status === 401 &&
        /HTTP 401/.test(error.message) &&
        /Bad credentials/.test(error.message)
      );
    });

    const offline: FetchLike = async () => {
      throw new Error('Failed to fetch');
    };
    await expect(
      publishProject(project, { token: 't', fetch: offline }),
    ).rejects.toThrow(/Could not reach GitHub.*Failed to fetch/);
    await expect(
      publishProject(project, { token: 't', fetch: failing.fetch, repo: 'x', owner: 'octocat' }),
    ).rejects.toBeInstanceOf(GitHubApiError);
  });
});

describe('triggerWorkflow and getWorkflowRun', () => {
  it('dispatches the workflow and returns the run URL', async () => {
    const github = createMockGitHub();
    github.seedRepo('octocat', 'my-app');
    const result = await triggerWorkflow({
      token: 't',
      owner: 'octocat',
      repo: 'my-app',
      fetch: github.fetch,
      intervalMs: 0,
      timeoutMs: 100,
    });
    expect(result.workflow).toBe('build.yml');
    expect(result.ref).toBe('main');
    expect(result.run).not.toBeNull();
    expect(result.run?.id).toBe(101);
    expect(result.runUrl).toBe('https://github.com/octocat/my-app/actions/runs/101');
    const dispatch = github.requests.find((req) => req.path.endsWith('/dispatches'));
    expect(dispatch?.method).toBe('POST');
    expect(dispatch?.body).toEqual({ ref: 'main' });

    const run = await getWorkflowRun({
      token: 't',
      owner: 'octocat',
      repo: 'my-app',
      runId: 101,
      fetch: github.fetch,
    });
    expect(run).toMatchObject({
      id: 101,
      status: 'completed',
      conclusion: 'success',
      htmlUrl: 'https://github.com/octocat/my-app/actions/runs/101',
    });
  });

  it('supports inputs, custom ref, no waiting, and reports when no run appears', async () => {
    const github = createMockGitHub();
    github.seedRepo('octocat', 'my-app');
    const noWait = await triggerWorkflow({
      token: 't',
      owner: 'octocat',
      repo: 'my-app',
      fetch: github.fetch,
      waitForRun: false,
      ref: 'release',
      inputs: { mode: 'debug' },
    });
    expect(noWait.run).toBeNull();
    expect(noWait.runUrl).toBeUndefined();
    const dispatch = github.requests.find((req) => req.path.endsWith('/dispatches'));
    expect(dispatch?.body).toEqual({ ref: 'release', inputs: { mode: 'debug' } });
    expect(github.requests.some((req) => req.path.endsWith('/runs'))).toBe(false);

    // When GitHub accepts the dispatch but no run appears, the result has no run.
    const silent = createMockGitHub({ suppressRunCreation: true });
    silent.seedRepo('octocat', 'my-app');
    const missing = await triggerWorkflow({
      token: 't',
      owner: 'octocat',
      repo: 'my-app',
      fetch: silent.fetch,
      intervalMs: 0,
      timeoutMs: 0,
    });
    expect(missing.run).toBeNull();
    expect(missing.runUrl).toBeUndefined();
    expect(silent.requests.some((req) => req.path.endsWith('/runs'))).toBe(true);
  });

  it('surfaces workflow dispatch errors', async () => {
    const github = createMockGitHub();
    github.seedRepo('octocat', 'my-app');
    await expect(
      triggerWorkflow({
        token: 't',
        owner: 'octocat',
        repo: 'my-app',
        workflow: 'missing.yml',
        fetch: github.fetch,
        waitForRun: false,
      }),
    ).rejects.toMatchObject({ name: 'GitHubApiError', status: 404 });
  });
});

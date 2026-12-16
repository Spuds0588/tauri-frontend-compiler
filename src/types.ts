/** Frontend frameworks supported by the built-in project templates. */
export type Framework = 'vanilla' | 'react' | 'preact';

/** A text or binary file stored in memory. */
export type FileContent = string | Uint8Array;

/** A set of project files keyed by POSIX-style path. */
export type FileInput = Record<string, FileContent> | Map<string, FileContent>;

/** A generated or loaded Tauri project. */
export interface TauriProject {
  /** Package and repository name, for example `my-app`. */
  name: string;
  /** Display name used for the window title and installer. */
  productName: string;
  /** Reverse-DNS application identifier, for example `com.example.myapp`. */
  identifier: string;
  /** Application version. */
  version: string;
  framework?: Framework;
  files: Map<string, FileContent>;
}

/** Options for the main application window. */
export interface WindowOptions {
  title: string;
  width: number;
  height: number;
  resizable: boolean;
  minWidth?: number;
  minHeight?: number;
}

/** Options for `createTauriProject`. */
export interface CreateTauriProjectOptions {
  /** Package name. Lowercase letters, digits and hyphens are recommended. */
  name: string;
  /** Display name. Defaults to a title-cased version of `name`. */
  productName?: string;
  /** Reverse-DNS identifier. Defaults to `com.example.<name>`. */
  identifier?: string;
  /** Defaults to `0.1.0`. */
  version?: string;
  description?: string;
  author?: string;
  /** Defaults to `vanilla`. */
  framework?: Framework;
  window?: Partial<WindowOptions>;
  /** Include an Android build job in the GitHub Actions workflow. Defaults to true. */
  android?: boolean;
  /** Include `.github/workflows/build.yml`. Defaults to true. */
  includeWorkflow?: boolean;
  /** Generated icon colors, or `false` to skip icon generation. */
  icon?: IconOptions | false;
  /** Extra files or overrides applied after the template files. */
  files?: FileInput;
}

export interface IconOptions {
  /** Starting color of the background gradient. Defaults to `#2563eb`. */
  color?: string;
  /** Ending color of the background gradient. Defaults to `#7c3aed`. */
  accent?: string;
}

/** The parts of `tauri.conf.json` used by this library. */
export interface TauriConfig {
  productName?: string;
  version?: string;
  identifier?: string;
  build?: {
    beforeDevCommand?: string;
    devUrl?: string;
    beforeBuildCommand?: string;
    frontendDist?: string;
  };
  app?: {
    windows?: Partial<WindowOptions>[];
    security?: { csp?: string | null };
  };
  bundle?: {
    active?: boolean;
    targets?: string | string[];
    icon?: string[];
  };
  [key: string]: unknown;
}

export interface WorkflowOptions {
  android?: boolean;
  productName?: string;
  nodeVersion?: string;
}

/** Result of publishing project files to GitHub. */
export interface PublishResult {
  owner: string;
  repo: string;
  branch: string;
  commitSha: string;
  commitUrl: string;
  created: boolean;
  files: number;
}

export interface WorkflowRun {
  id: number;
  status: string;
  conclusion: string | null;
  htmlUrl: string;
  createdAt: string;
}

export interface TriggerResult {
  workflow: string;
  ref: string;
  run: WorkflowRun | null;
  runUrl?: string;
}

export type PreviewCommandHandler = (args: Record<string, unknown>) => unknown | Promise<unknown>;

export type PreviewCommands = Record<string, PreviewCommandHandler>;

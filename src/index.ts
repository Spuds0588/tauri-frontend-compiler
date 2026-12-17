export type {
  CreateTauriProjectOptions,
  FileContent,
  FileInput,
  Framework,
  IconOptions,
  PreviewCommandHandler,
  PreviewCommands,
  PublishResult,
  TauriConfig,
  TauriProject,
  TriggerResult,
  WindowOptions,
  WorkflowOptions,
  WorkflowRun,
} from './types.js';

export {
  base64ToBytes,
  bytesToBase64,
  bytesToDataUrl,
  decodeText,
  encodeText,
  isTauriProject,
  mimeTypeForPath,
  normalizeProjectPath,
  resolveRelativePath,
  toBytes,
  toFileMap,
  toText,
} from './files.js';

export {
  createTauriProject,
  detectJsxImportSource,
  readTauriConfig,
  slugifyName,
  titleCaseName,
} from './project.js';

export {
  encodeIcns,
  encodeIco,
  encodePng,
  generateIcons,
  renderIconPixels,
} from './icons.js';

export { FRAMEWORKS } from './templates.js';
export { createWorkflowYaml } from './workflow.js';
export { downloadProjectZip, exportProjectZip, type ZipOptions } from './zip.js';

export {
  compilePreview,
  DEFAULT_CDN,
  findPreviewEntry,
  LOCAL_MODULE_PREFIX,
  PreviewCompileError,
  rewriteCssUrls,
  SHIM_MODULE_PREFIX,
  type BareResolver,
  type CompilePreviewOptions,
  type PreviewBuild,
  type PreviewModule,
} from './preview/compiler.js';

export { COMMIT, VERSION } from './version.js';

export {
  createPreviewUrl,
  mountPreview,
  type MountPreviewOptions,
  type PreviewHandle,
  type PreviewUrlHandle,
} from './preview/index.js';

export {
  createInlineShimScript,
  SHIM_MODULES,
  type InlineShimOptions,
} from './preview/shim.js';

export {
  getAuthenticatedUser,
  getWorkflowRun,
  GitHubApiError,
  publishProject,
  triggerWorkflow,
  type FetchLike,
  type GitHubOptions,
  type PublishProjectOptions,
  type TriggerOptions,
} from './github.js';

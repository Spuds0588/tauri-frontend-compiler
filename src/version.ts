declare const __TAURI_FRONTEND_COMPILER_VERSION__: string | undefined;
declare const __TAURI_FRONTEND_COMPILER_COMMIT__: string | undefined;

/** Version of this library build. */
export const VERSION: string =
  typeof __TAURI_FRONTEND_COMPILER_VERSION__ === 'string'
    ? __TAURI_FRONTEND_COMPILER_VERSION__
    : '0.1.0';

/** Git commit of this library build, or `unknown` when it is not set. */
export const COMMIT: string =
  typeof __TAURI_FRONTEND_COMPILER_COMMIT__ === 'string'
    ? __TAURI_FRONTEND_COMPILER_COMMIT__
    : 'unknown';

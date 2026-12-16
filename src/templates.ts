import type { Framework } from './types.js';

export const SHARED_CSS = `:root {
  color-scheme: light dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color: #0f172a;
  background-color: #f8fafc;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
}

#app,
#root {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.shell {
  width: min(100%, 440px);
}

.eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6366f1;
}

h1 {
  margin: 0 0 8px;
  font-size: 32px;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.lede {
  margin: 0 0 20px;
  color: #475569;
}

.card {
  display: grid;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}

label {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

.row {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  font: inherit;
  color: inherit;
  background: #f8fafc;
}

input:focus {
  outline: 2px solid #6366f1;
  outline-offset: 1px;
}

button {
  padding: 10px 16px;
  border: 0;
  border-radius: 10px;
  font: inherit;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  cursor: pointer;
}

button:hover {
  filter: brightness(1.08);
}

.output {
  min-height: 24px;
  font-size: 14px;
  color: #334155;
  overflow-wrap: anywhere;
}

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9em;
  background: #eef2ff;
  border-radius: 6px;
  padding: 1px 5px;
}

@media (prefers-color-scheme: dark) {
  :root {
    color: #e2e8f0;
    background-color: #0f172a;
  }

  .lede {
    color: #94a3b8;
  }

  .card {
    background: #1e293b;
    border-color: #334155;
    box-shadow: none;
  }

  label {
    color: #cbd5e1;
  }

  input {
    background: #0f172a;
    border-color: #475569;
    color: #e2e8f0;
  }

  .output {
    color: #cbd5e1;
  }

  code {
    background: #312e81;
  }
}
`;

function htmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function htmlEntry(framework: Framework, title: string): string {
  const rootId = framework === 'vanilla' ? 'app' : 'root';
  const entry = framework === 'vanilla' ? '/src/main.ts' : '/src/main.tsx';
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <div id="${rootId}"></div>
    <script type="module" src="${entry}"></script>
  </body>
</html>
`;
}

const TS_CONFIG_BASE = {
  compilerOptions: {
    target: 'ES2020',
    useDefineForClassFields: true,
    module: 'ESNext',
    lib: ['ES2020', 'DOM', 'DOM.Iterable'],
    skipLibCheck: true,
    moduleResolution: 'bundler',
    allowImportingTsExtensions: true,
    resolveJsonModule: true,
    isolatedModules: true,
    noEmit: true,
    strict: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noFallthroughCasesInSwitch: true,
  },
  include: ['src'],
};

function tsConfig(framework: Framework): string {
  const config = JSON.parse(JSON.stringify(TS_CONFIG_BASE)) as {
    compilerOptions: Record<string, unknown>;
    include: string[];
  };
  if (framework === 'react') {
    config.compilerOptions.jsx = 'react-jsx';
  } else if (framework === 'preact') {
    config.compilerOptions.jsx = 'react-jsx';
    config.compilerOptions.jsxImportSource = 'preact';
  }
  return JSON.stringify(config, null, 2) + '\n';
}

function viteConfig(framework: Framework): string {
  const tauriServer = `  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    watch: {
      ignored: ["**/src-tauri/**"],
    },
  },`;
  if (framework === 'react') {
    return `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
${tauriServer}
});
`;
  }
  if (framework === 'preact') {
    return `import { defineConfig } from "vite";

export default defineConfig({
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "preact",
  },
${tauriServer}
});
`;
  }
  return `import { defineConfig } from "vite";

export default defineConfig({
${tauriServer}
});
`;
}

export function frontendPackageJson(options: {
  name: string;
  version: string;
  framework: Framework;
}): string {
  const { name, version, framework } = options;
  const dependencies: Record<string, string> = {
    '@tauri-apps/api': '^2',
  };
  const devDependencies: Record<string, string> = {
    '@tauri-apps/cli': '^2',
    typescript: '~5.9.3',
    vite: '^7.3.8',
  };
  if (framework === 'react') {
    dependencies.react = '^18.3.1';
    dependencies['react-dom'] = '^18.3.1';
    devDependencies['@types/react'] = '^18.3.12';
    devDependencies['@types/react-dom'] = '^18.3.1';
    devDependencies['@vitejs/plugin-react'] = '^5.2.0';
  } else if (framework === 'preact') {
    dependencies.preact = '^10.29.8';
  }
  const pkg = {
    name,
    private: true,
    version,
    type: 'module',
    scripts: {
      dev: 'vite',
      build: 'tsc && vite build',
      preview: 'vite preview',
      tauri: 'tauri',
      'android:init': 'tauri android init --ci',
      'android:build': 'tauri android build --debug --apk --target aarch64',
    },
    dependencies,
    devDependencies,
  };
  return JSON.stringify(pkg, null, 2) + '\n';
}

const VANILLA_MAIN = `import { invoke } from "@tauri-apps/api/core";
import "./styles.css";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("Missing #app element");

app.innerHTML = \`
  <main class="shell">
    <p class="eyebrow">Tauri + Vite</p>
    <h1>__APP_TITLE__</h1>
    <p class="lede">Call the Rust <code>greet</code> command from this frontend.</p>
    <form id="greet-form" class="card">
      <label for="name">Your name</label>
      <div class="row">
        <input id="name" name="name" value="World" autocomplete="off" />
        <button type="submit">Greet</button>
      </div>
      <output id="output" class="output" aria-live="polite"></output>
    </form>
  </main>
\`;

const form = document.querySelector<HTMLFormElement>("#greet-form");
const output = document.querySelector<HTMLOutputElement>("#output");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!output) return;
  const name = String(new FormData(form).get("name") ?? "");
  output.textContent = "Calling greet...";
  try {
    output.textContent = await invoke<string>("greet", { name });
  } catch (error) {
    output.textContent = error instanceof Error ? error.message : String(error);
  }
});
`;

const REACT_MAIN = `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`;

const REACT_APP = `import { useState, type FormEvent } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function App() {
  const [name, setName] = useState("World");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Calling greet...");
    try {
      setMessage(await invoke<string>("greet", { name }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">Tauri + React</p>
      <h1>__APP_TITLE__</h1>
      <p className="lede">
        Call the Rust <code>greet</code> command from this frontend.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <div className="row">
          <input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.currentTarget.value)}
            autoComplete="off"
          />
          <button type="submit">Greet</button>
        </div>
        <output className="output" aria-live="polite">
          {message}
        </output>
      </form>
    </main>
  );
}
`;

const PREACT_MAIN = `import { render } from "preact";
import App from "./App";
import "./App.css";

render(<App />, document.getElementById("root") as HTMLElement);
`;

const PREACT_APP = `import { useState } from "preact/hooks";
import { invoke } from "@tauri-apps/api/core";

export default function App() {
  const [name, setName] = useState("World");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: Event) {
    event.preventDefault();
    setMessage("Calling greet...");
    try {
      setMessage(await invoke<string>("greet", { name }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">Tauri + Preact</p>
      <h1>__APP_TITLE__</h1>
      <p className="lede">
        Call the Rust <code>greet</code> command from this frontend.
      </p>
      <form className="card" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <div className="row">
          <input
            id="name"
            name="name"
            value={name}
            onInput={(event) => setName(event.currentTarget.value)}
            autoComplete="off"
          />
          <button type="submit">Greet</button>
        </div>
        <output className="output" aria-live="polite">
          {message}
        </output>
      </form>
    </main>
  );
}
`;

/** Return the frontend files for a framework template, keyed by project path. */
export function frontendTemplate(
  framework: Framework,
  options: { title: string; name: string; version: string },
): Record<string, string> {
  const title = htmlEscape(options.title);
  const files: Record<string, string> = {
    'package.json': frontendPackageJson({
      name: options.name,
      version: options.version,
      framework,
    }),
    'index.html': htmlEntry(framework, title),
    'tsconfig.json': tsConfig(framework),
    'vite.config.ts': viteConfig(framework),
    'src/vite-env.d.ts': '/// <reference types="vite/client" />\n',
  };
  if (framework === 'vanilla') {
    files['src/main.ts'] = VANILLA_MAIN.replace('__APP_TITLE__', title);
    files['src/styles.css'] = SHARED_CSS;
  } else if (framework === 'react') {
    files['src/main.tsx'] = REACT_MAIN;
    files['src/App.tsx'] = REACT_APP.replace('__APP_TITLE__', title);
    files['src/App.css'] = SHARED_CSS;
  } else {
    files['src/main.tsx'] = PREACT_MAIN;
    files['src/App.tsx'] = PREACT_APP.replace('__APP_TITLE__', title);
    files['src/App.css'] = SHARED_CSS;
  }
  return files;
}

/** Supported framework identifiers, in documentation order. */
export const FRAMEWORKS: Framework[] = ['vanilla', 'react', 'preact'];

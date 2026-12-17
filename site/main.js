import { createTauriProject, downloadProjectZip, mountPreview } from '../dist/index.js';

const labels = {
  vanilla: 'Vanilla',
  react: 'React',
  preact: 'Preact',
};

const tabs = Array.from(document.querySelectorAll('[data-framework]'));
const mount = document.getElementById('demo-mount');
const status = document.getElementById('demo-status');
const reloadButton = document.getElementById('demo-reload');
const downloadButton = document.getElementById('demo-download');
const errorBox = document.getElementById('demo-error');

let activeFramework = 'vanilla';
let activeProject = null;
let activeHandle = null;
let renderToken = 0;

function setStatus(text) {
  status.textContent = text;
}

function showError(error) {
  errorBox.hidden = false;
  errorBox.textContent = String(error && error.message ? error.message : error);
}

function clearError() {
  errorBox.hidden = true;
  errorBox.textContent = '';
}

function projectFor(framework) {
  return createTauriProject({
    name: `preview-demo-${framework}`,
    productName: `Preview Demo (${labels[framework]})`,
    identifier: `com.example.previewdemo${framework}`,
    framework,
    android: true,
    includeWorkflow: true,
  });
}

async function renderDemo(framework) {
  const token = ++renderToken;
  activeFramework = framework;
  clearError();
  for (const tab of tabs) {
    const selected = tab.dataset.framework === framework;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  setStatus(`Preparing ${labels[framework]} project...`);
  if (activeHandle) {
    activeHandle.destroy();
    activeHandle = null;
  }
  mount.replaceChildren();
  try {
    activeProject = projectFor(framework);
    const handle = await mountPreview(mount, activeProject, {
      commands: {
        greet: ({ name }) => `Hello, ${String(name)}! (host command)`,
      },
    });
    if (token !== renderToken) {
      handle.destroy();
      return;
    }
    activeHandle = handle;
    if (handle.build.errors.length > 0) {
      showError(handle.build.errors.join('\n'));
    } else if (handle.build.warnings.length > 0) {
      showError(handle.build.warnings.join('\n'));
    }
    setStatus(
      `Live ${labels[framework]} preview. Type a name and press Greet. The Rust command is a host mock.`
    );
  } catch (error) {
    if (token === renderToken) {
      setStatus('The preview could not start.');
      showError(error);
    }
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    if (tab.dataset.framework !== activeFramework || !activeHandle) {
      renderDemo(tab.dataset.framework);
    }
  });
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const index = tabs.indexOf(tab);
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });
}

reloadButton.addEventListener('click', () => {
  renderDemo(activeFramework);
});

downloadButton.addEventListener('click', () => {
  const framework = activeFramework;
  const project = activeProject || projectFor(framework);
  downloadProjectZip(project, `tauri-${framework}-demo.zip`);
});

renderDemo('vanilla');

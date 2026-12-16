import { access, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// Reuse Vite's TSX loader at build time. No HTTP listener or production server.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/app/App.tsx");
  const page = await readFile("dist/index.html", "utf8");
  const container = '<div id="root"></div>';
  if (!page.includes(container)) throw new Error("Missing portfolio root");
  const markup = renderToString(createElement(App));
  const html = page.replace(container, () => `<div id="root">${markup}</div>`);

  // Closed dialogs aren't in the initial HTML, but their links must also work.
  const { projects } = await vite.ssrLoadModule("/src/data/projects.ts");
  const { ProjectDetails } = await vite.ssrLoadModule("/src/components/ProjectCard.tsx");
  const dialogs = projects.map((_, index) =>
    renderToString(createElement(ProjectDetails, { index, onSelect: () => {}, onClose: () => {} })),
  );
  const files = new Set();
  for (const fragment of [html, ...dialogs]) {
    for (const [, path] of fragment.matchAll(/\b(?:href|src)="(\/(?!\/)[^"?#]+)/g)) {
      files.add(path);
    }
  }
  await Promise.all([...files].map((path) => access(`dist${path}`)));
  await writeFile("dist/index.html", html);
} finally {
  await vite.close();
}

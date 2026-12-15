import { readFile, writeFile } from "node:fs/promises";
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
  await writeFile("dist/index.html", page.replace(container, () => `<div id="root">${markup}</div>`));
} finally {
  await vite.close();
}

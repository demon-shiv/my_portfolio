// scripts/prerender.mjs
// Runs after "vite build": renders the React app to HTML and writes it into
// dist/index.html, so crawlers get real text, headings and links on the first request.
// The browser still renders the app as before. If anything here fails, the build
// keeps the normal client-rendered index.html and does not fail.
import { build } from "vite";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const rootPattern = /<div id="root">(?:\s*<!--app-html-->\s*)?<\/div>/;

async function prerender() {
    await build({
        root,
        logLevel: "warn",
        build: {
            ssr: "src/entry-server.jsx",
            outDir: ssrDir,
            emptyOutDir: true,
            copyPublicDir: false,
        },
    });

    const files = await fs.readdir(ssrDir);
    const entryFile = files.find(file => file.startsWith("entry-server") && /\.(m?js)$/.test(file));
    if (!entryFile) throw new Error("Server entry was not found in dist-ssr.");

    const { render } = await import(pathToFileURL(path.join(ssrDir, entryFile)).href);
    const appHtml = render();
    if (!appHtml || appHtml.length < 500) throw new Error("Rendered HTML looks empty.");

    const template = await fs.readFile(indexPath, "utf8");
    if (!rootPattern.test(template)) throw new Error("Root element was not found in dist/index.html.");

    await fs.writeFile(indexPath, template.replace(rootPattern, () => `<div id="root">${appHtml}</div>`));
    console.log(`[prerender] Wrote ${appHtml.length} characters of HTML into dist/index.html`);
}

try {
    await prerender();
} catch (error) {
    console.warn("[prerender] Skipped. The site still works as a client-rendered app.");
    console.warn(error);
} finally {
    await fs.rm(ssrDir, { recursive: true, force: true }).catch(() => {});
}

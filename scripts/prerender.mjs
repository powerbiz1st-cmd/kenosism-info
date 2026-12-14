// Renders each page to static HTML after `vite build`, so the content (privacy policy text,
// links) is in the HTML itself for crawlers and reviewers that do not run JavaScript.
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";

const PAGES = { "index.html": "/src/pages/HomePage.tsx", "privacy.html": "/src/pages/PrivacyPage.tsx", "terms.html": "/src/pages/TermsPage.tsx" };
const SLOT = '<div id="root"></div>';

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  for (const [file, mod] of Object.entries(PAGES)) {
    const Page = (await vite.ssrLoadModule(mod)).default;
    const html = renderToString(createElement(StrictMode, null, createElement(Page)));
    const path = `dist/${file}`;
    const doc = await readFile(path, "utf8");
    if (!doc.includes(SLOT)) throw new Error(`${path}: no ${SLOT}`);
    await writeFile(path, doc.replace(SLOT, `<div id="root">${html}</div>`));
    console.log(`prerendered ${file} (${(html.length / 1024).toFixed(1)} KB)`);
  }
} finally {
  await vite.close();
}

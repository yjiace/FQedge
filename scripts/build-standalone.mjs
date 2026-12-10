#!/usr/bin/env node
// Zero-dependency bundler that compiles src/*.js into a single self-contained
// Tencent Cloud EdgeOne Console Edge Function script (dist/edgeone-edge-function.js).

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncClients } from "./sync-clients.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const MODULE_ORDER = [
  "src/crypto.js",
  "src/sign.js",
  "src/cenc.js",
  "src/hongguo.js",
  "src/font.js",
  "src/text.js",
  "src/device.js",
  "src/client.js",
  "src/clients.js",
  "src/router.js",
];

function stripModuleSyntax(code) {
  return code
    // Remove multi-line or single-line relative imports
    .replace(/^\s*import\s+[\s\S]*?from\s+["']\.\/[^"']+["'];?\s*$/gm, "")
    // Turn `export const/let/var/function/async function/class` into plain declarations
    .replace(/^\s*export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, "");
}

async function build() {
  await syncClients();
  const parts = [];
  for (const relPath of MODULE_ORDER) {
    const absPath = path.join(rootDir, relPath);
    const raw = await readFile(absPath, "utf8");
    parts.push(`// ==================== ${relPath} ====================\n${stripModuleSyntax(raw).trim()}`);
  }

  const homepageHtml = await readFile(path.join(rootDir, "public", "index.html"), "utf8");

  const bundle = `// FQWeb EdgeOne Console Edge Function (Standalone Single-File Bundle)
// Auto-generated from src/*.js and public/index.html by scripts/build-standalone.mjs
// Deploy directly in Tencent Cloud EdgeOne -> Edge Functions (边缘函数)
// Optional bindings/globals:
//   - FQ_KV: EdgeOne KV Namespace (recommended for device & key caching)
//   - FQ_API_KEY: Optional API key for request authentication
//   - FQ_DEVICE_ID / FQ_INSTALL_ID / FQ_DEVICE_TYPE: Optional manual device config

(() => {
  "use strict";

  const __FQ_HOMEPAGE_HTML__ = ${JSON.stringify(homepageHtml)};

${parts.join("\n\n")}

  addEventListener("fetch", (event) => {
    event.respondWith(handleRequest(event.request, globalThis, { homepageHtml: __FQ_HOMEPAGE_HTML__ }));
  });
})();
`;

  const distDir = path.join(rootDir, "dist");
  await mkdir(distDir, { recursive: true });
  const outPath = path.join(distDir, "edgeone-edge-function.js");
  await writeFile(outPath, bundle, "utf8");
  console.log(`Built standalone EdgeOne Edge Function: ${outPath} (${Buffer.byteLength(bundle)} bytes)`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});

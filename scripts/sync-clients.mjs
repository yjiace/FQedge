#!/usr/bin/env node
// Generates src/clients.js from clients/legado-source.json, clients/legado-direct-source.json, clients/legado-e-source.json,
// and clients/fqweb-edge-helper.user.js so EdgeOne Pages Functions, EdgeOne standalone bundle,
// and local dev server all serve up-to-date client payloads without needing filesystem access at runtime.

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

export async function syncClients() {
  const legadoRaw = await readFile(path.join(rootDir, "clients", "legado-source.json"), "utf8");
  const legadoJson = JSON.parse(legadoRaw);
  const legadoDirectRaw = await readFile(path.join(rootDir, "clients", "legado-direct-source.json"), "utf8");
  const legadoDirectJson = JSON.parse(legadoDirectRaw);
  const legadoERaw = await readFile(path.join(rootDir, "clients", "legado-e-source.json"), "utf8");
  const legadoEJson = JSON.parse(legadoERaw);
  const userscriptRaw = await readFile(path.join(rootDir, "clients", "fqweb-edge-helper.user.js"), "utf8");

  const code = `// Auto-generated from clients/legado-source.json, clients/legado-direct-source.json, clients/legado-e-source.json and clients/fqweb-edge-helper.user.js
// Run \`node scripts/sync-clients.mjs\` (or \`npm run build\`) after editing files in clients/.

const DEFAULT_ORIGIN = "https://fq.smallyoung.cn";
const LEGADO_TEMPLATE_JSON = ${JSON.stringify(JSON.stringify(legadoJson))};
const LEGADO_DIRECT_TEMPLATE_JSON = ${JSON.stringify(JSON.stringify(legadoDirectJson))};
const LEGADO_E_TEMPLATE_JSON = ${JSON.stringify(JSON.stringify(legadoEJson))};
const USERSCRIPT_TEMPLATE = ${JSON.stringify(userscriptRaw)};

function normalizeOrigin(origin) {
  const clean = String(origin || DEFAULT_ORIGIN).trim().replace(/\\/+$/, "");
  return clean || DEFAULT_ORIGIN;
}

function replaceOriginDeep(value, targetOrigin) {
  if (typeof value === "string") {
    return value.split(DEFAULT_ORIGIN).join(targetOrigin);
  }
  if (Array.isArray(value)) {
    return value.map((item) => replaceOriginDeep(item, targetOrigin));
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceOriginDeep(v, targetOrigin);
    }
    return out;
  }
  return value;
}

function buildSourceFromTemplate(templateJson, origin = DEFAULT_ORIGIN, apiKey = "") {
  const cleanOrigin = normalizeOrigin(origin);
  const sources = replaceOriginDeep(JSON.parse(templateJson), cleanOrigin);
  const key = String(apiKey || "").trim();
  if (key && Array.isArray(sources)) {
    for (const src of sources) {
      if (src && typeof src.header === "string") {
        try {
          const parsedHeader = JSON.parse(src.header);
          parsedHeader["X-API-Key"] = key;
          src.header = JSON.stringify(parsedHeader, null, 2);
        } catch {
          // Keep original header if custom
        }
      }
      if (src && typeof src.loginUrl === "string") {
        src.loginUrl = src.loginUrl.replace(
          "var opt = JSON.stringify({ method: 'POST' });",
          \`var opt = JSON.stringify({ method: 'POST', headers: { 'X-API-Key': \${JSON.stringify(key)} } });\`
        );
      }
    }
  }
  return sources;
}

export function buildLegadoSource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_TEMPLATE_JSON, origin, apiKey);
}

export function buildLegadoDirectSource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_DIRECT_TEMPLATE_JSON, origin, apiKey);
}

export function buildLegadoESource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_E_TEMPLATE_JSON, origin, apiKey);
}

export function buildUserscript(origin = DEFAULT_ORIGIN, apiKey = "") {
  const cleanOrigin = normalizeOrigin(origin);
  let hostname = "fq.smallyoung.cn";
  try {
    hostname = new URL(cleanOrigin).hostname || hostname;
  } catch {
    // fallback
  }

  let script = USERSCRIPT_TEMPLATE.split(DEFAULT_ORIGIN).join(cleanOrigin);
  script = script.replace(
    /^(\\/\\/\\s*@connect\\s+)fq\\.smallyoung\\.cn$/m,
    \`$1\${hostname}\`
  );

  const key = String(apiKey || "").trim();
  if (key) {
    script = script.replace(
      /^(\\s*apiKey:\\s*)""(,?)$/m,
      \`$1\${JSON.stringify(key)}$2\`
    );
  }
  return script;
}
`;

  const outPath = path.join(rootDir, "src", "clients.js");
  await writeFile(outPath, code, "utf8");
  return outPath;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  syncClients()
    .then((outPath) => console.log(`Synced client templates -> ${outPath}`))
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

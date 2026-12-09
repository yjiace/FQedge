#!/usr/bin/env node
// Local Node.js dev server mirroring EdgeOne Pages (static public/ + edge-functions API).

import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleRequest } from "../src/router.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const PORT = Number(process.env.PORT || 8788);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

const API_PREFIXES = ["/api", "/search", "/info", "/catalog", "/content", "/health", "/reading"];

function isApiPath(pathname) {
  return API_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

const server = http.createServer(async (req, res) => {
  try {
    const host = req.headers.host || `localhost:${PORT}`;
    const url = new URL(req.url || "/", `http://${host}`);

    if (!isApiPath(url.pathname)) {
      const rel = url.pathname === "/" ? "index.html" : url.pathname.replace(/^\/+/, "");
      const filePath = path.resolve(publicDir, rel);
      if (filePath.startsWith(publicDir)) {
        try {
          const content = await readFile(filePath);
          const ext = path.extname(filePath).toLowerCase();
          res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
          res.end(content);
          return;
        } catch {
          // Fall through to router 404
        }
      }
    }

    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const body = chunks.length > 0 && req.method !== "GET" && req.method !== "HEAD"
      ? Buffer.concat(chunks)
      : undefined;

    const webRequest = new Request(url.toString(), {
      method: req.method,
      headers: req.headers,
      body,
    });

    const webResponse = await handleRequest(webRequest, process.env);
    const respHeaders = {};
    webResponse.headers.forEach((v, k) => {
      respHeaders[k] = v;
    });
    res.writeHead(webResponse.status, respHeaders);
    const respBuf = Buffer.from(await webResponse.arrayBuffer());
    res.end(respBuf);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ code: 500, message: String(err?.message || err), data: null }));
  }
});

server.listen(PORT, () => {
  console.log(`FQWeb EdgeOne local server listening on http://localhost:${PORT}`);
});

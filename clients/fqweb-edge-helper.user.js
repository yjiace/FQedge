// ==UserScript==
// @name         番茄小说助手 (EdgeOne 版)
// @namespace    https://fq.smallyoung.cn
// @version      1.0.2
// @author       FQWeb EdgeOne
// @description  基于 FQWeb EdgeOne 服务（fq.smallyoung.cn）的轻量番茄小说助手：去广告与推广、自动解锁小说与漫画章节、网页字体解密、详情页一键下载 TXT/EPUB、阅读页听书与段落同步高亮。
// @license      GPLv3
// @match        *://*.fanqienovel.com/*
// @connect      fq.smallyoung.cn
// @connect      *
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-start
// @downloadURL  https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js
// @updateURL    https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js
// ==/UserScript==

(function () {
  "use strict";

  const SCRIPT_VERSION = "1.0.2";
  const STORAGE_KEY = "fqe_settings_v1";
  const DEFAULT_SETTINGS = {
    apiBase: "https://fq.smallyoung.cn",
    apiKey: "",
    unlockReader: true,
    decryptFont: true,
    allowCopy: true,
    loadBookCss: true,
    enableDownload: true,
    enableAudiobook: true,
    downloadFormat: "txt", // "txt" | "epub"
    batchSize: 30,
    batchDelayMs: 750,
  };

  const FONT_CODE_START = 0xe3e8;
  const FONT_CODE_END = 0xe55b;
  const SUPPORTED_FONT_CLASSES = ["DNMrHsV173Pd4pgy", "fKts9tCXDjS49UhH"];
  const FONT_SELECTOR = SUPPORTED_FONT_CLASSES.map((id) => `.font-${id}`).join(", ");
  const READER_CONTAINER_ID = "fqa-reader-content";
  const BOOK_CSS_STYLE_ID = "fqa-book-style";
  const CATALOG_SELECTOR = ".reader-catalog";
  const CATALOG_READY_CLASS = "reader-catalog-show";
  const PAGE_ANCHOR_SELECTOR = ".add-bookshelf-btn:not(.fqe-dl-entry), .info-btn:not(.fqe-dl-entry)";

  // ========================== Settings & Storage ==========================

  function loadSettings() {
    try {
      const raw = typeof GM_getValue === "function" ? GM_getValue(STORAGE_KEY, null) : null;
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      return {
        ...DEFAULT_SETTINGS,
        ...(parsed && typeof parsed === "object" ? parsed : {}),
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  let settings = loadSettings();

  function saveSettings(patch) {
    settings = {
      ...settings,
      ...patch,
      apiBase: normalizeBaseUrl(patch.apiBase ?? settings.apiBase),
      batchSize: clampInt(patch.batchSize ?? settings.batchSize, 1, 30, 30),
      batchDelayMs: clampInt(patch.batchDelayMs ?? settings.batchDelayMs, 200, 10000, 750),
    };
    if (typeof GM_setValue === "function") {
      GM_setValue(STORAGE_KEY, JSON.stringify(settings));
    }
    applyUserStyle();
  }

  function normalizeBaseUrl(url) {
    const trimmed = String(url || DEFAULT_SETTINGS.apiBase).trim().replace(/\/+$/, "");
    return trimmed || DEFAULT_SETTINGS.apiBase;
  }

  function clampInt(val, min, max, fallback) {
    const n = parseInt(val, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeFilename(name) {
    return String(name || "book").replace(/[\\/:*?"<>|\r\n]+/g, "_").trim() || "book";
  }

  function waitForElement(selector, timeout = 12000) {
    const existing = document.querySelector(selector);
    if (existing) return Promise.resolve(existing);
    return new Promise((resolve) => {
      let timer = null;
      const observer = new MutationObserver(() => {
        const el = document.querySelector(selector);
        if (el) {
          if (timer) clearTimeout(timer);
          observer.disconnect();
          resolve(el);
        }
      });
      const start = () => {
        observer.observe(document.documentElement, { childList: true, subtree: true });
        timer = setTimeout(() => {
          observer.disconnect();
          resolve(document.querySelector(selector));
        }, timeout);
      };
      if (document.documentElement) start();
      else document.addEventListener("DOMContentLoaded", start, { once: true });
    });
  }

  // ========================== Toast Notification ==========================

  let toastTimer = null;
  function showToast(message, duration = 2600) {
    if (!document.body) return;
    let el = document.getElementById("fqe-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "fqe-toast";
      el.className = "fqe-toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("fqe-toast-show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("fqe-toast-show");
    }, duration);
  }

  // ========================== EdgeOne API Client ==========================

  function buildApiUrl(path, params = {}) {
    const base = normalizeBaseUrl(settings.apiBase);
    const url = new URL(path.startsWith("/") ? path : `/${path}`, `${base}/`);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== "") {
        url.searchParams.set(k, String(v));
      }
    }
    return url.toString();
  }

  function withImageAuth(urlStr) {
    if (!urlStr || !settings.apiKey) return urlStr;
    try {
      const u = new URL(urlStr, `${normalizeBaseUrl(settings.apiBase)}/`);
      if (u.origin === new URL(normalizeBaseUrl(settings.apiBase)).origin && !u.searchParams.has("api_key")) {
        u.searchParams.set("api_key", settings.apiKey);
      }
      return u.toString();
    } catch {
      return urlStr;
    }
  }

  function requestEdge(path, { method = "GET", params = {}, body = null, responseType = "json", timeout = 30000 } = {}) {
    let url;
    if (/^https?:\/\//i.test(path)) {
      const u = new URL(withImageAuth(path));
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== null && v !== "") u.searchParams.set(k, String(v));
      }
      url = u.toString();
    } else {
      url = buildApiUrl(path, params);
    }
    const headers = {};
    if (settings.apiKey) {
      headers["X-API-Key"] = settings.apiKey;
    }
    let payload = undefined;
    if (body !== null && body !== undefined) {
      headers["Content-Type"] = "application/json";
      payload = typeof body === "string" ? body : JSON.stringify(body);
    }

    const parseErrBody = (rawText, status) => {
      try {
        const j = JSON.parse(rawText || "{}");
        if (j?.message) return `${j.message} (HTTP ${status})`;
      } catch {
        // ignore JSON parse failure
      }
      return rawText?.slice(0, 120) || `HTTP ${status}`;
    };

    if (typeof GM_xmlhttpRequest === "function") {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
          method,
          url,
          headers,
          data: payload,
          responseType: responseType === "arraybuffer" ? "arraybuffer" : undefined,
          timeout,
          onload(res) {
            if (responseType === "arraybuffer") {
              const buf = res.response instanceof ArrayBuffer ? new Uint8Array(res.response) : new Uint8Array(0);
              if (res.status >= 200 && res.status < 300) {
                resolve(buf);
              } else {
                const txt = buf.length ? new TextDecoder().decode(buf) : res.responseText || "";
                reject(new Error(parseErrBody(txt, res.status)));
              }
              return;
            }
            if (responseType === "text") {
              if (res.status >= 200 && res.status < 300) resolve(res.responseText);
              else reject(new Error(parseErrBody(res.responseText, res.status)));
              return;
            }
            try {
              const json = JSON.parse(res.responseText || "{}");
              if (res.status < 200 || res.status >= 300 || (json.code !== undefined && json.code !== 0)) {
                reject(new Error(json.message || `接口错误 (HTTP ${res.status})`));
                return;
              }
              resolve(json.data !== undefined ? json.data : json);
            } catch {
              reject(new Error(`接口返回非 JSON (HTTP ${res.status})`));
            }
          },
          onerror() {
            reject(new Error(`无法连接 EdgeOne 服务: ${normalizeBaseUrl(settings.apiBase)}`));
          },
          ontimeout() {
            reject(new Error("请求 EdgeOne 服务超时"));
          },
        });
      });
    }

    return fetch(url, { method, headers, body: payload }).then(async (res) => {
      if (responseType === "arraybuffer") {
        const buf = new Uint8Array(await res.arrayBuffer());
        if (!res.ok) throw new Error(parseErrBody(new TextDecoder().decode(buf), res.status));
        return buf;
      }
      if (responseType === "text") {
        const txt = await res.text();
        if (!res.ok) throw new Error(parseErrBody(txt, res.status));
        return txt;
      }
      const json = await res.json();
      if (!res.ok || (json.code !== undefined && json.code !== 0)) {
        throw new Error(json.message || `接口错误 (HTTP ${res.status})`);
      }
      return json.data !== undefined ? json.data : json;
    });
  }

  const bookCache = new Map();
  const cssCache = new Map();

  async function fetchBookWithCatalog(bookId) {
    const id = String(bookId || "");
    if (!id) return null;
    if (bookCache.has(id)) return bookCache.get(id);
    const data = await requestEdge("/api/book/info", {
      params: { book_id: id, with_catalog: 1 },
    });
    bookCache.set(id, data);
    return data;
  }

  async function fetchChapter(itemId, format = "raw") {
    return requestEdge("/api/chapter/content", {
      params: { item_id: itemId, format },
    });
  }

  async function fetchChaptersBatch(itemIds, bookId = "0", format = "text") {
    return requestEdge("/api/chapter/batch", {
      method: "POST",
      body: { item_ids: itemIds, book_id: String(bookId), format },
      timeout: 45000,
    });
  }

  async function fetchScopedBookCss(cssMap, scope) {
    if (!cssMap) return "";
    const serialized = typeof cssMap === "string" ? cssMap : JSON.stringify(cssMap);
    const cacheKey = `${scope}::${serialized}`;
    if (cssCache.has(cacheKey)) return cssCache.get(cacheKey);
    const css = await requestEdge("/api/book/css", {
      params: { css_map: serialized, scope },
      responseType: "text",
    });
    cssCache.set(cacheKey, css);
    return css;
  }

  // ========================== Base CSS & User Style ==========================

  const BASE_CSS = `
/* 净化广告、APP 推广与锁定标记 */
.muyeicon-lock,
.muye-to-fanqie,
.reader-toolbar-item-download,
.download-btn,
.download-icon,
.no-content,
#dynamic-el,
.fqe-hide {
  display: none !important;
}

.fqe-comic-reader {
  line-height: 0 !important;
}
.fqe-comic-img {
  display: block;
  width: 100% !important;
  max-width: 100% !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0 !important;
  min-height: 240px;
  background: rgba(148, 163, 184, 0.12);
}
.fqe-comic-img.fqe-loaded {
  min-height: 0;
  background: transparent;
}

.fqe-status-banner {
  margin: 16px 0;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.6;
  background: rgba(255, 95, 0, 0.08);
  border: 1px solid rgba(255, 95, 0, 0.25);
  color: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.fqe-status-banner button {
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid #ff5f00;
  background: #ff5f00;
  color: #fff;
  cursor: pointer;
  font-size: 13px;
}

/* 脚注样式 */
.fqe-footnote-ref {
  display: inline-block;
  margin: 0 0.15em;
  padding: 0 0.28em;
  font-size: 0.72em;
  line-height: 1.4;
  vertical-align: super;
  color: #ff5f00;
  cursor: pointer;
  border-radius: 3px;
  text-indent: 0;
}
.fqe-footnote-ref:hover {
  background: rgba(255, 95, 0, 0.14);
}
.fqe-footnote {
  margin-top: 2em;
  padding-top: 1em;
  border-top: 1px solid rgba(128, 128, 128, 0.28);
  font-size: 0.9em;
}
.fqe-footnote-title {
  margin-bottom: 0.5em;
  font-weight: 600;
  opacity: 0.7;
  text-indent: 0;
}
.fqe-footnote-list {
  margin: 0;
  padding-left: 1.5em;
  opacity: 0.85;
}
.fqe-footnote-list li {
  margin-bottom: 0.4em;
  text-indent: 0;
  transition: background-color 0.25s ease;
}
.fqe-footnote-list li.fqe-footnote-active {
  background: rgba(255, 95, 0, 0.18);
  border-radius: 4px;
}

/* 详情页下载按钮 */
.fqe-dl-entry {
  position: absolute;
  bottom: 0;
  width: 150px;
  height: 40px;
  line-height: 40px;
  padding: 0;
  border-radius: 4px;
  font-size: 16px;
  text-align: center;
  cursor: pointer;
}

/* Toast */
.fqe-toast {
  position: fixed;
  left: 50%;
  bottom: 42px;
  transform: translate(-50%, 12px);
  opacity: 0;
  pointer-events: none;
  z-index: 2147483500;
  max-width: 82vw;
  padding: 10px 18px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.92);
  color: #f8fafc;
  font-size: 13px;
  line-height: 1.45;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fqe-toast.fqe-toast-show {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* 通用弹窗（设置 / 下载） */
.fqe-mask {
  position: fixed;
  inset: 0;
  z-index: 2147483400;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.56);
  backdrop-filter: blur(2px);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}
.fqe-modal {
  width: min(500px, 92vw);
  max-height: 88vh;
  overflow-y: auto;
  background: #ffffff;
  color: #1e293b;
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);
  font-size: 14px;
  line-height: 1.55;
}
.fqe-modal.fqe-dark {
  background: #1e293b;
  color: #f1f5f9;
  border: 1px solid #334155;
}
.fqe-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.24);
}
.fqe-modal-head h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.fqe-close-btn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.7;
}
.fqe-close-btn:hover { opacity: 1; }
.fqe-field {
  margin-bottom: 12px;
}
.fqe-field label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 4px;
  opacity: 0.85;
}
.fqe-input, .fqe-select {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  background: transparent;
  color: inherit;
  font-size: 13px;
}
.fqe-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fqe-check-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
  cursor: pointer;
}
.fqe-btn-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
.fqe-btn {
  padding: 7px 14px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  background: transparent;
  color: inherit;
  font-size: 13px;
  cursor: pointer;
}
.fqe-btn:hover {
  border-color: #ff5f00;
  color: #ff5f00;
}
.fqe-btn-primary {
  border-color: #ff5f00;
  background: #ff5f00;
  color: #ffffff;
}
.fqe-btn-primary:hover {
  background: #ff7a29;
  border-color: #ff7a29;
  color: #ffffff;
}
.fqe-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.fqe-progress-track {
  height: 8px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.25);
  overflow: hidden;
  margin: 10px 0 6px;
}
.fqe-progress-fill {
  height: 100%;
  width: 0%;
  background: #ff5f00;
  transition: width 0.2s ease;
}
.fqe-meta-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  opacity: 0.78;
}
.fqe-diag-box {
  margin-top: 10px;
  padding: 10px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.06);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-all;
}
.fqe-modal.fqe-dark .fqe-diag-box {
  background: rgba(2, 6, 23, 0.55);
}

/* 听书悬浮条 */
.fqe-audio-bar {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 2147483350;
  width: min(360px, 92vw);
  padding: 14px 16px;
  border-radius: 12px;
  background: #ffffff;
  color: #1e293b;
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 13px;
}
.fqe-audio-bar.fqe-dark {
  background: #1e293b;
  color: #f1f5f9;
  border-color: #334155;
}
.fqe-audio-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-weight: 600;
}
.fqe-audio-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.fqe-audio-controls select {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  background: transparent;
  color: inherit;
  font-size: 12px;
}
.fqe-audio-bar audio {
  width: 100%;
  height: 36px;
  margin-top: 8px;
}
.fqe-para-active {
  background: rgba(255, 95, 0, 0.14) !important;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}
`;

  function isReaderDarkMode() {
    return document.querySelector("div.muye-reader-dark") !== null;
  }

  function applyUserStyle() {
    let styleEl = document.getElementById("fqe-user-style");
    if (!styleEl && document.head) {
      styleEl = document.createElement("style");
      styleEl.id = "fqe-user-style";
      document.head.appendChild(styleEl);
    }
    if (!styleEl) return;
    styleEl.textContent = settings.allowCopy
      ? `#${READER_CONTAINER_ID}, .muye-reader-content { user-select: text !important; -webkit-user-select: text !important; }`
      : "";
  }

  async function injectBaseStyles() {
    while (!document.head && !document.body) {
      await sleep(100);
    }
    if (typeof GM_addStyle === "function") {
      GM_addStyle(BASE_CSS);
    } else {
      const st = document.createElement("style");
      st.textContent = BASE_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    applyUserStyle();
  }

  // ========================== Web Font Cipher Decryption ==========================

  // Map<fontId, Map<obfuscatedChar, plainChar>>
  const fontCharCache = new Map();
  const fontInflight = new Map();

  function getFontMap(fontId) {
    if (!fontCharCache.has(fontId)) {
      fontCharCache.set(fontId, new Map());
    }
    return fontCharCache.get(fontId);
  }

  function detectFontId(element) {
    if (window.location.pathname.startsWith("/search")) return "_search";
    for (const cls of element.classList) {
      if (cls.startsWith("font-")) {
        const id = cls.slice(5);
        if (SUPPORTED_FONT_CLASSES.includes(id)) return id;
      }
    }
    return null;
  }

  function collectPrivateChars(text) {
    const chars = new Set();
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      if (cp >= FONT_CODE_START && cp <= FONT_CODE_END) {
        chars.add(ch);
      }
    }
    return chars;
  }

  async function resolveFontChars(fontId, missingChars) {
    if (missingChars.length === 0) return;
    const map = getFontMap(fontId);
    const toFetch = missingChars.filter((c) => !map.has(c));
    if (toFetch.length === 0) return;

    const batchKey = `${fontId}:${toFetch.join("")}`;
    if (fontInflight.has(batchKey)) {
      return fontInflight.get(batchKey);
    }

    const p = (async () => {
      try {
        const input = toFetch.join("");
        const data = await requestEdge("/api/font/decrypt", {
          method: "POST",
          body: { text: input, font_id: fontId },
        });
        const decoded = [...String(data?.decrypted || input)];
        for (let i = 0; i < toFetch.length; i++) {
          map.set(toFetch[i], decoded[i] || toFetch[i]);
        }
      } catch (err) {
        console.warn("[fqe:font] 字体解密请求失败:", err);
      } finally {
        fontInflight.delete(batchKey);
      }
    })();

    fontInflight.set(batchKey, p);
    return p;
  }

  async function decryptFontElement(element) {
    if (!settings.decryptFont || !element || !element.isConnected) return;
    const fontId = detectFontId(element);
    if (!fontId) return;

    const textNodes = [];
    const missing = new Set();
    const map = getFontMap(fontId);

    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const owner = node.parentElement?.closest(FONT_SELECTOR);
        return owner && owner !== element ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });

    let node;
    while ((node = walker.nextNode())) {
      const val = node.nodeValue;
      if (!val) continue;
      const pua = collectPrivateChars(val);
      if (pua.size === 0) continue;
      textNodes.push(node);
      for (const ch of pua) {
        if (!map.has(ch)) missing.add(ch);
      }
    }

    if (textNodes.length === 0) return;
    if (missing.size > 0) {
      await resolveFontChars(fontId, [...missing]);
    }

    for (const tn of textNodes) {
      if (!tn.isConnected || !tn.nodeValue) continue;
      let changed = false;
      let out = "";
      for (const ch of tn.nodeValue) {
        const mapped = map.get(ch);
        if (mapped && mapped !== ch) {
          out += mapped;
          changed = true;
        } else {
          out += ch;
        }
      }
      if (changed) tn.nodeValue = out;
    }
  }

  function scanAndDecryptFonts(root = document) {
    if (!settings.decryptFont || !root) return;
    if (root instanceof Element && root.matches(FONT_SELECTOR)) {
      void decryptFontElement(root);
    }
    if (typeof root.querySelectorAll === "function") {
      root.querySelectorAll(FONT_SELECTOR).forEach((el) => void decryptFontElement(el));
    }
  }

  function initFontObserver() {
    const observer = new MutationObserver((mutations) => {
      if (!settings.decryptFont) return;
      for (const m of mutations) {
        if (m.type === "characterData") {
          const host = m.target.parentElement?.closest(FONT_SELECTOR);
          if (host) void decryptFontElement(host);
          continue;
        }
        for (const added of m.addedNodes) {
          if (added.nodeType === Node.ELEMENT_NODE) {
            scanAndDecryptFonts(added);
          }
        }
      }
    });
    const start = () => {
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      scanAndDecryptFonts(document);
    };
    if (document.documentElement) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
  }

  // ========================== Footnotes Helper ==========================

  function processFootnotes(root) {
    const notes = [];
    root.querySelectorAll("[data-footnote], p.footnote, span.footnote").forEach((el) => {
      const text = (el.getAttribute("data-footnote") || el.textContent || "").trim();
      if (!text) return;
      const idx = notes.push(text);
      const ref = document.createElement("sup");
      ref.className = "fqe-footnote-ref";
      ref.textContent = `[${idx}]`;
      ref.dataset.noteIndex = String(idx - 1);
      ref.title = text;
      if (el.hasAttribute("data-footnote")) {
        el.removeAttribute("data-footnote");
        el.insertAdjacentElement("afterend", ref);
      } else {
        el.replaceWith(ref);
      }
    });

    if (notes.length === 0) return;
    const section = document.createElement("section");
    section.className = "fqe-footnote";
    const title = document.createElement("div");
    title.className = "fqe-footnote-title";
    title.textContent = "本章注释";
    const ol = document.createElement("ol");
    ol.className = "fqe-footnote-list";
    notes.forEach((txt, i) => {
      const li = document.createElement("li");
      li.id = `fqe-note-${i}`;
      li.textContent = txt;
      ol.appendChild(li);
    });
    section.appendChild(title);
    section.appendChild(ol);
    root.appendChild(section);
  }

  function bindFootnoteInteraction(container) {
    container.addEventListener("click", (e) => {
      const ref = e.target.closest(".fqe-footnote-ref");
      if (!ref) return;
      const idx = ref.dataset.noteIndex;
      const target = container.querySelector(`#fqe-note-${idx}`);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("fqe-footnote-active");
      setTimeout(() => target.classList.remove("fqe-footnote-active"), 1800);
    });
  }

  // ========================== Reader Page Unlocking ==========================

  let latestItemId = "";
  let currentBook = null;
  let currentChapterData = null;

  function isReaderPath(path = window.location.pathname) {
    return /^\/reader\/\d+/.test(path);
  }

  function getReaderItemId(path = window.location.pathname) {
    const m = path.match(/^\/reader\/(\d+)/);
    return m ? m[1] : "";
  }

  function applyBookCssToDom(cssText) {
    let styleEl = document.getElementById(BOOK_CSS_STYLE_ID);
    if (!cssText) {
      if (styleEl) styleEl.textContent = "";
      return;
    }
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = BOOK_CSS_STYLE_ID;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssText;
  }

  function ensureReaderContainer(originContainer, isComic) {
    let custom = document.getElementById(READER_CONTAINER_ID);
    if (!custom) {
      custom = originContainer.cloneNode(false);
      custom.id = READER_CONTAINER_ID;
      custom.classList.add("fqa");
      originContainer.insertAdjacentElement("beforebegin", custom);
    }
    custom.classList.toggle("fqe-comic-reader", isComic);
    if (settings.allowCopy) custom.classList.remove("noselect");
    custom.innerHTML = "";
    originContainer.classList.add("fqe-hide");
    return custom;
  }

  function updateCatalogDrawer(el, book) {
    if (!el || !book?.book_id) return;
    const countEl = el.querySelector(".reader-catalog-operator-left");
    if (countEl && Array.isArray(book.chapter_list)) {
      countEl.textContent = `目录・${book.chapter_list.length}`;
    }
    const cover = el.querySelector(".reader-catalog-header-left > img");
    if (cover && !cover.src && (book.hd_cover_url || book.cover_url)) {
      cover.src = book.hd_cover_url || book.cover_url;
    }
    const nameEl = el.querySelector(".reader-catalog-book-name");
    if (nameEl && book.title && !nameEl.dataset.fqeBound) {
      const cloned = nameEl.cloneNode(true);
      cloned.dataset.fqeBound = "1";
      const icon = cloned.querySelector("svg");
      cloned.textContent = book.title;
      if (icon) cloned.appendChild(icon);
      cloned.addEventListener("click", () => {
        window.open(`https://fanqienovel.com/page/${book.book_id}`, "_blank");
      });
      nameEl.replaceWith(cloned);
    }
    const authorEl = el.querySelector(".reader-catalog-author");
    if (authorEl && !authorEl.textContent.trim() && book.author) {
      authorEl.textContent = book.author;
    }
    const descEl = el.querySelector(".reader-catalog-desc");
    const lastCh = book.chapter_list?.[book.chapter_list.length - 1];
    if (descEl && lastCh) {
      if (descEl.textContent.trim() === "・更新") {
        descEl.textContent = `${lastCh.update_time.slice(0, 10)}・更新`;
      }
      descEl.title = `${lastCh.title}・${lastCh.update_time}`;
    }
  }

  let catalogObserverStarted = false;
  function watchCatalogDrawer() {
    if (catalogObserverStarted) return;
    catalogObserverStarted = true;
    new MutationObserver(() => {
      if (!isReaderPath() || !currentBook) return;
      const el = document.querySelector(CATALOG_SELECTOR);
      if (el && el.classList.contains(CATALOG_READY_CLASS)) {
        updateCatalogDrawer(el, currentBook);
      }
    }).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  function updateReaderMetadata(itemId, chapter, book) {
    const title = chapter?.novel_data?.title || chapter?.title || "";
    const titleEl = document.querySelector("h1.muye-reader-title");
    if (titleEl && title) {
      titleEl.textContent = title;
    }

    const chItem = book?.chapter_list?.find((c) => String(c.item_id) === String(itemId));
    if (chItem && book?.title) {
      document.title = `${chItem.title} - ${book.title} - 番茄小说`;
    }

    const origSub = document.querySelector("div.muye-reader-subtitle:not(#fqe-subtitle)");
    if (!origSub || !chItem) return;

    document.getElementById("fqe-subtitle")?.remove();
    const sub = origSub.cloneNode(false);
    sub.id = "fqe-subtitle";
    sub.classList.remove("fqe-hide");
    origSub.classList.add("fqe-hide");

    const pieces = [];
    if (chItem.volume_title) pieces.push(chItem.volume_title);
    const wordNum = chapter?.novel_data?.chapter_word_number || chItem.char_count;
    if (wordNum) pieces.push(`本章字数：${wordNum}字`);
    if (chItem.update_time) pieces.push(`更新时间：${chItem.update_time}`);

    for (const text of pieces) {
      const span = document.createElement("span");
      span.className = "desc-item";
      span.textContent = text;
      sub.appendChild(span);
    }
    origSub.insertAdjacentElement("afterend", sub);
  }

  async function unlockCurrentChapter() {
    if (!settings.unlockReader || !isReaderPath()) return;
    const itemId = getReaderItemId();
    if (!itemId) return;
    latestItemId = itemId;

    const originContainer = await waitForElement("div.muye-reader-content:not(.fqa)", 10000);
    if (!originContainer || latestItemId !== itemId) return;

    const custom = ensureReaderContainer(originContainer, false);
    custom.innerHTML = `<div class="fqe-status-banner"><span>正在通过 EdgeOne 解锁章节正文...</span></div>`;

    try {
      const chapter = await fetchChapter(itemId, "raw");
      if (latestItemId !== itemId) return;
      currentChapterData = chapter;

      if (chapter.content_type === "comic" && chapter.comic?.images?.length) {
        const comicBox = ensureReaderContainer(originContainer, true);
        for (const pic of chapter.comic.images) {
          const img = document.createElement("img");
          img.className = "fqe-comic-img";
          img.alt = `第 ${pic.index + 1} 页`;
          img.loading = "lazy";
          img.src = withImageAuth(pic.decrypted_url || pic.url);
          img.addEventListener("load", () => img.classList.add("fqe-loaded"));
          img.addEventListener("error", () => {
            img.alt = `第 ${pic.index + 1} 页加载失败（点击重试）`;
            img.style.cursor = "pointer";
            img.onclick = () => {
              img.src = withImageAuth(pic.decrypted_url || pic.url) + `&_r=${Date.now()}`;
            };
          });
          comicBox.appendChild(img);
        }
      } else if (typeof chapter.content === "string") {
        if (settings.loadBookCss && chapter.novel_data?.css_map) {
          fetchScopedBookCss(chapter.novel_data.css_map, `#${READER_CONTAINER_ID}`)
            .then((css) => {
              if (latestItemId === itemId) applyBookCssToDom(css);
            })
            .catch(() => {});
        } else {
          applyBookCssToDom("");
        }

        const parser = new DOMParser();
        const doc = parser.parseFromString(chapter.content, "text/html");
        const body = doc.body;
        body.querySelectorAll('link[rel="stylesheet"], script').forEach((n) => n.remove());

        const chapterTitle = chapter.novel_data?.title || document.querySelector("h1.muye-reader-title")?.textContent?.trim() || "";
        let article = body.querySelector("article");
        let contentRoot = article || body;

        // 移除与标题重复的前导标题节点
        const children = Array.from(contentRoot.children);
        for (let i = 0; i < Math.min(2, children.length); i++) {
          const t = (children[i].textContent || "").replace(/\s+/g, "");
          const normTitle = chapterTitle.replace(/\s+/g, "");
          if (normTitle && t && (t === normTitle || t.includes(normTitle))) {
            children[i].remove();
            break;
          }
        }

        processFootnotes(contentRoot);
        if (!article) {
          article = document.createElement("article");
          article.innerHTML = contentRoot.innerHTML;
          contentRoot = article;
        }

        const novelBox = ensureReaderContainer(originContainer, false);
        novelBox.appendChild(contentRoot);
        bindFootnoteInteraction(novelBox);
      } else {
        throw new Error("未获取到可渲染的正文内容");
      }

      // 异步补全书籍与目录信息
      const bookId =
        chapter?.novel_data?.book_id ||
        unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId ||
        "";
      if (bookId) {
        if (!currentBook || String(currentBook.book_id) !== String(bookId)) {
          currentBook = await fetchBookWithCatalog(bookId).catch(() => null);
        }
        if (latestItemId === itemId && currentBook) {
          updateReaderMetadata(itemId, chapter, currentBook);
          const drawer = document.querySelector(CATALOG_SELECTOR);
          if (drawer?.classList.contains(CATALOG_READY_CLASS)) {
            updateCatalogDrawer(drawer, currentBook);
          }
        }
      }

      // 如果听书面板处于打开状态，自动切章
      if (audioState.open) {
        void loadAudioChapter(itemId);
      }
    } catch (err) {
      if (latestItemId !== itemId) return;
      console.error("[fqe:reader] 解锁章节失败:", err);
      custom.innerHTML = "";
      const banner = document.createElement("div");
      banner.className = "fqe-status-banner";
      banner.innerHTML = `<span>EdgeOne 解锁失败：${escapeHtml(err.message || err)}</span>`;
      const retryBtn = document.createElement("button");
      retryBtn.textContent = "重试";
      retryBtn.addEventListener("click", () => void unlockCurrentChapter());
      const cfgBtn = document.createElement("button");
      cfgBtn.textContent = "设置";
      cfgBtn.style.background = "#475569";
      cfgBtn.style.borderColor = "#475569";
      cfgBtn.addEventListener("click", () => openSettingsModal());
      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "8px";
      actions.appendChild(retryBtn);
      actions.appendChild(cfgBtn);
      banner.appendChild(actions);
      custom.appendChild(banner);
    }
  }

  function injectReaderToolbarButtons() {
    if (!isReaderPath()) return;
    const toolbar = document.querySelector("div.reader-toolbar > div");
    const sampleBtn = document.querySelector("div.reader-toolbar > div > div:nth-child(3)");
    if (!toolbar || !sampleBtn) return;

    if (settings.enableAudiobook && !document.getElementById("fqe-toggle-audiobook")) {
      const btn = sampleBtn.cloneNode(true);
      btn.id = "fqe-toggle-audiobook";
      const icon = document.createElement("span");
      icon.textContent = "听";
      icon.className = "muyeicon-icon reader-toolbar-item-icon";
      icon.style.cssText = "width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;";
      if (btn.firstChild) btn.firstChild.replaceWith(icon);
      if (btn.lastChild) btn.lastChild.textContent = "听书";
      btn.addEventListener("click", () => void toggleAudioPanel());
      toolbar.appendChild(btn);
    }

    if (!document.getElementById("fqe-open-settings")) {
      const btn = sampleBtn.cloneNode(true);
      btn.id = "fqe-open-settings";
      const icon = document.createElement("span");
      icon.textContent = "⚙";
      icon.className = "muyeicon-icon reader-toolbar-item-icon";
      icon.style.cssText = "width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;";
      if (btn.firstChild) btn.firstChild.replaceWith(icon);
      if (btn.lastChild) btn.lastChild.textContent = "助手";
      btn.addEventListener("click", () => openSettingsModal());
      toolbar.appendChild(btn);
    }
  }

  // ========================== Audiobook Floating Panel ==========================

  const audioState = {
    open: false,
    tonesBookId: "",
    tones: [],
    toneId: "",
    timepoints: [],
    lastHighlightKey: "",
    panel: null,
    audioEl: null,
    statusEl: null,
    selectEl: null,
    rateEl: null,
    session: null,
  };

  function cleanupAudioSession() {
    if (audioState.session) {
      audioState.session.aborted = true;
      if (typeof audioState.session.cleanup === "function") {
        try { audioState.session.cleanup(); } catch {}
      }
      audioState.session = null;
    }
  }

  function clearParaHighlight() {
    audioState.lastHighlightKey = "";
    document.querySelectorAll(".fqe-para-active").forEach((el) => el.classList.remove("fqe-para-active"));
  }

  function highlightParagraphByTime(ms) {
    if (!audioState.timepoints.length) return;
    const hit = audioState.timepoints.find((tp) => ms >= tp.startms && ms <= tp.endms);
    if (!hit) return;
    const key = hit.is_title ? "title" : `p:${hit.startidx}`;
    if (key === audioState.lastHighlightKey) return;
    clearParaHighlight();
    audioState.lastHighlightKey = key;
    if (hit.is_title) {
      document.querySelector("h1.muye-reader-title")?.classList.add("fqe-para-active");
      return;
    }
    const paras = document.querySelectorAll(`#${READER_CONTAINER_ID} p, div.muye-reader-content:not(.fqe-hide) p`);
    const target = paras[hit.startidx];
    if (target) {
      target.classList.add("fqe-para-active");
      target.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function closeAudioPanel() {
    audioState.open = false;
    cleanupAudioSession();
    clearParaHighlight();
    if (audioState.audioEl) {
      audioState.audioEl.pause();
      audioState.audioEl.removeAttribute("src");
      audioState.audioEl.load();
    }
    audioState.panel?.remove();
    audioState.panel = null;
    audioState.audioEl = null;
    audioState.statusEl = null;
    audioState.selectEl = null;
    audioState.rateEl = null;
  }

  function resolveAudioBookId() {
    if (currentBook?.book_id) return String(currentBook.book_id);
    if (currentChapterData?.novel_data?.book_id) return String(currentChapterData.novel_data.book_id);
    try {
      const stateId = unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId;
      if (stateId) return String(stateId);
    } catch {}
    const linkHref = document.querySelector('a[href*="/page/"]')?.getAttribute("href") || "";
    const m = linkHref.match(/\/page\/(\d+)/);
    return m ? m[1] : "";
  }

  function parseAudioM3u8(m3u8Text, baseUrl) {
    let initUrl = "";
    const segments = [];
    let nextDur = 0;
    let cursor = 0;
    for (const rawLine of String(m3u8Text || "").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("#EXT-X-MAP:")) {
        const m = /URI="([^"]+)"/.exec(line);
        if (m) initUrl = new URL(m[1], baseUrl).toString();
      } else if (line.startsWith("#EXTINF:")) {
        nextDur = parseFloat(line.slice(8)) || 0;
      } else if (!line.startsWith("#")) {
        const dur = nextDur > 0 ? nextDur : 10;
        segments.push({
          index: segments.length,
          url: new URL(line, baseUrl).toString(),
          duration: dur,
          start: cursor,
          end: cursor + dur,
        });
        cursor += dur;
        nextDur = 0;
      }
    }
    return { initUrl, segments, totalDuration: cursor };
  }

  function concatU8(...arrs) {
    const out = new Uint8Array(arrs.reduce((s, a) => s + a.length, 0));
    let o = 0;
    for (const a of arrs) {
      out.set(a, o);
      o += a.length;
    }
    return out;
  }

  function ebmlHex(hexStr) {
    return new Uint8Array(hexStr.match(/../g).map((h) => parseInt(h, 16)));
  }

  function ebmlUint(n) {
    let v = BigInt(Math.max(0, Math.round(n)));
    const a = [];
    do {
      a.unshift(Number(v & 0xffn));
      v >>= 8n;
    } while (v > 0n);
    return new Uint8Array(a);
  }

  function ebmlEl(idHex, payload) {
    const len = payload.length;
    let w = 1;
    while (w <= 4 && len >= 2 ** (7 * w) - 1) w++;
    const vint = new Uint8Array(w);
    let v = len;
    for (let i = w - 1; i >= 0; i--) {
      vint[i] = v & 0xff;
      v = Math.floor(v / 256);
    }
    vint[0] |= 1 << (8 - w);
    return concatU8(ebmlHex(idHex), vint, payload);
  }

  function parseFmp4OpusMeta(initBytes) {
    const dv = new DataView(initBytes.buffer, initBytes.byteOffset, initBytes.byteLength);
    let timescale = 48000;
    let channels = 1;
    let preSkip = 312;
    const scan = (s, e) => {
      let o = s;
      while (o + 8 <= e) {
        const sz = dv.getUint32(o, false);
        if (sz < 8 || o + sz > e) break;
        const tp = String.fromCharCode(initBytes[o + 4], initBytes[o + 5], initBytes[o + 6], initBytes[o + 7]);
        if (tp === "mdhd") {
          const ver = initBytes[o + 8];
          timescale = dv.getUint32(o + (ver === 1 ? 28 : 20), false) || 48000;
        } else if (tp === "dOps" && sz >= 18) {
          channels = initBytes[o + 9] || 1;
          preSkip = dv.getUint16(o + 10, false);
        } else if (tp === "moov" || tp === "trak" || tp === "mdia" || tp === "minf" || tp === "stbl") {
          scan(o + 8, o + sz);
        } else if (tp === "stsd") {
          scan(o + 16, o + sz);
        } else if (tp === "Opus" || tp === "enca") {
          scan(o + 36, o + sz);
        }
        o += sz;
      }
    };
    scan(0, initBytes.length);
    return { timescale, channels, preSkip };
  }

  function buildWebmOpusInit(meta, totalDurationSec) {
    const te = new TextEncoder();
    const ebml = ebmlEl(
      "1A45DFA3",
      concatU8(
        ebmlEl("4286", ebmlHex("01")),
        ebmlEl("42F7", ebmlHex("01")),
        ebmlEl("42F2", ebmlHex("04")),
        ebmlEl("42F3", ebmlHex("08")),
        ebmlEl("4282", te.encode("webm")),
        ebmlEl("4287", ebmlHex("04")),
        ebmlEl("4285", ebmlHex("02"))
      )
    );
    const durBytes = new Uint8Array(8);
    new DataView(durBytes.buffer).setFloat64(0, Math.max(0.1, totalDurationSec || 0), false);
    const info = ebmlEl(
      "1549A966",
      concatU8(
        ebmlEl("2AD7B1", ebmlUint(1_000_000)),
        ebmlEl("4489", durBytes),
        ebmlEl("4D80", te.encode("fqedge")),
        ebmlEl("5741", te.encode("fqedge"))
      )
    );
    const opusHead = new Uint8Array(19);
    opusHead.set(te.encode("OpusHead"), 0);
    opusHead[8] = 1;
    opusHead[9] = meta.channels;
    const odv = new DataView(opusHead.buffer);
    odv.setUint16(10, meta.preSkip, true);
    odv.setUint32(12, 48000, true);
    const sr = new Uint8Array(4);
    new DataView(sr.buffer).setFloat32(0, 48000, false);
    const codecDelayNs = Math.round((meta.preSkip * 1e9) / 48000);
    const track = ebmlEl(
      "AE",
      concatU8(
        ebmlEl("D7", ebmlHex("01")),
        ebmlEl("73C5", ebmlUint(1)),
        ebmlEl("83", ebmlHex("02")),
        ebmlEl("86", te.encode("A_OPUS")),
        ebmlEl("63A2", opusHead),
        ebmlEl("56AA", ebmlUint(codecDelayNs)),
        ebmlEl("56BB", ebmlUint(80_000_000)),
        ebmlEl("E1", concatU8(ebmlEl("B5", sr), ebmlEl("9F", ebmlUint(meta.channels))))
      )
    );
    return concatU8(ebml, ebmlHex("1853806701FFFFFFFFFFFFFF"), info, ebmlEl("1654AE6B", track));
  }

  function fmp4SegToWebmClusters(segBytes, meta) {
    const dv = new DataView(segBytes.buffer, segBytes.byteOffset, segBytes.byteLength);
    let baseTick = 0;
    const sampleDurs = [];
    const sampleSizes = [];
    let mdatPayloadOff = -1;

    const parseMoof = (s, e) => {
      let o = s;
      while (o + 8 <= e) {
        const sz = dv.getUint32(o, false);
        if (sz < 8 || o + sz > e) break;
        const tp = String.fromCharCode(segBytes[o + 4], segBytes[o + 5], segBytes[o + 6], segBytes[o + 7]);
        if (tp === "moof" || tp === "traf") {
          parseMoof(o + 8, o + sz);
        } else if (tp === "tfdt") {
          baseTick =
            segBytes[o + 8] === 1
              ? Number(dv.getBigUint64(o + 12, false))
              : dv.getUint32(o + 12, false);
        } else if (tp === "trun") {
          const flags = dv.getUint32(o + 8, false) & 0xffffff;
          const cnt = dv.getUint32(o + 12, false);
          let p = o + 16;
          if (flags & 0x001) p += 4;
          if (flags & 0x004) p += 4;
          for (let i = 0; i < cnt; i++) {
            const d = flags & 0x100 ? dv.getUint32(p, false) : 960;
            if (flags & 0x100) p += 4;
            const z = flags & 0x200 ? dv.getUint32(p, false) : 0;
            if (flags & 0x200) p += 4;
            if (flags & 0x400) p += 4;
            if (flags & 0x800) p += 4;
            sampleDurs.push(d);
            sampleSizes.push(z);
          }
        }
        o += sz;
      }
    };

    let off = 0;
    while (off + 8 <= segBytes.length) {
      const sz = dv.getUint32(off, false);
      if (sz < 8 || off + sz > segBytes.length) break;
      const tp = String.fromCharCode(segBytes[off + 4], segBytes[off + 5], segBytes[off + 6], segBytes[off + 7]);
      if (tp === "moof") parseMoof(off, off + sz);
      else if (tp === "mdat") {
        mdatPayloadOff = off + 8;
        break;
      }
      off += sz;
    }

    const clusters = [];
    let curTick = baseTick;
    let mOff = mdatPayloadOff;
    let clusterBaseMs = -1;
    let blocks = [];
    const flushCluster = () => {
      if (!blocks.length) return;
      clusters.push(ebmlEl("1F43B675", concatU8(ebmlEl("E7", ebmlUint(clusterBaseMs)), ...blocks)));
      blocks = [];
      clusterBaseMs = -1;
    };

    for (let i = 0; i < sampleSizes.length && mOff >= 0 && mOff + sampleSizes[i] <= segBytes.length; i++) {
      const pkt = segBytes.subarray(mOff, mOff + sampleSizes[i]);
      mOff += sampleSizes[i];
      const tsMs = Math.round((Math.max(0, curTick - meta.preSkip) * 1000) / meta.timescale);
      curTick += sampleDurs[i];
      if (clusterBaseMs < 0 || tsMs - clusterBaseMs > 25000) {
        flushCluster();
        clusterBaseMs = tsMs;
      }
      const rel = Math.max(-32768, Math.min(32767, tsMs - clusterBaseMs));
      const hdr = new Uint8Array([0x81, (rel >> 8) & 0xff, rel & 0xff, 0x80]);
      blocks.push(ebmlEl("A3", concatU8(hdr, pkt)));
    }
    flushCluster();
    return concatU8(...clusters);
  }

  function detectAudioMseSpec(initBytes, totalDurationSec) {
    if (typeof MediaSource === "undefined") return null;
    let ascii = "";
    for (let i = 0; i < initBytes.length; i++) {
      const c = initBytes[i];
      ascii += c >= 32 && c < 127 ? String.fromCharCode(c) : " ";
    }
    // Chromium MP4 MSE rejects Opus inside fMP4 SourceBuffer, so repackage Opus samples to WebM EBML
    if (ascii.includes("Opus") && MediaSource.isTypeSupported('audio/webm; codecs="opus"')) {
      const opusMeta = parseFmp4OpusMeta(initBytes);
      return {
        mime: 'audio/webm; codecs="opus"',
        initSegment: buildWebmOpusInit(opusMeta, totalDurationSec),
        transformSeg: (segBytes) => fmp4SegToWebmClusters(segBytes, opusMeta),
      };
    }
    const candidates = [];
    if (ascii.includes("fLaC")) candidates.push('audio/mp4; codecs="flac"');
    if (ascii.includes("ec-3")) candidates.push('audio/mp4; codecs="ec-3"');
    if (ascii.includes("ac-3")) candidates.push('audio/mp4; codecs="ac-3"');
    candidates.push('audio/mp4; codecs="mp4a.40.2"');
    candidates.push('audio/mp4; codecs="mp4a.40.5"');
    if (ascii.includes("Opus")) candidates.push('audio/mp4; codecs="opus"');
    candidates.push("audio/mp4");
    const mime = candidates.find((c) => MediaSource.isTypeSupported(c)) || "";
    if (!mime) return null;
    return { mime, initSegment: initBytes, transformSeg: (segBytes) => segBytes };
  }

  async function playAudioHlsMse(audioEl, hlsUrl, session, onReady) {
    const m3u8Text = await requestEdge(hlsUrl, { responseType: "text", timeout: 20000 });
    if (session.aborted) return;

    const playlist = parseAudioM3u8(m3u8Text, hlsUrl);
    if (!playlist.initUrl || playlist.segments.length === 0) {
      throw new Error("HLS 播放列表为空");
    }

    const rawInitBytes = await requestEdge(playlist.initUrl, { responseType: "arraybuffer", timeout: 20000 });
    if (session.aborted) return;

    const mseSpec = detectAudioMseSpec(rawInitBytes, playlist.totalDuration);
    if (!mseSpec) {
      throw new Error("浏览器 MSE 不支持当前音频编码");
    }

    const ms = new MediaSource();
    const objectUrl = URL.createObjectURL(ms);
    let sourceBuffer = null;
    let pumping = false;
    let pendingSeekIdx = -1;
    let firstSegAppended = false;
    const loaded = new Set();

    const waitMsOpen = new Promise((resolve, reject) => {
      ms.addEventListener("sourceopen", resolve, { once: true });
      ms.addEventListener("error", () => reject(new Error("MediaSource 初始化失败")), { once: true });
    });

    session.cleanup = () => {
      try { audioEl.removeEventListener("timeupdate", onPumpTrigger); } catch {}
      try { audioEl.removeEventListener("seeking", onSeeking); } catch {}
      try {
        if (ms.readyState === "open") {
          if (sourceBuffer?.updating) sourceBuffer.abort();
          ms.endOfStream();
        }
      } catch {}
      try { URL.revokeObjectURL(objectUrl); } catch {}
    };

    const appendBytes = (u8) =>
      new Promise((resolve, reject) => {
        if (session.aborted || ms.readyState !== "open" || !sourceBuffer) {
          resolve(false);
          return;
        }
        const run = () => {
          if (session.aborted || ms.readyState !== "open") {
            resolve(false);
            return;
          }
          const onEnd = () => {
            sourceBuffer.removeEventListener("updateend", onEnd);
            sourceBuffer.removeEventListener("error", onErr);
            resolve(true);
          };
          const onErr = () => {
            sourceBuffer.removeEventListener("updateend", onEnd);
            sourceBuffer.removeEventListener("error", onErr);
            reject(new Error("SourceBuffer 写入失败"));
          };
          sourceBuffer.addEventListener("updateend", onEnd, { once: true });
          sourceBuffer.addEventListener("error", onErr, { once: true });
          sourceBuffer.appendBuffer(u8);
        };
        if (sourceBuffer.updating) {
          sourceBuffer.addEventListener("updateend", run, { once: true });
        } else {
          run();
        }
      });

    const findSegAtTime = (sec) => {
      for (let i = 0; i < playlist.segments.length; i++) {
        if (sec < playlist.segments[i].end) return i;
      }
      return Math.max(0, playlist.segments.length - 1);
    };

    const pump = async () => {
      if (pumping || session.aborted || ms.readyState !== "open" || !sourceBuffer) return;
      pumping = true;
      try {
        while (!session.aborted && ms.readyState === "open") {
          let nextIdx = -1;
          if (pendingSeekIdx >= 0) {
            nextIdx = pendingSeekIdx;
            pendingSeekIdx = -1;
            if (loaded.has(nextIdx)) continue;
          } else {
            const cur = audioEl.currentTime || 0;
            const curIdx = findSegAtTime(cur);
            for (let i = curIdx; i < playlist.segments.length; i++) {
              const seg = playlist.segments[i];
              if (!loaded.has(i)) {
                // Keep ~40s buffered ahead of playback cursor
                if (i === curIdx || seg.start <= cur + 40) nextIdx = i;
                break;
              }
            }
            if (nextIdx === -1) {
              // Backfill earlier gaps once ahead buffer is healthy so endOfStream completes cleanly
              for (let i = 0; i < curIdx; i++) {
                if (!loaded.has(i)) {
                  nextIdx = i;
                  break;
                }
              }
            }
          }

          if (nextIdx === -1) {
            if (loaded.size >= playlist.segments.length && ms.readyState === "open" && !sourceBuffer.updating) {
              try { ms.endOfStream(); } catch {}
            }
            break;
          }

          const seg = playlist.segments[nextIdx];
          const segBytes = await requestEdge(seg.url, { responseType: "arraybuffer", timeout: 25000 });
          if (session.aborted || ms.readyState !== "open") break;

          const appended = await appendBytes(mseSpec.transformSeg(segBytes));
          if (!appended || session.aborted) break;
          loaded.add(nextIdx);

          if (!firstSegAppended) {
            firstSegAppended = true;
            if (typeof onReady === "function") onReady();
          }
        }
      } catch (err) {
        if (!session.aborted && audioState.statusEl) {
          audioState.statusEl.textContent = `音频分段加载异常：${err.message || err}`;
        }
      } finally {
        pumping = false;
      }
    };

    const onPumpTrigger = () => {
      if (!session.aborted) void pump();
    };
    const onSeeking = () => {
      if (session.aborted) return;
      const targetIdx = findSegAtTime(audioEl.currentTime || 0);
      if (!loaded.has(targetIdx)) {
        pendingSeekIdx = targetIdx;
      }
      void pump();
    };

    audioEl.addEventListener("timeupdate", onPumpTrigger);
    audioEl.addEventListener("seeking", onSeeking);
    audioEl.src = objectUrl;

    await waitMsOpen;
    if (session.aborted) return;

    if (Number.isFinite(playlist.totalDuration) && playlist.totalDuration > 0) {
      try { ms.duration = playlist.totalDuration; } catch {}
    }
    sourceBuffer = ms.addSourceBuffer(mseSpec.mime);
    await appendBytes(mseSpec.initSegment);
    if (session.aborted) return;

    await pump();
  }

  async function toggleAudioPanel() {
    if (audioState.open) {
      closeAudioPanel();
      return;
    }
    const itemId = getReaderItemId();
    if (!itemId) return;

    audioState.open = true;
    const panel = document.createElement("div");
    panel.className = `fqe-audio-bar${isReaderDarkMode() ? " fqe-dark" : ""}`;
    panel.innerHTML = `
      <div class="fqe-audio-head">
        <span>🎧 EdgeOne AI 听书</span>
        <button type="button" class="fqe-close-btn" title="关闭">×</button>
      </div>
      <div class="fqe-audio-status" style="font-size:12px;opacity:0.8;">正在加载音色与播放信息...</div>
      <div class="fqe-audio-controls">
        <select class="fqe-tone-select"><option value="">加载音色中...</option></select>
        <select class="fqe-rate-select" style="flex:0 0 74px;">
          <option value="0.75">0.75x</option>
          <option value="1" selected>1.0x</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
          <option value="2">2.0x</option>
        </select>
      </div>
      <audio controls preload="auto"></audio>
    `;
    panel.querySelector(".fqe-close-btn").addEventListener("click", closeAudioPanel);
    const selectEl = panel.querySelector(".fqe-tone-select");
    const rateEl = panel.querySelector(".fqe-rate-select");
    const audioEl = panel.querySelector("audio");
    const statusEl = panel.querySelector(".fqe-audio-status");

    selectEl.addEventListener("change", () => {
      audioState.toneId = selectEl.value;
      void loadAudioChapter(getReaderItemId());
    });
    rateEl.addEventListener("change", () => {
      audioEl.playbackRate = Number(rateEl.value) || 1;
    });
    audioEl.addEventListener("loadedmetadata", () => {
      audioEl.playbackRate = Number(rateEl.value) || 1;
    });
    audioEl.addEventListener("timeupdate", () => {
      highlightParagraphByTime(audioEl.currentTime * 1000);
    });
    audioEl.addEventListener("error", () => {
      if (!audioState.open || !audioState.session || audioState.session.aborted) return;
      const errCode = audioEl.error?.code || 0;
      statusEl.textContent = `音频播放失败（错误码 ${errCode}），可切换音色或确认 EdgeOne 服务已更新部署。`;
    });

    document.body.appendChild(panel);
    audioState.panel = panel;
    audioState.audioEl = audioEl;
    audioState.statusEl = statusEl;
    audioState.selectEl = selectEl;
    audioState.rateEl = rateEl;

    await loadAudioChapter(itemId);
  }

  async function loadAudioChapter(itemId) {
    if (!audioState.open || !itemId) return;
    const statusEl = audioState.statusEl;
    const selectEl = audioState.selectEl;
    const audioEl = audioState.audioEl;
    if (!statusEl || !selectEl || !audioEl) return;

    cleanupAudioSession();
    clearParaHighlight();
    const session = { aborted: false, cleanup: null };
    audioState.session = session;

    try {
      const bookId = resolveAudioBookId();
      if (bookId && audioState.tonesBookId !== bookId) {
        audioState.tonesBookId = bookId;
        audioState.tones = [];
        audioState.toneId = "";
        const tones = await requestEdge("/api/audio/tones", { params: { book_id: bookId } }).catch(() => []);
        if (session.aborted) return;
        audioState.tones = Array.isArray(tones) ? tones : [];
        selectEl.innerHTML = "";
        if (audioState.tones.length === 0) {
          selectEl.innerHTML = `<option value="0">自动默认音色</option>`;
          audioState.toneId = "0";
        } else {
          for (const t of audioState.tones) {
            const opt = document.createElement("option");
            opt.value = String(t.id);
            opt.textContent = t.name || `音色 ${t.id}`;
            selectEl.appendChild(opt);
          }
          audioState.toneId = String(audioState.tones[0].id);
          selectEl.value = audioState.toneId;
        }
      } else if (!bookId && selectEl.options.length <= 1) {
        selectEl.innerHTML = `<option value="0">自动默认音色</option>`;
        if (!audioState.toneId) audioState.toneId = "0";
      }

      const toneId = audioState.toneId || "0";
      statusEl.textContent = "正在获取播放流与时间轴...";
      const playList = await requestEdge("/api/audio/playinfo", {
        params: { item_id: itemId, tone_id: toneId, book_id: bookId },
      });
      if (session.aborted) return;

      const item = Array.isArray(playList) ? playList[0] : null;
      if (!item || (!item.hls_url && !item.stream_url && !item.urls?.[0])) {
        statusEl.textContent = "未获取到该章节的音频地址";
        return;
      }

      const actualToneId = String(item.tone_id || toneId);
      if (actualToneId !== audioState.toneId && Array.from(selectEl.options).some((o) => o.value === actualToneId)) {
        audioState.toneId = actualToneId;
        selectEl.value = actualToneId;
      }

      const timepoints = await requestEdge("/api/audio/timepoint", {
        params: { item_id: itemId, tone_id: actualToneId },
      }).catch(() => []);
      if (session.aborted) return;
      audioState.timepoints = Array.isArray(timepoints) ? timepoints : [];

      const applyReadyUi = () => {
        if (session.aborted) return;
        statusEl.textContent = `已就绪（时间轴段落：${audioState.timepoints.length}）`;
        audioEl.playbackRate = Number(audioState.rateEl?.value) || 1;
        audioEl.play().catch(() => {});
      };

      // 1. 优先使用按需切片解密 HLS (fMP4 + MSE)，避开 EdgeOne ~5MB OverSize 且支持断点/跳段
      if (item.hls_url && typeof MediaSource !== "undefined") {
        try {
          statusEl.textContent = "正在缓冲分段音频...";
          await playAudioHlsMse(audioEl, item.hls_url, session, applyReadyUi);
          return;
        } catch (mseErr) {
          if (session.aborted) return;
          cleanupAudioSession();
          audioState.session = session;
          console.warn("[fqe:audio] MSE 播放回退到流代理:", mseErr);
        }
      }

      // 2. Safari / 原生 HLS 播放列表支持
      if (item.hls_url && audioEl.canPlayType("application/vnd.apple.mpegurl")) {
        audioEl.src = withImageAuth(item.hls_url);
        applyReadyUi();
        return;
      }

      // 3. 回退到 EdgeOne 服务端解密单文件流（注：超过 ~5MB 的长章节需先将 EdgeOne 升级到包含 play.m3u8 的版本）
      const fallbackUrl = item.stream_url
        ? withImageAuth(item.stream_url)
        : !item.is_encrypt
          ? item.urls?.[0] || ""
          : "";
      if (!fallbackUrl) {
        statusEl.textContent = "该音色为加密流且服务未启用 HLS 分片，请升级 EdgeOne 后端";
        return;
      }
      statusEl.textContent = "正在通过流代理加载音频...";
      audioEl.addEventListener("canplay", applyReadyUi, { once: true });
      audioEl.src = fallbackUrl;
      audioEl.play().catch(() => {});
    } catch (err) {
      if (session.aborted) return;
      statusEl.textContent = `听书加载失败：${err.message || err}`;
    }
  }

  // ========================== Pure-JS ZIP (STORE) & EPUB Builder ==========================

  const CRC32_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      tbl[i] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZipStore(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = enc.encode(file.name);
      const dataBytes = typeof file.content === "string" ? enc.encode(file.content) : new Uint8Array(file.content);
      const sum = crc32(dataBytes);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, sum, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, sum, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/epub+zip" });
  }

  function buildEpubBlob(book, chapters) {
    const uid = `fqe-${book.book_id || Date.now()}`;
    const title = escapeHtml(book.title || "未命名书籍");
    const author = escapeHtml(book.author || "未知作者");
    const desc = escapeHtml(book.summary || "");
    const files = [
      { name: "mimetype", content: "application/epub+zip" },
      {
        name: "META-INF/container.xml",
        content: `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
      },
      {
        name: "OEBPS/style.css",
        content: `body { font-family: serif; line-height: 1.8; margin: 1.2em; }
h1 { font-size: 1.35em; margin-bottom: 1em; }
p { text-indent: 2em; margin: 0.6em 0; }`,
      },
    ];

    const manifestItems = [
      `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
      `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
      `<item id="css" href="style.css" media-type="text/css"/>`,
    ];
    const spineItems = [];
    const navLis = [];
    const ncxPoints = [];

    chapters.forEach((ch, idx) => {
      const id = `ch${idx + 1}`;
      const href = `chapters/${id}.xhtml`;
      const chTitle = escapeHtml(ch.title || `第${idx + 1}章`);
      const paragraphs = String(ch.text || "")
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("\n");

      files.push({
        name: `OEBPS/${href}`,
        content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="zh-CN">
<head>
  <meta charset="UTF-8"/>
  <title>${chTitle}</title>
  <link rel="stylesheet" type="text/css" href="../style.css"/>
</head>
<body>
  <h1>${chTitle}</h1>
  ${paragraphs || "<p>（本章暂无内容）</p>"}
</body>
</html>`,
      });

      manifestItems.push(`<item id="${id}" href="${href}" media-type="application/xhtml+xml"/>`);
      spineItems.push(`<itemref idref="${id}"/>`);
      navLis.push(`<li><a href="${href}">${chTitle}</a></li>`);
      ncxPoints.push(
        `<navPoint id="nav-${idx + 1}" playOrder="${idx + 1}"><navLabel><text>${chTitle}</text></navLabel><content src="${href}"/></navPoint>`
      );
    });

    files.push({
      name: "OEBPS/nav.xhtml",
      content: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN">
<head><meta charset="UTF-8"/><title>目录</title></head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>目录</h1>
    <ol>${navLis.join("\n")}</ol>
  </nav>
</body>
</html>`,
    });

    files.push({
      name: "OEBPS/toc.ncx",
      content: `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${uid}"/>
  </head>
  <docTitle><text>${title}</text></docTitle>
  <navMap>${ncxPoints.join("\n")}</navMap>
</ncx>`,
    });

    files.push({
      name: "OEBPS/content.opf",
      content: `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="BookId">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="BookId">${uid}</dc:identifier>
    <dc:title>${title}</dc:title>
    <dc:creator>${author}</dc:creator>
    <dc:language>zh-CN</dc:language>
    <dc:description>${desc}</dc:description>
    <meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/, "Z")}</meta>
  </metadata>
  <manifest>
    ${manifestItems.join("\n    ")}
  </manifest>
  <spine toc="ncx">
    ${spineItems.join("\n    ")}
  </spine>
</package>`,
    });

    return buildZipStore(files);
  }

  function buildTxtBlob(book, chapters) {
    const header = [
      `书名：${book.title || ""}`,
      `作者：${book.author || ""}`,
      book.categories?.length ? `分类：${book.categories.join(" / ")}` : "",
      book.status ? `状态：${book.status}` : "",
      book.update_time ? `更新：${book.update_time}` : "",
      book.summary ? `\n简介：\n${book.summary}` : "",
      "\n" + "=".repeat(36) + "\n",
    ]
      .filter(Boolean)
      .join("\n");

    let lastVol = "";
    const parts = [header];
    for (const ch of chapters) {
      if (ch.volume_title && ch.volume_title !== lastVol) {
        lastVol = ch.volume_title;
        parts.push(`\n### ${lastVol} ###\n`);
      }
      parts.push(`\n${ch.title}\n\n${ch.text || "（本章获取失败）"}\n`);
    }
    return new Blob([parts.join("\n")], { type: "text/plain; charset=utf-8" });
  }

  function triggerFileDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // ========================== Book Page Download UI ==========================

  function isBookPagePath(path = window.location.pathname) {
    return /^\/page\/\d+/.test(path);
  }

  function getBookPageId(path = window.location.pathname) {
    const m = path.match(/^\/page\/(\d+)/);
    return m ? m[1] : "";
  }

  function openDownloadModal(bookId) {
    let cancelled = false;
    let running = false;

    const mask = document.createElement("div");
    mask.className = "fqe-mask";
    mask.innerHTML = `
      <div class="fqe-modal${isReaderDarkMode() ? " fqe-dark" : ""}">
        <div class="fqe-modal-head">
          <h3>📥 下载本书（EdgeOne）</h3>
          <button type="button" class="fqe-close-btn">×</button>
        </div>
        <div class="fqe-dl-info" style="margin-bottom:12px;font-size:13px;opacity:0.85;">正在拉取书籍与目录信息...</div>
        <div class="fqe-grid-2">
          <div class="fqe-field">
            <label>导出格式</label>
            <select class="fqe-select" id="fqe-dl-format">
              <option value="txt">TXT 纯文本</option>
              <option value="epub">EPUB 电子书</option>
            </select>
          </div>
          <div class="fqe-field">
            <label>批次间隔（ms）</label>
            <input class="fqe-input" id="fqe-dl-delay" type="number" min="200" max="10000" value="${settings.batchDelayMs}"/>
          </div>
        </div>
        <div class="fqe-grid-2">
          <div class="fqe-field">
            <label>起始章节（从 1 开始）</label>
            <input class="fqe-input" id="fqe-dl-start" type="number" min="1" value="1"/>
          </div>
          <div class="fqe-field">
            <label>结束章节</label>
            <input class="fqe-input" id="fqe-dl-end" type="number" min="1" value="1"/>
          </div>
        </div>
        <div class="fqe-progress-track"><div class="fqe-progress-fill" id="fqe-dl-bar"></div></div>
        <div class="fqe-meta-row">
          <span id="fqe-dl-step">等待开始</span>
          <span id="fqe-dl-count">0 / 0</span>
        </div>
        <div class="fqe-btn-row">
          <button type="button" class="fqe-btn" id="fqe-dl-cancel">关闭</button>
          <button type="button" class="fqe-btn fqe-btn-primary" id="fqe-dl-start-btn" disabled>开始下载</button>
        </div>
      </div>
    `;
    document.body.appendChild(mask);

    const infoEl = mask.querySelector(".fqe-dl-info");
    const fmtEl = mask.querySelector("#fqe-dl-format");
    const delayEl = mask.querySelector("#fqe-dl-delay");
    const startEl = mask.querySelector("#fqe-dl-start");
    const endEl = mask.querySelector("#fqe-dl-end");
    const barEl = mask.querySelector("#fqe-dl-bar");
    const stepEl = mask.querySelector("#fqe-dl-step");
    const countEl = mask.querySelector("#fqe-dl-count");
    const cancelBtn = mask.querySelector("#fqe-dl-cancel");
    const startBtn = mask.querySelector("#fqe-dl-start-btn");

    fmtEl.value = settings.downloadFormat === "epub" ? "epub" : "txt";

    const close = () => {
      cancelled = true;
      mask.remove();
    };
    mask.querySelector(".fqe-close-btn").addEventListener("click", close);
    cancelBtn.addEventListener("click", () => {
      if (running) {
        cancelled = true;
        stepEl.textContent = "正在取消...";
      } else {
        close();
      }
    });

    let book = null;
    fetchBookWithCatalog(bookId)
      .then((data) => {
        book = data;
        const total = book.chapter_list?.length || 0;
        infoEl.textContent = `《${book.title}》 · ${book.author} · 共 ${total} 章（${book.status || "未知"}）`;
        endEl.value = String(Math.max(1, total));
        endEl.max = String(Math.max(1, total));
        startEl.max = String(Math.max(1, total));
        countEl.textContent = `0 / ${total}`;
        startBtn.disabled = total === 0;
      })
      .catch((err) => {
        infoEl.textContent = `加载目录失败：${err.message || err}`;
      });

    startBtn.addEventListener("click", async () => {
      if (!book || running) return;
      const all = book.chapter_list || [];
      const sIdx = clampInt(startEl.value, 1, all.length, 1) - 1;
      const eIdx = clampInt(endEl.value, sIdx + 1, all.length, all.length);
      const targetChapters = all.slice(sIdx, eIdx);
      const format = fmtEl.value === "epub" ? "epub" : "txt";
      const delayMs = clampInt(delayEl.value, 200, 10000, settings.batchDelayMs);
      const batchSize = clampInt(settings.batchSize, 1, 30, 30);

      running = true;
      cancelled = false;
      startBtn.disabled = true;
      cancelBtn.textContent = "取消下载";

      const results = [];
      let done = 0;
      let failed = 0;

      for (let i = 0; i < targetChapters.length; i += batchSize) {
        if (cancelled) break;
        const slice = targetChapters.slice(i, i + batchSize);
        stepEl.textContent = `正在拉取第 ${sIdx + i + 1} - ${sIdx + i + slice.length} 章...`;
        try {
          const map = await fetchChaptersBatch(
            slice.map((c) => c.item_id),
            book.book_id,
            "text"
          );
          for (const ch of slice) {
            const item = map?.[ch.item_id];
            if (item && !item.error) {
              if (item.content_type === "comic") {
                const count = item.comic?.images?.length || 0;
                results.push({ ...ch, text: `【本章为漫画章节（共 ${count} 页），请在阅读页查看】` });
              } else {
                const bodyText =
                  typeof item.text === "string"
                    ? item.text
                    : typeof item.content === "string"
                      ? item.content
                      : "";
                if (bodyText) {
                  results.push({ ...ch, text: bodyText });
                } else {
                  failed++;
                  results.push({ ...ch, text: "【本章下载失败：内容为空】" });
                }
              }
            } else {
              failed++;
              results.push({ ...ch, text: `【本章下载失败：${item?.error || "无内容"}】` });
            }
          }
        } catch (err) {
          failed += slice.length;
          for (const ch of slice) {
            results.push({ ...ch, text: `【批次请求失败：${err.message || err}】` });
          }
        }
        done += slice.length;
        const pct = Math.round((done / targetChapters.length) * 100);
        barEl.style.width = `${pct}%`;
        countEl.textContent = `${done} / ${targetChapters.length}${failed ? ` (失败 ${failed})` : ""}`;

        if (i + batchSize < targetChapters.length && !cancelled) {
          await sleep(delayMs);
        }
      }

      running = false;
      cancelBtn.textContent = "关闭";
      startBtn.disabled = false;

      if (cancelled) {
        stepEl.textContent = "已取消下载";
        return;
      }

      stepEl.textContent = `正在生成 ${format.toUpperCase()} 文件...`;
      const baseName = sanitizeFilename(`${book.title}-${book.author}`);
      const blob = format === "epub" ? buildEpubBlob(book, results) : buildTxtBlob(book, results);
      triggerFileDownload(blob, `${baseName}.${format}`);
      stepEl.textContent = `下载完成！共 ${results.length} 章${failed ? `（其中 ${failed} 章失败）` : ""}`;
      showToast(`《${book.title}》${format.toUpperCase()} 已开始保存`);
    });
  }

  let pageBtnObserver = null;

  function placeDownloadButton(btn, anchors) {
    let right = 0;
    for (const el of anchors) {
      if (el === btn) continue;
      right = Math.max(right, el.offsetLeft + el.offsetWidth);
    }
    btn.style.position = "absolute";
    btn.style.bottom = "0";
    btn.style.left = `${right + 10}px`;
  }

  function injectBookPageDownloadButton(bookId) {
    if (!settings.enableDownload || !isBookPagePath()) return;
    const anchors = Array.from(document.querySelectorAll(PAGE_ANCHOR_SELECTOR));
    if (anchors.length === 0) return;

    const existing = document.querySelector(".fqe-dl-entry");
    if (existing) {
      placeDownloadButton(existing, anchors);
      return;
    }

    const anchor = anchors[anchors.length - 1];
    if (!anchor.parentElement) return;
    const btn = document.createElement("button");
    btn.type = "button";
    const inherited = Array.from(anchor.classList).filter((c) => c !== "add-bookshelf-btn" && c !== "info-btn");
    btn.className = [...inherited, "fqe-dl-entry"].join(" ");
    btn.innerHTML = `<span>下载</span>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openDownloadModal(bookId);
    });
    anchor.insertAdjacentElement("afterend", btn);
    placeDownloadButton(btn, anchors);
  }

  function teardownBookPageDownloadButton() {
    pageBtnObserver?.disconnect();
    pageBtnObserver = null;
    document.querySelectorAll(".fqe-dl-entry").forEach((el) => el.remove());
  }

  async function initBookPageHook() {
    teardownBookPageDownloadButton();
    if (!settings.enableDownload || !isBookPagePath()) return;
    const bookId = getBookPageId();
    if (!bookId) return;
    const pathSnapshot = window.location.pathname;
    await waitForElement(PAGE_ANCHOR_SELECTOR, 8000);
    if (window.location.pathname !== pathSnapshot) return;
    injectBookPageDownloadButton(bookId);
    pageBtnObserver = new MutationObserver(() => {
      if (window.location.pathname !== pathSnapshot) return;
      injectBookPageDownloadButton(bookId);
    });
    pageBtnObserver.observe(document.body, { childList: true, subtree: true });
  }

  // ========================== Settings & Diagnostics Modal ==========================

  function openSettingsModal() {
    document.getElementById("fqe-settings-mask")?.remove();
    const mask = document.createElement("div");
    mask.id = "fqe-settings-mask";
    mask.className = "fqe-mask";
    mask.innerHTML = `
      <div class="fqe-modal${isReaderDarkMode() ? " fqe-dark" : ""}">
        <div class="fqe-modal-head">
          <h3>🍅 番茄小说助手 (EdgeOne 版 v${SCRIPT_VERSION})</h3>
          <button type="button" class="fqe-close-btn">×</button>
        </div>
        <div class="fqe-field">
          <label>EdgeOne 服务地址</label>
          <input class="fqe-input" id="fqe-cfg-base" value="${escapeHtml(settings.apiBase)}" placeholder="https://fq.smallyoung.cn"/>
        </div>
        <div class="fqe-field">
          <label>API Key（可选，仅在后端配置了 FQ_API_KEY 时填写）</label>
          <input class="fqe-input" id="fqe-cfg-key" type="password" value="${escapeHtml(settings.apiKey)}" placeholder="留空表示公开访问"/>
        </div>
        <div class="fqe-grid-2">
          <div class="fqe-field">
            <label>默认下载格式</label>
            <select class="fqe-select" id="fqe-cfg-fmt">
              <option value="txt" ${settings.downloadFormat === "txt" ? "selected" : ""}>TXT 纯文本</option>
              <option value="epub" ${settings.downloadFormat === "epub" ? "selected" : ""}>EPUB 电子书</option>
            </select>
          </div>
          <div class="fqe-field">
            <label>批量下载间隔（ms）</label>
            <input class="fqe-input" id="fqe-cfg-delay" type="number" min="200" max="10000" value="${settings.batchDelayMs}"/>
          </div>
        </div>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-unlock" ${settings.unlockReader ? "checked" : ""}/> 阅读页自动解锁小说与漫画章节</label>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-font" ${settings.decryptFont ? "checked" : ""}/> 自动解密番茄网页版自定义字体混淆</label>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-copy" ${settings.allowCopy ? "checked" : ""}/> 允许选中并复制阅读页正文</label>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-css" ${settings.loadBookCss ? "checked" : ""}/> 加载并隔离书籍原版排版 CSS</label>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-dl" ${settings.enableDownload ? "checked" : ""}/> 书籍详情页注入一键下载按钮</label>
        <label class="fqe-check-row"><input type="checkbox" id="fqe-cfg-audio" ${settings.enableAudiobook ? "checked" : ""}/> 阅读页工具栏注入 AI 听书按钮</label>

        <div class="fqe-btn-row" style="justify-content:flex-start;">
          <button type="button" class="fqe-btn" id="fqe-btn-health">检测服务连通性</button>
          <button type="button" class="fqe-btn" id="fqe-btn-refresh-dev">重置后端设备</button>
        </div>
        <div class="fqe-diag-box" id="fqe-diag-out" style="display:none;"></div>

        <div class="fqe-btn-row">
          <button type="button" class="fqe-btn" id="fqe-btn-cancel">关闭</button>
          <button type="button" class="fqe-btn fqe-btn-primary" id="fqe-btn-save">保存设置</button>
        </div>
      </div>
    `;
    document.body.appendChild(mask);

    const close = () => mask.remove();
    const diagEl = mask.querySelector("#fqe-diag-out");
    const showDiag = (text) => {
      diagEl.style.display = "block";
      diagEl.textContent = text;
    };

    const collectForm = () => ({
      apiBase: mask.querySelector("#fqe-cfg-base").value,
      apiKey: mask.querySelector("#fqe-cfg-key").value.trim(),
      downloadFormat: mask.querySelector("#fqe-cfg-fmt").value,
      batchDelayMs: mask.querySelector("#fqe-cfg-delay").value,
      unlockReader: mask.querySelector("#fqe-cfg-unlock").checked,
      decryptFont: mask.querySelector("#fqe-cfg-font").checked,
      allowCopy: mask.querySelector("#fqe-cfg-copy").checked,
      loadBookCss: mask.querySelector("#fqe-cfg-css").checked,
      enableDownload: mask.querySelector("#fqe-cfg-dl").checked,
      enableAudiobook: mask.querySelector("#fqe-cfg-audio").checked,
    });

    mask.querySelector(".fqe-close-btn").addEventListener("click", close);
    mask.querySelector("#fqe-btn-cancel").addEventListener("click", close);
    mask.addEventListener("click", (e) => {
      if (e.target === mask) close();
    });

    mask.querySelector("#fqe-btn-save").addEventListener("click", () => {
      saveSettings(collectForm());
      showToast("设置已保存");
      close();
      if (isReaderPath()) void unlockCurrentChapter();
      if (isBookPagePath()) void initBookPageHook();
    });

    mask.querySelector("#fqe-btn-health").addEventListener("click", async () => {
      saveSettings(collectForm());
      showDiag("正在检测 EdgeOne 服务状态...");
      try {
        const [health, dev] = await Promise.all([
          requestEdge("/api/health"),
          requestEdge("/api/device/info", { params: { init: 1 } }).catch(() => null),
        ]);
        const d = dev || health.device || {};
        showDiag(
          [
            `服务状态: ${health.status || "ok"}`,
            `服务地址: ${settings.apiBase}`,
            `设备 ID : ${d.device_id || d.device_id_masked || "未初始化"}`,
            `设备机型: ${d.device_brand || ""} ${d.device_type || "-"}`.trim(),
            `密钥版本: ${d.keyver ?? "-"} (has_key=${Boolean(d.has_key)})`,
            `KV 存储 : ${d.kv_enabled ? "已启用" : "内存模式"}`,
          ].join("\n")
        );
      } catch (err) {
        showDiag(`检测失败：${err.message || err}`);
      }
    });

    mask.querySelector("#fqe-btn-refresh-dev").addEventListener("click", async () => {
      saveSettings(collectForm());
      showDiag("正在请求后端重新注册虚拟设备...");
      try {
        const dev = await requestEdge("/api/device/refresh", { method: "POST" });
        showDiag(
          [
            `刷新成功 ✅`,
            `新设备ID: ${dev.device_id || "-"}`,
            `新机型  : ${dev.device_brand || ""} ${dev.device_type || "-"}`.trim(),
            `密钥版本: ${dev.keyver ?? "-"}`,
          ].join("\n")
        );
      } catch (err) {
        showDiag(`刷新失败：${err.message || err}`);
      }
    });
  }

  // ========================== SPA Navigation & Lifecycle ==========================

  let lastPath = "";

  async function onRouteReady() {
    const path = window.location.pathname;
    if (path === lastPath) return;
    lastPath = path;

    if (!isReaderPath(path) && audioState.open) {
      closeAudioPanel();
    }

    if (isReaderPath(path)) {
      watchCatalogDrawer();
      void unlockCurrentChapter();
      void waitForElement("div.reader-toolbar", 8000)
        .then(() => {
          if (isReaderPath()) injectReaderToolbarButtons();
        })
        .catch(() => {});
    }

    if (isBookPagePath(path)) {
      void initBookPageHook();
    } else {
      teardownBookPageDownloadButton();
    }

    scanAndDecryptFonts(document);
  }

  function hookHistoryNavigation() {
    const win = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    for (const method of ["pushState", "replaceState"]) {
      const orig = win.history[method];
      if (typeof orig !== "function") continue;
      win.history[method] = function (...args) {
        const ret = orig.apply(this, args);
        setTimeout(() => void onRouteReady(), 60);
        return ret;
      };
    }
    win.addEventListener("popstate", () => setTimeout(() => void onRouteReady(), 60));
  }

  function registerMenu() {
    if (typeof GM_registerMenuCommand !== "function") return;
    GM_registerMenuCommand("⚙ 打开 EdgeOne 助手设置", () => openSettingsModal());
    GM_registerMenuCommand("🔄 重新解锁当前章节", () => {
      if (isReaderPath()) void unlockCurrentChapter();
      else showToast("当前不在阅读页");
    });
    GM_registerMenuCommand("📥 下载当前书籍", () => {
      const bookId = isBookPagePath() ? getBookPageId() : currentBook?.book_id || "";
      if (bookId) openDownloadModal(bookId);
      else showToast("请先进入书籍详情页或阅读页");
    });
  }

  async function bootstrap() {
    hookHistoryNavigation();
    initFontObserver();
    registerMenu();
    await injectBaseStyles();

    const startRoute = () => void onRouteReady();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startRoute, { once: true });
    } else {
      startRoute();
    }
  }

  void bootstrap();
})();

// Text formatting, HTML-to-plaintext extraction, CSS scoping, and metadata helpers.
// Zero external dependencies (replaces moment.js & DOMParser for Edge runtime).

const FEEDBACK_HINT = /，如有任何疑问，请通过[“"]?我的-意见反馈[”"]?告知我们/;

export function formatDateTime(epochMs) {
  const ms = Number(epochMs);
  if (!Number.isFinite(ms) || ms <= 0) return "";
  // Format in Asia/Shanghai (UTC+8) as YYYY-MM-DD HH:mm:ss
  const d = new Date(ms + 8 * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ` +
    `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
  );
}

export function mappingCreationStatus(status) {
  switch (String(status ?? "")) {
    case "0":
      return "完结";
    case "1":
      return "连载";
    case "4":
      return "断更";
    default:
      return "未知";
  }
}

export function parseJsonField(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw !== "string") return raw ?? fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed == null ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function hdCover(url) {
  if (!url) return "";
  if (url.includes("novel-pic-r")) return url;
  let u = url;
  if (u.startsWith("https://")) u = u.substring(8);
  else if (u.startsWith("http://")) u = u.substring(7);
  const parts = u.split("/");
  parts[0] = "https://p6-novel.byteimg.com/origin";
  return parts
    .map((part) => (part.includes("?") || part.includes("~") ? part.split("~")[0] : part))
    .join("/");
}

export function extractBookMeta(raw) {
  const categories = parseJsonField(raw?.category_v2, [])
    .map((item) => String(item?.Name ?? ""))
    .filter(Boolean);
  return {
    book_id: String(raw?.book_id ?? ""),
    title: String(raw?.book_name || raw?.original_book_name || ""),
    author: String(raw?.author ?? ""),
    categories: categories.length ? categories : [String(raw?.category ?? "")].filter(Boolean),
    roles: parseJsonField(raw?.roles, []).map(String).filter(Boolean),
    summary: String(raw?.abstract ?? ""),
    copyright: String(raw?.copyright_info ?? "").replace(FEEDBACK_HINT, ""),
    cover_url: String(raw?.thumb_url ?? ""),
    hd_cover_url: hdCover(String(raw?.thumb_url ?? "")),
    word_number: Number(raw?.word_number) || 0,
    creation_status: String(raw?.creation_status ?? ""),
    status: mappingCreationStatus(raw?.creation_status),
    score: Number(raw?.score) > 0 ? String(raw.score) : "",
    read_count: Number(raw?.read_count) || 0,
    chapter_count: Number(raw?.serial_count) || 0,
    last_chapter_title: String(raw?.last_chapter_title ?? ""),
    update_time: formatDateTime((Number(raw?.last_chapter_first_pass_time) || 0) * 1000),
  };
}

// ----------------------------- HTML -> Plain Text -----------------------------

const HTML_ENTITIES = {
  "&nbsp;": " ",
  "&lt;": "<",
  "&gt;": ">",
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&mdash;": "—",
  "&ndash;": "–",
  "&hellip;": "…",
  "&ldquo;": "“",
  "&rdquo;": "”",
  "&lsquo;": "‘",
  "&rsquo;": "’",
};

export function decodeHtmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/&(?:nbsp|lt|gt|amp|quot|#39|apos|mdash|ndash|hellip|ldquo|rdquo|lsquo|rsquo);/g, (m) => HTML_ENTITIES[m] || m)
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hexStr) => {
      const code = parseInt(hexStr, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    });
}

export function htmlToPlainText(html, title = "") {
  if (typeof html !== "string" || !html) return "";

  // Extract <article> if present, otherwise <body>, otherwise full string
  let src = html;
  const articleMatch = src.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  if (articleMatch) {
    src = articleMatch[1];
  } else {
    const bodyMatch = src.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) src = bodyMatch[1];
  }

  // Remove style/script/head/link blocks
  src = src
    .replace(/<(script|style|head)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<link\b[^>]*>/gi, "");

  // Convert block tags and <br> into newlines
  src = src
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|section|aside|tr|header)>/gi, "\n")
    .replace(/<(p|div|h[1-6]|li|blockquote|section|aside|tr|header)\b[^>]*>/gi, "\n");

  // Strip remaining HTML tags
  const rawText = decodeHtmlEntities(src.replace(/<[^>]+>/g, ""));

  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.replace(/\u3000+/g, " ").trim())
    .filter(Boolean);

  // Strip duplicate leading title line if present
  if (title && lines.length > 1) {
    const normTitle = title.replace(/\s+/g, "");
    const first = lines[0].replace(/\s+/g, "");
    if (first === normTitle || first.includes(normTitle)) {
      lines.shift();
    }
  }

  return lines.join("\n\n");
}

// ----------------------------- Book CSS Scoping -----------------------------

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

function readBlock(src, start) {
  let depth = 1;
  let i = start;
  while (i < src.length && depth > 0) {
    const c = src[i];
    if (c === "{") depth++;
    else if (c === "}") depth--;
    if (depth === 0) break;
    i++;
  }
  return { text: src.slice(start, i), end: Math.min(i + 1, src.length) };
}

function scopeSelector(selector, scope) {
  const s = selector.trim();
  if (!s) return "";
  const where = `:where(${scope})`;
  if (/^(body|html|:root)$/i.test(s)) return where;
  const m = s.match(/^(body|html)\b([\s\S]*)$/i);
  if (m) return `${where}${m[2]}`;
  return `${where} ${s}`;
}

function stripRootDecls(body) {
  return body
    .split(";")
    .filter((decl) => !/^\s*(color|background|background-color|font-size)\s*:/i.test(decl))
    .join(";");
}

export function scopeCss(css, scope) {
  const src = stripComments(css);
  let out = "";
  let buf = "";
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "{") {
      const prelude = buf.trim();
      buf = "";
      i++;
      if (prelude.startsWith("@")) {
        const inner = readBlock(src, i);
        if (/^@(media|supports|document)\b/i.test(prelude)) {
          out += `${prelude}{${scopeCss(inner.text, scope)}}`;
        } else {
          out += `${prelude}{${inner.text}}`;
        }
        i = inner.end;
        continue;
      }
      const inner = readBlock(src, i);
      const selectors = prelude
        .split(",")
        .map((s) => scopeSelector(s, scope))
        .filter(Boolean);
      const isRoot = selectors.length === 1 && selectors[0] === `:where(${scope})`;
      const declarations = isRoot ? stripRootDecls(inner.text) : inner.text;
      if (selectors.length && declarations.trim()) {
        out += `${selectors.join(",")}{${declarations}}`;
      }
      i = inner.end;
      continue;
    }
    if (ch === ";" && buf.trim().startsWith("@")) {
      buf = "";
      i++;
      continue;
    }
    buf += ch;
    i++;
  }
  return out;
}

export function parseCssMap(cssMap) {
  if (!cssMap) return {};
  if (typeof cssMap === "object") return cssMap;
  try {
    const parsed = JSON.parse(cssMap);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

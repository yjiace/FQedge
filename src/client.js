// Fanqie Novel upstream API client ported from 番茄小说助手.js
// Runs purely on Web Fetch + Web Crypto APIs (EdgeOne compatible).

import {
  buildHlsSegment,
  decryptCencMp4InPlace,
  inspectMp4MoovEnd,
  parseMp4ForHls,
  renderHlsPlaylist,
} from "./cenc.js";
import {
  decryptChapter,
  decryptComicImage,
  decryptSpadeA,
  sniffImageMime,
} from "./crypto.js";
import {
  APP_BASE_URL,
  APP_USER_AGENT,
  WEB_BASE_URL,
  buildAppQuery,
  getSharedDeviceManager,
} from "./device.js";
import { decryptFontText } from "./font.js";
import { HongguoClient } from "./hongguo.js";
import { signRequest } from "./sign.js";
import {
  extractBookMeta,
  formatDateTime,
  hdCover,
  htmlToPlainText,
  mappingCreationStatus,
  parseCssMap,
  scopeCss,
} from "./text.js";

const MEDIA_HLS_MEM_CACHE = new Map();
const MAX_MEDIA_CACHE_ENTRIES = 32;

function memCacheGet(key) {
  const entry = MEDIA_HLS_MEM_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    MEDIA_HLS_MEM_CACHE.delete(key);
    return null;
  }
  return entry.value;
}

function memCacheSet(key, value, ttlMs = 600_000) {
  if (MEDIA_HLS_MEM_CACHE.size >= MAX_MEDIA_CACHE_ENTRIES) {
    const firstKey = MEDIA_HLS_MEM_CACHE.keys().next().value;
    if (firstKey !== undefined) MEDIA_HLS_MEM_CACHE.delete(firstKey);
  }
  MEDIA_HLS_MEM_CACHE.set(key, { value, expiresAt: Date.now() + ttlMs });
}

function concatUint8(...arrs) {
  const total = arrs.reduce((s, a) => s + a.byteLength, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrs) {
    out.set(a, off);
    off += a.byteLength;
  }
  return out;
}

const BOOK_TAB_TYPE = 1;
const RESULT_SHOW_TYPE = 110;
const RENDERABLE_TABS = new Set([1, 2, 3, 5, 8, 11, 19]);
const CSS_CDN_PREFIX = "https://p3-novel.byteimg.com/origin/";
const WEB_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const ALLOWED_IMAGE_DOMAINS = [
  "byteimg.com",
  "fqnovelpic.com",
  "bytecdn.cn",
  "fanqienovel.com",
  "snssdk.com",
];

const CATEGORY_FILTERS_META = {
  app: {
    category_labels: [
      { value: "all", name: "全部" },
      { value: "主题", name: "主题" },
      { value: "角色", name: "角色" },
      { value: "情节", name: "情节" },
      { value: "主分类", name: "主分类" },
    ],
    status: [
      { value: "all", name: "全部" },
      { value: "0", name: "已完结" },
      { value: "1", name: "连载中" },
      { value: "3", name: "今日更新" },
    ],
    word_count: [
      { value: "all", name: "不限" },
      { value: "lt30", name: "30万以内" },
      { value: "gt30", name: "30万以上" },
      { value: "gt50", name: "50万以上" },
      { value: "gt100", name: "100万以上" },
      { value: "gt200", name: "200万以上" },
      { value: "gt300", name: "300万以上" },
    ],
    sort: [
      { value: "default", name: "综合" },
      { value: "hot", name: "热门" },
      { value: "new", name: "最新" },
      { value: "score", name: "评分" },
    ],
    types: [
      { value: "novel", name: "小说", genre_type: "0" },
      { value: "audio", name: "听书", genre_type: "1" },
      { value: "comic", name: "漫画", genre_type: "110" },
      { value: "drama", name: "短剧", genre_type: "130" },
      { value: "publish", name: "出版", genre_type: "160" },
    ],
  },
  web: {
    category_labels: [
      { value: "all", name: "全部" },
      { value: "主分类", name: "主分类" },
      { value: "主题", name: "主题" },
      { value: "角色", name: "角色" },
      { value: "情节", name: "情节" },
    ],
    status: [
      { value: "all", name: "全部" },
      { value: "0", name: "已完结" },
      { value: "1", name: "连载中" },
    ],
    word_count: [
      { value: "all", name: "不限" },
      { value: "lt30", name: "30万以下" },
      { value: "30-50", name: "30-50万" },
      { value: "50-100", name: "50-100万" },
      { value: "100-200", name: "100-200万" },
      { value: "gt200", name: "200万以上" },
    ],
    sort: [
      { value: "hot", name: "最热" },
      { value: "new", name: "最新" },
      { value: "word", name: "字数" },
    ],
  },
};

const APP_DIM_LABELS = {
  "1048576": "主题",
  "3145728": "角色",
  "2097152": "情节",
};

const WEB_LIBRARY_FONT_ID = "fKts9tCXDjS49UhH";

function parseChineseCount(text) {
  if (typeof text === "number") return Number.isFinite(text) ? text : 0;
  const s = String(text ?? "").trim();
  if (!s) return 0;
  const m = s.match(/([\d.]+)\s*([万方亿])?/);
  if (!m) return 0;
  const n = Number(m[1]);
  if (!Number.isFinite(n)) return 0;
  if (m[2] === "亿") return Math.round(n * 1e8);
  if (m[2] === "万" || m[2] === "方") return Math.round(n * 1e4);
  return Math.round(n);
}

function normalizeCategoryStatus(raw) {
  const s = String(raw ?? "").trim().toLowerCase();
  if (!s || s === "all" || s === "-1" || s === "2" || s === "9" || s === "全部") {
    return { canonical: "all", appValue: "2", webValue: "-1" };
  }
  if (s === "0" || s === "end" || s === "completed" || s === "已完结" || s === "完结") {
    return { canonical: "0", appValue: "0", webValue: "0" };
  }
  if (s === "1" || s === "ongoing" || s === "serial" || s === "连载" || s === "连载中" || s === "未完结") {
    return { canonical: "1", appValue: "1", webValue: "1" };
  }
  if (s === "3" || s === "today" || s === "今日更新") {
    return { canonical: "3", appValue: "3", webValue: "1" };
  }
  return { canonical: "all", appValue: "2", webValue: "-1" };
}

function normalizeCategoryWordCount(raw, sourceMode = "app") {
  const s = String(raw ?? "").trim().toLowerCase();
  if (!s || s === "all" || s === "-1" || s === "9" || s === "0" || s === "不限" || s === "全部") {
    return {
      canonical: s === "0" && sourceMode === "web" ? "lt30" : "all",
      appValue: s === "0" && sourceMode === "web" ? "4" : "0",
      webValue: s === "0" && sourceMode === "web" ? "0" : "-1",
      minWords: 0,
      maxWords: s === "0" && sourceMode === "web" ? 300000 : Infinity,
      exactUpstream: true,
      webOnly: s === "0" && sourceMode === "web",
    };
  }
  // App 6-tier word count filters: 30万以内, 30万以上, 50万以上, 100万以上, 200万以上, 300万以上
  if (s === "lt30" || s === "0-30" || s === "30万以内" || s === "30万以下" || s === "4") {
    return {
      canonical: "lt30",
      appValue: "4",
      webValue: "0",
      minWords: 0,
      maxWords: 300000,
      exactUpstream: true,
      webOnly: false,
    };
  }
  if (s === "gt30" || s === "30+" || s === "30万以上") {
    return {
      canonical: "gt30",
      appValue: "0",
      webValue: "-1",
      minWords: 300000,
      maxWords: Infinity,
      exactUpstream: false,
      webOnly: false,
    };
  }
  if (s === "gt50" || s === "50+" || s === "50万以上") {
    return {
      canonical: "gt50",
      appValue: "0",
      webValue: "-1",
      minWords: 500000,
      maxWords: Infinity,
      exactUpstream: false,
      webOnly: false,
    };
  }
  if (s === "gt100" || s === "100+" || s === "100万以上") {
    return {
      canonical: "gt100",
      appValue: "0",
      webValue: "-1",
      minWords: 1000000,
      maxWords: Infinity,
      exactUpstream: false,
      webOnly: false,
    };
  }
  if (s === "gt200" || s === "200+" || s === "200万以上") {
    return {
      canonical: "gt200",
      appValue: "0",
      webValue: "4",
      minWords: 2000000,
      maxWords: Infinity,
      exactUpstream: false,
      webOnly: false,
    };
  }
  if (s === "gt300" || s === "300+" || s === "300万以上" || s === "3") {
    return {
      canonical: "gt300",
      appValue: "3",
      webValue: "4",
      minWords: 3000000,
      maxWords: Infinity,
      exactUpstream: true,
      webOnly: false,
    };
  }
  // Legacy App & Web range aliases
  if (s === "lt100" || s === "0-100" || s === "100万以下" || s === "100万字以下" || s === "1") {
    if (sourceMode === "web" && s === "1") {
      return { canonical: "30-50", appValue: "5", webValue: "1", minWords: 300000, maxWords: 500000, exactUpstream: false, webOnly: true };
    }
    return { canonical: "lt100", appValue: "1", webValue: "-1", minWords: 0, maxWords: 1000000, exactUpstream: true, webOnly: false };
  }
  if (s === "100-300" || s === "100-300万" || s === "100万-300万" || s === "2") {
    if (sourceMode === "web" && s === "2") {
      return { canonical: "50-100", appValue: "5", webValue: "2", minWords: 500000, maxWords: 1000000, exactUpstream: false, webOnly: true };
    }
    return { canonical: "100-300", appValue: "2", webValue: "-1", minWords: 1000000, maxWords: 3000000, exactUpstream: true, webOnly: false };
  }
  if (s === "30-50" || s === "30-50万") {
    return { canonical: "30-50", appValue: "5", webValue: "1", minWords: 300000, maxWords: 500000, exactUpstream: false, webOnly: true };
  }
  if (s === "50-100" || s === "50-100万") {
    return { canonical: "50-100", appValue: "5", webValue: "2", minWords: 500000, maxWords: 1000000, exactUpstream: false, webOnly: true };
  }
  if (s === "100-200" || s === "100-200万") {
    return { canonical: "100-200", appValue: "2", webValue: "3", minWords: 1000000, maxWords: 2000000, exactUpstream: false, webOnly: true };
  }
  return { canonical: "all", appValue: "0", webValue: "-1", minWords: 0, maxWords: Infinity, exactUpstream: true, webOnly: false };
}

function normalizeCategorySort(raw) {
  const s = String(raw ?? "").trim().toLowerCase();
  if (s === "hot" || s === "24" || s === "热门" || s === "最热") {
    return { canonical: "hot", appValue: "24", webValue: "0" };
  }
  if (s === "new" || s === "76" || s === "最新") {
    return { canonical: "new", appValue: "76", webValue: "1" };
  }
  if (s === "score" || s === "12" || s === "评分" || s === "高分") {
    return { canonical: "score", appValue: "12", webValue: "0" };
  }
  if (s === "word" || s === "字数" || s === "字数优先") {
    return { canonical: "word", appValue: "0", webValue: "2" };
  }
  return { canonical: "default", appValue: "0", webValue: "0" };
}

function resolveMediaType(raw, fallbackType = "") {
  if (!raw || typeof raw !== "object") return fallbackType || "novel";
  const genre = String(raw.genre ?? "");
  const bt = String(raw.book_type ?? "");
  if (
    raw.series_id ||
    raw.episode_cnt ||
    genre === "205" ||
    bt === "3" ||
    Number(raw.drama_chapter_number) > 0 ||
    String(raw.app_record_number || "").includes("短剧")
  ) {
    return "drama";
  }
  if (genre === "4" || bt === "1") return "audio";
  if (genre === "1" || bt === "2" || bt === "8") return "comic";
  if (genre === "6") return "publish";
  return fallbackType || "novel";
}

function resolveSearchTabType(rawTab, rawType) {
  const t = String(rawType || "").trim().toLowerCase();
  const typeMap = {
    all: 1,
    comprehensive: 1,
    audio: 2,
    listen: 2,
    book: 3,
    novel: 3,
    fulltext: 5,
    comic: 8,
    manga: 8,
    drama: 11,
    video: 11,
    short_drama: 11,
    manju: 19,
  };
  if (t && typeMap[t]) return typeMap[t];
  const n = parseInt(String(rawTab || "1"), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function resolveCategoryGenreType(rawType = "", rawGenreType = "", cleanGender = 1) {
  const t = String(rawType || "").trim().toLowerCase();
  const gt = String(rawGenreType || "").trim();
  if (t === "drama" || t === "video" || t === "short_drama" || gt === "130") {
    return { type: "drama", genreType: "130", gender: cleanGender };
  }
  if (t === "audio" || t === "listen" || gt === "1") {
    return { type: "audio", genreType: "1", gender: 2 };
  }
  if (t === "comic" || t === "manga" || gt === "110") {
    return { type: "comic", genreType: "110", gender: cleanGender };
  }
  if (t === "publish" || gt === "160") {
    return { type: "publish", genreType: "160", gender: 2 };
  }
  if (gt && /^\d+$/.test(gt)) {
    return { type: t || "custom", genreType: gt, gender: cleanGender };
  }
  return { type: "novel", genreType: "0", gender: cleanGender };
}

function normalizeVideoItem(raw, fallbackCategory = "", cell = null) {
  const seriesId = String(raw?.series_id || cell?.book_id || raw?.vid || "");
  if (!seriesId || seriesId === "0") return null;
  const subParts = String(raw?.sub_title || "").split("·");
  const cat =
    String(raw?.sub_title_list?.[0]?.content || "") ||
    (subParts[0] && !/集|热度|万/.test(subParts[0]) ? subParts[0] : "") ||
    fallbackCategory ||
    "短剧";
  const cover = String(raw?.cover || "");
  const epCount = num(raw?.episode_cnt);
  return {
    book_id: seriesId,
    series_id: seriesId,
    vid: String(raw?.vid || ""),
    title: String(raw?.title || ""),
    author: String(raw?.copyright || "番茄短剧"),
    cover_url: cover,
    hd_cover_url: cover,
    summary: String(raw?.video_desc || ""),
    creation_status: "0",
    status: epCount > 0 ? `短剧·全${epCount}集` : "短剧",
    word_count: epCount,
    episode_cnt: epCount,
    duration: num(raw?.duration),
    play_cnt: num(raw?.play_cnt),
    read_count: num(raw?.play_cnt),
    score: num(raw?.score) > 0 ? String(raw.score) : "",
    category: cat,
    sub_info: String(raw?.sub_title || raw?.rec_text || ""),
    chapter_count: epCount,
    media_type: "drama",
    highlight_title: sanitizeHighlight(cell?.search_high_light?.title?.rich_text),
  };
}

function normalizeAppCategoryBook(raw, fallbackCategory = "", fallbackGender = "", fallbackType = "") {
  const bookId = String(raw?.book_id ?? "");
  if (!bookId || bookId === "0") return null;
  const thumb = String(raw.thumb_url || "");
  const hd = raw.thumb_uri ? `https://p6-novel.byteimg.com/origin/${raw.thumb_uri}` : hdCover(thumb);
  const lastTs = num(raw.last_chapter_first_pass_time || raw.last_publish_time);
  return {
    book_id: bookId,
    title: String(raw.book_name || raw.original_book_name || ""),
    author: String(raw.author || ""),
    cover_url: thumb || hd,
    hd_cover_url: hd || thumb,
    summary: String(raw.abstract || ""),
    creation_status: String(raw.creation_status ?? ""),
    status: mappingCreationStatus(raw.creation_status),
    gender: String(raw.gender ?? fallbackGender ?? ""),
    word_count: num(raw.word_number),
    read_count: num(raw.read_count),
    score: num(raw.score) > 0 ? String(raw.score) : "",
    category: String(raw.category || fallbackCategory || ""),
    sub_info: String(raw.sub_info || ""),
    chapter_count: num(raw.serial_count),
    last_chapter_title: String(raw.last_chapter_title || ""),
    update_time: lastTs > 0 ? formatDateTime(lastTs * 1000) : "",
    genre: raw.genre != null ? String(raw.genre) : undefined,
    media_type: resolveMediaType(raw, fallbackType),
  };
}

function normalizeWebLibraryBook(raw, fallbackCategory = "", fallbackGender = "") {
  const bookId = String(raw?.book_id ?? "");
  if (!bookId || bookId === "0") return null;
  const dec = (val) => decryptFontText(String(val ?? ""), WEB_LIBRARY_FONT_ID);
  const thumb = String(raw.thumb_url || "");
  const hd = raw.thumb_uri ? `https://p6-novel.byteimg.com/origin/${raw.thumb_uri}` : hdCover(thumb);
  const wordText = dec(raw.word_count);
  const readText = dec(raw.read_count);
  const lastTs = num(raw.last_chapter_time);
  return {
    book_id: bookId,
    title: dec(raw.book_name),
    author: dec(raw.author),
    cover_url: thumb || hd,
    hd_cover_url: hd || thumb,
    summary: dec(raw.abstract),
    creation_status: String(raw.creation_status ?? ""),
    status: mappingCreationStatus(raw.creation_status),
    gender: String(raw.gender ?? fallbackGender ?? ""),
    word_count: parseChineseCount(wordText),
    read_count: parseChineseCount(readText),
    score: num(raw.score) > 0 ? String(raw.score) : "",
    category: String(raw.category || fallbackCategory || ""),
    sub_info: readText.replace(/方/g, "万"),
    chapter_count: num(raw.serial_count),
    last_chapter_title: String(raw.last_chapter_title || ""),
    update_time: lastTs > 0 ? formatDateTime(lastTs * 1000) : "",
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function bool(v) {
  if (typeof v === "string") return v !== "" && v !== "0" && v !== "false";
  return Boolean(v);
}

function sanitizeHighlight(html) {
  if (typeof html !== "string" || !html) return undefined;
  return html.replace(/<(?!\/?em\s*\/?>)[^>]*>/gi, "");
}

function normalizeSearchBook(raw, cell) {
  const bookId = String(raw?.book_id ?? "");
  if (!bookId || bookId === "0") return null;
  const hl = cell?.search_high_light;
  return {
    book_id: bookId,
    title: raw.book_name || raw.original_book_name || "",
    author: raw.author || "",
    cover_url: raw.thumb_url || raw.audio_thumb_url_hd || "",
    summary: raw.abstract || "",
    creation_status: String(raw.creation_status ?? ""),
    status: mappingCreationStatus(raw.creation_status),
    word_count: num(raw.word_number),
    sub_info: String(raw.sub_info ?? ""),
    read_count: num(raw.read_count),
    score: num(raw.score) > 0 ? String(raw.score) : "",
    category: raw.category || "",
    chapter_count: num(raw.serial_count),
    last_chapter_title: raw.last_chapter_title || "",
    last_publish_time: num(raw.last_publish_time) * 1000,
    update_time: formatDateTime(num(raw.last_publish_time) * 1000),
    highlight_title: sanitizeHighlight(hl?.title?.rich_text),
    genre: raw.genre != null ? String(raw.genre) : undefined,
    media_type: resolveMediaType(raw),
  };
}

function collectBooks(cells) {
  const books = [];
  const seen = new Set();
  const take = (cell) => {
    for (const raw of cell?.book_data ?? []) {
      const book = normalizeSearchBook(raw, cell);
      if (!book || seen.has(book.book_id)) continue;
      seen.add(book.book_id);
      books.push(book);
    }
    for (const rawVideo of cell?.video_data ?? []) {
      const drama = normalizeVideoItem(rawVideo, "", cell);
      if (!drama || seen.has(drama.book_id)) continue;
      seen.add(drama.book_id);
      books.push(drama);
    }
  };
  const results = cells.filter((c) => {
    const st = Number(c?.show_type);
    return st === RESULT_SHOW_TYPE || st === 334 || st === 369 || st === 405 || st === 412;
  });
  if (results.length) {
    results.forEach(take);
    return books;
  }
  cells
    .filter((c) => (Array.isArray(c?.book_data) && c.book_data.length) || (Array.isArray(c?.video_data) && c.video_data.length))
    .forEach(take);
  return books;
}

function collectTabs(tabs) {
  return tabs
    .map((t) => ({
      tab_type: num(t?.tab_type),
      tab_name: String(t?.title ?? ""),
      has_selector: Array.isArray(t?.selector?.rows) && t.selector.rows.length > 0,
    }))
    .filter((t) => t.tab_type > 0 && t.tab_name && RENDERABLE_TABS.has(t.tab_type));
}

function collectSelectorRows(tabs) {
  const rows = tabs.find((t) => Array.isArray(t?.selector?.rows))?.selector?.rows;
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => ({
      name: String(row?.row_name ?? ""),
      items: (Array.isArray(row?.items) ? row.items : [])
        .map((item) => ({
          id: String(item?.selector_item_id ?? ""),
          name: String(item?.show_name ?? ""),
          default: Boolean(item?.is_default_selected),
        }))
        .filter((item) => item.id && item.name),
    }))
    .filter((row) => row.name && row.items.length > 0);
}

function collectWords(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((t) => ({
      word: String(t?.tag_title ?? ""),
      tag: t?.tag_attached ? String(t.tag_attached) : undefined,
      label: t?.label ? String(t.label) : undefined,
    }))
    .filter((w) => w.word);
}

function collectSugBooks(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((b) => ({
      book_id: String(b?.book_id ?? ""),
      title: String(b?.book_name ?? ""),
      cover_url: String(b?.thumb_url ?? ""),
      author: b?.author ? String(b.author) : undefined,
      desc: b?.sub_info ? String(b.sub_info) : undefined,
    }))
    .filter((b) => b.book_id && b.title);
}

function pushSection(out, title, words, books) {
  if (!words.length && !books.length) return;
  out.push({
    title: title || (words.length ? "热搜" : "推荐"),
    kind: words.length ? "hotword" : "book",
    words,
    books,
  });
}

export function isAllowedImageUrl(urlStr) {
  let parsed;
  try {
    parsed = new URL(urlStr);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
  const host = parsed.hostname.toLowerCase();
  return ALLOWED_IMAGE_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`));
}

export class FanqieClient {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis), deviceManager) {
    this.env = env;
    this.fetch = fetchImpl;
    this.deviceManager = deviceManager || getSharedDeviceManager(env, fetchImpl);
    this.hongguo = new HongguoClient(this.deviceManager?.kv || null, fetchImpl);
  }

  async _appRequestWithSlot(slot, path, query, extraHeaders = {}) {
    const device = slot.device;
    const url = `${APP_BASE_URL}${path}?${buildAppQuery(device, query).toString()}`;
    const signed = await signRequest(url);
    const res = await this.fetch(url, {
      method: "GET",
      headers: {
        ...signed,
        "User-Agent": APP_USER_AGENT,
        ...extraHeaders,
      },
    });
    const text = await res.text();
    return { status: res.status, ok: res.ok, text, url };
  }

  async appGetJson(path, query = {}, extraHeaders = {}, options = {}) {
    // Caller-managed slot (e.g. chapter/batch requests that bind keyInfo to a specific device)
    if (options.slot) {
      const res = await this._appRequestWithSlot(options.slot, path, query, extraHeaders);
      if (!res.text) {
        throw new Error(`上游接口 ${path} 返回空响应 (HTTP ${res.status})`);
      }
      try {
        return JSON.parse(res.text);
      } catch {
        throw new Error(`上游接口 ${path} 返回非 JSON 内容 (HTTP ${res.status})`);
      }
    }

    const maxAttempts = Math.max(1, Math.min(2, options.maxAttempts || 2));
    const triedIds = [];
    let lastError = null;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const slot = await this.deviceManager.acquireSlot({
        excludeIds: triedIds,
        allowFallback: true,
      });
      if (!slot) break;
      try {
        const res = await this._appRequestWithSlot(slot, path, query, extraHeaders);
        if (!res.text) {
          lastError = new Error(`上游接口 ${path} 返回空响应 (HTTP ${res.status})`);
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(slot.device.device_id);
          continue;
        }
        let parsed;
        try {
          parsed = JSON.parse(res.text);
        } catch {
          lastError = new Error(`上游接口 ${path} 返回非 JSON 内容 (HTTP ${res.status})`);
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(slot.device.device_id);
          continue;
        }
        await this.deviceManager.reportSlotSuccess(slot);
        return parsed;
      } finally {
        this.deviceManager.releaseSlot(slot);
      }
    }

    throw lastError || new Error(`上游接口 ${path} 请求失败`);
  }

  async webGetJson(path, query = {}) {
    const slot = await this.deviceManager.acquireSlot({ allowAutoHeal: false, allowFallback: true });
    if (!slot) {
      return this.appGetJson(path, query);
    }
    let res;
    let text;
    try {
      const qs = buildAppQuery(slot.device, query).toString();
      const webUrl = `${WEB_BASE_URL}${path}?${qs}`;
      const signed = await signRequest(webUrl);

      res = await this.fetch(webUrl, {
        method: "GET",
        headers: {
          ...signed,
          "User-Agent": WEB_USER_AGENT,
          Referer: "https://fanqienovel.com/",
        },
      });
      text = await res.text();
    } finally {
      this.deviceManager.releaseSlot(slot);
    }

    // Fallback to reading.snssdk.com if fanqienovel.com fails or returns empty/non-JSON
    if (!res.ok || !text || !text.trim().startsWith("{")) {
      return this.appGetJson(path, query);
    }
    try {
      const parsed = JSON.parse(text);
      await this.deviceManager.reportSlotSuccess(slot);
      return parsed;
    } catch {
      return this.appGetJson(path, query);
    }
  }

  // ----------------------------- Search -----------------------------

  async search({ query, passback = 0, selectedItems = [], tabType = BOOK_TAB_TYPE, type = "", raw = false }) {
    const cleanTabType = resolveSearchTabType(tabType, type);
    const selected =
      cleanTabType === BOOK_TAB_TYPE
        ? (Array.isArray(selectedItems) ? selectedItems : String(selectedItems).split(","))
            .map((s) => s.trim())
            .filter(Boolean)
            .join(",")
        : "";
    const j = await this.webGetJson("/bookapi/search/tab/v", {
      query,
      passback: String(passback),
      selected_items: selected,
      tab_type: String(cleanTabType),
    });
    if (raw) return j;
    if (j?.code !== undefined && j.code !== 0) {
      throw new Error(j.message || `搜索失败(code=${j.code})`);
    }
    const tabs = Array.isArray(j?.search_tabs) ? j.search_tabs : [];
    const current = tabs.find((t) => num(t?.tab_type) === cleanTabType) || tabs[0];
    const cells = Array.isArray(current?.data) ? current.data : [];
    const books = collectBooks(cells);
    return {
      query,
      tab_type: cleanTabType,
      books,
      next_passback: num(current?.passback) || Number(passback) + Math.max(books.length, 1),
      has_more: Boolean(current?.has_more) && books.length > 0,
      tabs: collectTabs(tabs),
      selector_rows: collectSelectorRows(tabs),
    };
  }

  async getSearchLanding({ raw = false } = {}) {
    const j = await this.webGetJson("/bookapi/plan/v", {
      search_source: "1",
      scene: "10",
      new_search_middle_page: "true",
      search_middle_page_version: "2",
      from: "search_input_page",
      tab_name: "store",
      bookstore_tab: "2",
      bookstore_tab_type: "2",
      hot_word_exchange: "false",
      query_history_removed: "false",
      user_is_login: "0",
    });
    if (raw) return j;
    if (j?.code !== undefined && j.code !== 0) {
      throw new Error(j.message || `加载推荐失败(code=${j.code})`);
    }
    const sections = [];
    for (const cell of Array.isArray(j?.data) ? j.data : []) {
      if (Array.isArray(cell?.cell_data)) {
        for (const sub of cell.cell_data) {
          pushSection(
            sections,
            String(sub?.cell_name ?? ""),
            collectWords(sub?.search_tag_data),
            collectSugBooks(sub?.book_data)
          );
        }
        continue;
      }
      pushSection(
        sections,
        String(cell?.cell_name ?? "") || "猜你想搜",
        collectWords(cell?.search_tag_data),
        collectSugBooks(cell?.book_data)
      );
    }
    return sections;
  }

  // ----------------------------- Book Info & Catalog -----------------------------

  async getBookInfo(bookId, { raw = false, withCatalog = false } = {}) {
    const j = await this.appGetJson("/bookapi/detail/v", { book_id: String(bookId) });
    if (raw) return j;
    const bookInfo = j?.data;
    if (!bookInfo) {
      throw new Error(`未找到书籍: ${bookId}`);
    }
    const meta = extractBookMeta(bookInfo);
    meta.media_type = resolveMediaType(bookInfo);
    if (bookInfo.drama_chapter_number) {
      meta.episode_cnt = num(bookInfo.drama_chapter_number);
    }
    if (withCatalog) {
      const catalog = await this.getCatalog(bookId);
      meta.volume_list = catalog.volume_list;
      meta.chapter_list = catalog.chapter_list;
      meta.all_item_ids = catalog.all_item_ids;
    }
    return meta;
  }

  async _getCatalogApp(bookId) {
    const j = await this.appGetJson("/bookapi/directory/all_items/v", { book_id: String(bookId) });
    const items = j?.data?.item_data_list;
    if (j?.code !== 0 || !Array.isArray(items) || items.length === 0) {
      return [null, null, j];
    }
    return [items, items.map((it) => String(it.item_id)), j];
  }

  async _getCatalogWeb(bookId) {
    const url = `https://fanqienovel.com/api/reader/directory/detail?bookId=${encodeURIComponent(bookId)}`;
    const res = await this.fetch(url, {
      headers: {
        "User-Agent": WEB_USER_AGENT,
        Referer: `https://fanqienovel.com/page/${encodeURIComponent(bookId)}`,
      },
    });
    const text = await res.text();
    const rj = JSON.parse(text);
    const d = rj?.data;
    if (!d) return [null, null, rj];
    const allItems = (d.allItemIds || []).map(String);
    const cs = [];
    const vnames = d.volumeNameList || [];
    for (let i = 0; i < vnames.length; i++) {
      const volumeName = vnames[i];
      if (volumeName !== undefined && Array.isArray(d.chapterListWithVolume?.[i])) {
        for (const ch of d.chapterListWithVolume[i]) {
          cs.push({ ...ch, volume_name: ch.volume_name ?? volumeName });
        }
      }
    }
    return [cs, allItems, rj];
  }

  async getCatalog(bookId, { raw = false } = {}) {
    let [catalogRaw, allItemIds, rawResp] = await this._getCatalogApp(bookId);
    if (!catalogRaw || !allItemIds) {
      [catalogRaw, allItemIds, rawResp] = await this._getCatalogWeb(bookId);
    }
    if (raw) return rawResp;
    if (!catalogRaw) {
      throw new Error(`获取目录失败: ${bookId}`);
    }

    const vmap = {};
    const chapters = [];
    for (const item of catalogRaw) {
      const volumeName = item.volume_name ?? "";
      const ts = parseInt(item.first_pass_time || item.firstPassTime || 0, 10) || 0;
      const chapterItem = {
        item_id: String(item.item_id || item.itemId),
        title: item.title || "",
        update_time: formatDateTime(ts * 1000),
        first_pass_time: ts,
        char_count: Number(item.chapter_word_number) || 0,
        volume_title: volumeName,
      };
      chapters.push(chapterItem);
      if (!vmap[volumeName]) {
        vmap[volumeName] = {
          title: volumeName,
          book_id: String(bookId),
          chapter_list: [],
        };
      }
      vmap[volumeName].chapter_list.push(chapterItem);
    }

    return {
      book_id: String(bookId),
      total_chapters: chapters.length,
      volume_list: Object.values(vmap),
      chapter_list: chapters,
      all_item_ids: allItemIds,
    };
  }

  // ----------------------------- Chapter Content -----------------------------

  _formatChapterResult(rawChapter, decryptedContent, format = "raw", origin = "") {
    const isComic = decryptedContent && typeof decryptedContent === "object" && Array.isArray(decryptedContent.picInfos);
    const title = rawChapter?.novel_data?.title || rawChapter?.title || "";

    const out = {
      ...rawChapter,
      content_type: isComic ? "comic" : "novel",
      content: decryptedContent,
    };

    if (isComic) {
      out.comic = {
        encrypt: Boolean(decryptedContent.encrypt),
        encrypt_key: decryptedContent.encrypt_key || "",
        images: decryptedContent.picInfos.map((pic, index) => {
          const proxyPath =
            decryptedContent.encrypt && decryptedContent.encrypt_key
              ? `/api/comic/image?url=${encodeURIComponent(pic.picUrl)}&key=${encodeURIComponent(decryptedContent.encrypt_key)}`
              : pic.picUrl;
          return {
            index,
            url: pic.picUrl,
            decrypted_url: origin && proxyPath.startsWith("/") ? `${origin}${proxyPath}` : proxyPath,
            width: pic.width,
            height: pic.height,
          };
        }),
      };
    } else if (typeof decryptedContent === "string") {
      if (format === "text" || format === "both") {
        out.text = htmlToPlainText(decryptedContent, title);
      }
      if (format === "text") {
        out.content = out.text;
      }
    }

    return out;
  }

  async getChapter(itemId, { format = "raw", origin = "" } = {}) {
    // Keep strictly <= 2 device attempts per invocation so EdgeOne CPU/subrequest limits are never breached
    const maxAttempts = 2;
    const triedIds = [];
    const refreshedKeyIds = new Set();
    let lastError = null;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const slot = await this.deviceManager.acquireSlot({
        excludeIds: triedIds,
        allowFallback: true,
      });
      if (!slot) break;

      const devId = slot.device.device_id;
      try {
        let keyInfo;
        try {
          keyInfo = await this.deviceManager.ensureSlotKeyinfo(slot);
        } catch (err) {
          lastError = err instanceof Error ? err : new Error(String(err));
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        let res = await this._appRequestWithSlot(slot, "/reader/full/v", {
          item_id: String(itemId),
          req_type: "1",
        });

        if (!res.text) {
          lastError = new Error(`上游接口 /reader/full/v 返回空响应 (HTTP ${res.status})`);
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        let resJson;
        try {
          resJson = JSON.parse(res.text);
        } catch {
          lastError = new Error(`上游接口 /reader/full/v 返回非 JSON 内容 (HTTP ${res.status})`);
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        if (resJson?.code !== undefined && Number(resJson.code) !== 0) {
          const upMsg = resJson?.message || resJson?.msg || "";
          lastError = new Error(
            `上游接口 /reader/full/v 返回错误 (code=${resJson.code}${upMsg ? `: ${upMsg}` : ""})`
          );
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        let data = resJson?.data;
        if (!data || typeof data !== "object") {
          lastError = new Error(`上游接口 /reader/full/v 未返回章节数据 (item_id=${itemId})`);
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        if (data.code !== undefined && Number(data.code) !== 0) {
          const chMsg = data.message || data.msg || "";
          lastError = new Error(
            `章节获取失败 (code=${data.code}${chMsg ? `: ${chMsg}` : ""})`
          );
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        const keyMismatch =
          data.content === "Invalid" ||
          (data.key_version !== undefined && Number(data.key_version) !== Number(keyInfo?.keyver));

        if (keyMismatch && !refreshedKeyIds.has(devId)) {
          refreshedKeyIds.add(devId);
          try {
            if (data.content === "Invalid") {
              keyInfo = await this.deviceManager.refreshSlotKey(slot);
            } else {
              keyInfo = await this.deviceManager.ensureSlotKeyinfo(slot, parseInt(data.key_version, 10));
            }
            // Re-fetch once inline on same verified slot with refreshed key
            res = await this._appRequestWithSlot(slot, "/reader/full/v", {
              item_id: String(itemId),
              req_type: "1",
            });
            resJson = res.text ? JSON.parse(res.text) : null;
            data = resJson?.data;
          } catch (err) {
            lastError = err instanceof Error ? err : new Error(String(err));
            await this.deviceManager.reportSlotFailure(slot, lastError.message);
            triedIds.push(devId);
            continue;
          }
        }

        if (!data || !data.content || typeof data.content !== "string" || data.content === "Invalid") {
          lastError = new Error(
            `上游返回空或无效章节密文 (item_id=${itemId}, code=${resJson?.code ?? "-"})`
          );
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
          continue;
        }

        try {
          const activeKey = slot.keyInfo?.key;
          const decrypted = await decryptChapter(data.content, data, activeKey);
          await this.deviceManager.reportSlotSuccess(slot);
          return this._formatChapterResult(data, decrypted, format, origin);
        } catch (err) {
          lastError = err instanceof Error ? err : new Error(String(err));
          if (!refreshedKeyIds.has(devId)) {
            refreshedKeyIds.add(devId);
            try {
              const refreshed = await this.deviceManager.refreshSlotKey(slot);
              const decrypted = await decryptChapter(data.content, data, refreshed?.key);
              await this.deviceManager.reportSlotSuccess(slot);
              return this._formatChapterResult(data, decrypted, format, origin);
            } catch (retryErr) {
              lastError = retryErr instanceof Error ? retryErr : new Error(String(retryErr));
            }
          }
          await this.deviceManager.reportSlotFailure(slot, lastError.message);
          triedIds.push(devId);
        }
      } finally {
        this.deviceManager.releaseSlot(slot);
      }
    }

    throw lastError || new Error(`获取章节正文失败: ${itemId}`);
  }

  async getChapters(itemIds, { bookId = "0", format = "raw", origin = "" } = {}, _retry = 0, _excludeIds = []) {
    const ids = (Array.isArray(itemIds) ? itemIds : String(itemIds).split(","))
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return {};
    if (ids.length > 30) {
      throw new Error("单次批量请求最多支持 30 个 item_id");
    }

    const slot = await this.deviceManager.acquireSlot({
      excludeIds: _excludeIds,
      allowFallback: true,
    });
    if (!slot) {
      throw new Error("批量获取章节失败: 当前无可用设备");
    }

    const devId = slot.device.device_id;
    let retrySameSlot = false;
    let failOverToNextSlot = false;
    let lastError = null;

    try {
      const keyInfo = await this.deviceManager.ensureSlotKeyinfo(slot);
      let resJson;
      try {
        resJson = await this.appGetJson(
          "/reader/batch_full/v",
          {
            item_ids: ids.join(","),
            book_id: String(bookId),
            novel_text_type: "1",
            req_type: "1",
          },
          {},
          { slot }
        );
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        await this.deviceManager.reportSlotFailure(slot, lastError.message);
        if (_retry < 1) {
          failOverToNextSlot = true;
        } else {
          throw lastError;
        }
      }

      if (!failOverToNextSlot) {
        const raw = resJson?.data;
        const entries =
          raw && typeof raw === "object"
            ? Array.isArray(raw)
              ? raw.map((it) => [String(it?.item_id ?? it?.novel_data?.item_id ?? ""), it])
              : Object.entries(raw)
            : [];

        if (entries.length === 0) {
          lastError = new Error(`批量获取章节失败: ${JSON.stringify(resJson).slice(0, 200)}`);
          // Do not penalize a verified slot for batch_full code=110 (batch endpoint has stricter limits than full/v)
          if (!(slot.verified && Number(resJson?.code) === 110)) {
            await this.deviceManager.reportSlotFailure(slot, lastError.message);
          }
          if (_retry < 1) {
            failOverToNextSlot = true;
          } else {
            throw lastError;
          }
        } else {
          const localKeyver = Number(keyInfo?.keyver);
          const expired = entries.filter(([, item]) =>
            item?.code === 0 || item?.code === undefined
              ? item?.content === "Invalid" ||
                (item?.key_version !== undefined && Number(item.key_version) !== localKeyver)
              : false
          );

          if (expired.length > 0 && _retry < 1) {
            await this.deviceManager.refreshSlotKey(slot);
            retrySameSlot = true;
          } else {
            const activeKey = slot.keyInfo?.key;
            const results = {};
            let okCount = 0;
            for (const [id, item] of entries) {
              if (!id) continue;
              if (item?.code !== undefined && item.code !== 0) {
                results[id] = { ...item, item_id: id, error: `code ${item.code}` };
                continue;
              }
              if (!item?.content || item.content === "Invalid") {
                results[id] = { ...item, item_id: id, error: "Invalid content" };
                continue;
              }
              try {
                const decrypted = await decryptChapter(item.content, item, activeKey);
                results[id] = this._formatChapterResult({ ...item, item_id: id }, decrypted, format, origin);
                okCount++;
              } catch (e) {
                results[id] = { ...item, item_id: id, error: String(e?.message || e) };
              }
            }
            if (okCount > 0) {
              await this.deviceManager.reportSlotSuccess(slot);
            } else {
              await this.deviceManager.reportSlotFailure(slot, "批量章节全部解密失败或返回空内容");
            }
            return results;
          }
        }
      }
    } finally {
      this.deviceManager.releaseSlot(slot);
    }

    if (retrySameSlot) {
      await sleep(200);
      return this.getChapters(ids, { bookId, format, origin }, _retry + 1, _excludeIds);
    }
    if (failOverToNextSlot) {
      return this.getChapters(ids, { bookId, format, origin }, _retry + 1, [..._excludeIds, devId]);
    }
    throw lastError || new Error("批量获取章节失败");
  }

  async getChapterInfos(itemIds) {
    const ids = (Array.isArray(itemIds) ? itemIds : String(itemIds).split(","))
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return [];
    if (ids.length > 100) {
      throw new Error("单次最多查询 100 个 item_id");
    }
    const url = `https://novel.snssdk.com/api/novel/book/directory/detail/v/?aid=1319&item_ids=${encodeURIComponent(ids.join(","))}`;
    const res = await this.fetch(url, {
      headers: { "User-Agent": APP_USER_AGENT },
    });
    const raw = await res.json();
    if (!raw || !Array.isArray(raw.data)) {
      throw new Error("获取章节信息失败: 上游返回异常");
    }
    const bookCache = {};
    const results = [];
    for (const item of raw.data) {
      const bookId = String(item.book_id ?? "");
      if (!bookCache[bookId]) {
        bookCache[bookId] = {
          book_id: bookId,
          title: item.book_name || "",
          author: item.author || "",
          cover_url: item.thumb_url || "",
          summary: item.abstract || "",
          status: mappingCreationStatus(item.creation_status),
          update_time: formatDateTime((parseInt(item.last_publish_time, 10) || 0) * 1000),
          word_number: Number(item.word_number) || 0,
        };
      }
      const ts = parseInt(item.first_pass_time || item.firstPassTime || 0, 10) || 0;
      results.push({
        item_id: String(item.item_id || item.itemId),
        title: item.title || "",
        update_time: formatDateTime(ts * 1000),
        first_pass_time: ts,
        char_count: Number(item.chapter_word_number) || 0,
        volume_title: item.volume_name || "",
        book: bookCache[bookId],
      });
    }
    return results;
  }

  // ----------------------------- Audiobook -----------------------------

  async getBookAvailableTones(bookId) {
    const j = await this.appGetJson("/bookapi/audio/toneinfo/", { book_id: String(bookId) });
    const tones = Array.isArray(j?.data?.tts_tones) ? j.data.tts_tones : [];
    return tones.map((t) => ({
      id: t.id,
      name: t.title,
      gender: t.tone_gender,
      icon: t.icon_url,
      description: t.description,
    }));
  }

  async getPlayInfo(itemIds, toneId = "0", { bookId = "" } = {}) {
    const ids = (Array.isArray(itemIds) ? itemIds : String(itemIds).split(","))
      .map((s) => s.trim())
      .filter(Boolean)
      .join(",");
    let activeTone = String(toneId ?? "0");
    let j = await this.appGetJson("/reader/audio/playinfo/", {
      item_ids: ids,
      tone_id: activeTone,
    });
    let list = Array.isArray(j?.data) ? j.data : [];

    // Some books (TTS-only novels vs human-narrated genre=4 books) require an available tone_id.
    if (list.length === 0 && activeTone === "0") {
      if (bookId) {
        try {
          const tones = await this.getBookAvailableTones(bookId);
          if (tones.length > 0) {
            activeTone = String(tones[0].id);
            j = await this.appGetJson("/reader/audio/playinfo/", { item_ids: ids, tone_id: activeTone });
            list = Array.isArray(j?.data) ? j.data : [];
          }
        } catch {
          // ignore tone fallback lookup error
        }
      }
      if (list.length === 0) {
        for (const fallbackTone of ["97", "51"]) {
          j = await this.appGetJson("/reader/audio/playinfo/", { item_ids: ids, tone_id: fallbackTone });
          list = Array.isArray(j?.data) ? j.data : [];
          if (list.length > 0) {
            activeTone = fallbackTone;
            break;
          }
        }
      }
    }

    return list.map((item) => ({
      item_id: String(item.item_id ?? ""),
      vid: item.vid || "",
      tone_id: activeTone,
      urls: [item.main_url, item.backup_url].filter(Boolean),
      is_encrypt: Boolean(item.is_encrypt),
      key: item.is_encrypt ? decryptSpadeA(item.encryption_key) : "",
    }));
  }

  async getAudioStreamPayload({ itemId, bookId = "", toneId = "" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const list = await this.getPlayInfo(cleanItemId, toneId || "0", { bookId });
    const entry = list[0];
    if (!entry || !entry.urls?.length) {
      throw new Error(`未获取到音频播放地址 (item_id=${cleanItemId})`);
    }

    let lastErr = null;
    for (const url of entry.urls) {
      try {
        const res = await this.fetch(url, { referrerPolicy: "no-referrer" });
        if (!res.ok) {
          lastErr = new Error(`音频流拉取失败 (HTTP ${res.status})`);
          continue;
        }
        const raw = new Uint8Array(await res.arrayBuffer());
        const isDecrypted = Boolean(entry.is_encrypt && entry.key);
        const body = isDecrypted ? await decryptCencMp4InPlace(raw, entry.key) : raw;
        const upstreamCt = res.headers.get("content-type") || "audio/mp4";
        return {
          body,
          contentType: isDecrypted ? "audio/mp4" : upstreamCt,
          item_id: entry.item_id,
          vid: entry.vid,
          tone_id: entry.tone_id,
          decrypted: isDecrypted,
        };
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error("音频流拉取失败");
  }

  async _kvGetJson(key) {
    const kv = this.deviceManager?.kv;
    if (!kv) return null;
    try {
      const raw = await kv.get(key);
      return raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : null;
    } catch {
      return null;
    }
  }

  async _kvPutJson(key, value, ttlSeconds = 600) {
    const kv = this.deviceManager?.kv;
    if (!kv) return;
    try {
      await kv.put(key, JSON.stringify(value), { expirationTtl: ttlSeconds });
    } catch {
      // ignore kv errors
    }
  }

  async _fetchMoovHead(url) {
    const res1 = await this.fetch(url, {
      referrerPolicy: "no-referrer",
      headers: { Range: "bytes=0-262143" },
    });
    if (!res1.ok && res1.status !== 206) {
      throw new Error(`媒体头拉取失败 (HTTP ${res1.status})`);
    }
    const part1 = new Uint8Array(await res1.arrayBuffer());
    const info = inspectMp4MoovEnd(part1);
    if (info.complete || res1.status === 200 || !info.moovEnd || info.moovEnd <= part1.length) {
      return part1;
    }
    if (info.moovEnd > 2_500_000) {
      throw new Error(`MP4 moov 头过大 (${info.moovEnd} bytes)`);
    }
    const res2 = await this.fetch(url, {
      referrerPolicy: "no-referrer",
      headers: { Range: `bytes=${part1.length}-${info.moovEnd - 1}` },
    });
    if (!res2.ok && res2.status !== 206) {
      throw new Error(`媒体头续传失败 (HTTP ${res2.status})`);
    }
    const part2 = new Uint8Array(await res2.arrayBuffer());
    return concatUint8(part1, part2);
  }

  async _resolveHlsMediaMeta(cacheKey, resolverFn) {
    const cachedMem = memCacheGet(`hls:${cacheKey}`);
    if (cachedMem) return cachedMem;

    let pointer = await this._kvGetJson(`fqedge:hls:${cacheKey}`);
    let mediaUrl = pointer?.url || "";
    let mediaKey = pointer?.key || "";
    let moovEnd = Number(pointer?.moovEnd || 0);

    if (!mediaUrl) {
      const resolved = await resolverFn();
      mediaUrl = resolved.url;
      mediaKey = resolved.key || "";
    }

    let headBuf;
    if (moovEnd > 0 && moovEnd <= 2_500_000) {
      const res = await this.fetch(mediaUrl, {
        referrerPolicy: "no-referrer",
        headers: { Range: `bytes=0-${moovEnd - 1}` },
      });
      if (!res.ok && res.status !== 206) {
        // CDN link may have expired; re-resolve once
        const resolved = await resolverFn();
        mediaUrl = resolved.url;
        mediaKey = resolved.key || "";
        headBuf = await this._fetchMoovHead(mediaUrl);
      } else {
        headBuf = new Uint8Array(await res.arrayBuffer());
      }
    } else {
      headBuf = await this._fetchMoovHead(mediaUrl);
    }

    const parsed = parseMp4ForHls(headBuf);
    const meta = { url: mediaUrl, key: mediaKey, parsed };
    memCacheSet(`hls:${cacheKey}`, meta, 600_000);
    await this._kvPutJson(
      `fqedge:hls:${cacheKey}`,
      { url: mediaUrl, key: mediaKey, moovEnd: parsed.moovEnd },
      600
    );
    return meta;
  }

  async _buildMediaHlsSegment(cacheKey, resolverFn, part) {
    const meta = await this._resolveHlsMediaMeta(cacheKey, resolverFn);
    if (String(part) === "init") {
      return { body: meta.parsed.initMp4, contentType: "video/mp4" };
    }
    const segIdx = parseInt(String(part), 10);
    if (!Number.isFinite(segIdx) || segIdx < 0 || segIdx >= meta.parsed.segments.length) {
      throw new Error(`分片索引不存在: ${part}`);
    }
    const seg = meta.parsed.segments[segIdx];
    const fetchRanges = async (url) =>
      Promise.all(
        seg.ranges.map(async (rg) => {
          const res = await this.fetch(url, {
            referrerPolicy: "no-referrer",
            headers: { Range: `bytes=${rg.start}-${rg.end}` },
          });
          if (!res.ok && res.status !== 206) {
            const err = new Error(`分片拉取失败 (HTTP ${res.status})`);
            err.httpStatus = res.status;
            throw err;
          }
          return new Uint8Array(await res.arrayBuffer());
        })
      );

    let rangeBuffers;
    try {
      rangeBuffers = await fetchRanges(meta.url);
    } catch (err) {
      if (err?.httpStatus === 403 || err?.httpStatus === 410) {
        MEDIA_HLS_MEM_CACHE.delete(`hls:${cacheKey}`);
        const resolved = await resolverFn();
        meta.url = resolved.url;
        meta.key = resolved.key || "";
        rangeBuffers = await fetchRanges(meta.url);
      } else {
        throw err;
      }
    }

    const body = await buildHlsSegment(meta.parsed, segIdx, rangeBuffers, meta.key);
    return { body, contentType: "video/mp4" };
  }

  async getAudioHlsPlaylist({ itemId, bookId = "", toneId = "", origin = "", apiKey = "" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const activeTone = toneId || "0";
    const cacheKey = `a:${cleanItemId}:${activeTone}`;
    const meta = await this._resolveHlsMediaMeta(cacheKey, async () => {
      const list = await this.getPlayInfo(cleanItemId, activeTone, { bookId });
      const entry = list[0];
      if (!entry || !entry.urls?.length) {
        throw new Error(`未获取到音频播放地址 (item_id=${cleanItemId})`);
      }
      return { url: entry.urls[0], key: entry.is_encrypt ? entry.key : "" };
    });
    const qsBase = [
      `item_id=${encodeURIComponent(cleanItemId)}`,
      bookId ? `book_id=${encodeURIComponent(bookId)}` : "",
      `tone_id=${encodeURIComponent(activeTone)}`,
      apiKey ? `api_key=${encodeURIComponent(apiKey)}` : "",
    ]
      .filter(Boolean)
      .join("&");
    const base = `${origin}/api/audio/seg.mp4?${qsBase}`;
    return renderHlsPlaylist(meta.parsed.segments, `${base}&part=init`, (idx) => `${base}&part=${idx}`);
  }

  async getAudioHlsSegment({ itemId, bookId = "", toneId = "", part = "init" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const activeTone = toneId || "0";
    const cacheKey = `a:${cleanItemId}:${activeTone}`;
    return this._buildMediaHlsSegment(
      cacheKey,
      async () => {
        const list = await this.getPlayInfo(cleanItemId, activeTone, { bookId });
        const entry = list[0];
        if (!entry || !entry.urls?.length) {
          throw new Error(`未获取到音频播放地址 (item_id=${cleanItemId})`);
        }
        return { url: entry.urls[0], key: entry.is_encrypt ? entry.key : "" };
      },
      part
    );
  }

  async getVideoPlayInfo({ itemId, seriesId = "", episodeIndex = 0, quality = "" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const idx = Math.max(0, parseInt(String(episodeIndex || 0), 10) || 0);
    const shouldCheckFallback = Boolean(seriesId) && idx < 3 && !quality;

    const [pbSettled, fbSettled] = await Promise.allSettled([
      this.hongguo.resolvePlayback(cleanItemId, { quality }),
      shouldCheckFallback ? this.hongguo.resolvePublicFallback(seriesId, idx) : Promise.resolve(null),
    ]);
    const fb = fbSettled.status === "fulfilled" ? fbSettled.value : null;
    if (pbSettled.status !== "fulfilled") {
      if (fb?.video_url) {
        return {
          item_id: cleanItemId,
          series_id: String(seriesId || ""),
          episode_index: idx,
          video_url: fb.video_url,
          public_fallback_url: fb.video_url,
          definition: "fallback",
          protected: false,
          key: "",
          streams: [],
        };
      }
      throw pbSettled.reason;
    }
    const playback = pbSettled.value;

    const pbCacheKey = `vpb:${cleanItemId}:${quality || "auto"}`;
    memCacheSet(pbCacheKey, playback, 600_000);
    await this._kvPutJson(
      `fqedge:vpb:${cleanItemId}:${quality || "auto"}`,
      { url: playback.video_url, backup_url: playback.backup_url, key: playback.protected ? playback.key : "" },
      600
    );

    return {
      ...playback,
      series_id: String(seriesId || ""),
      episode_index: idx,
      public_fallback_url: fb?.video_url || "",
    };
  }

  async _resolveVideoPlaybackCached(itemId, quality = "") {
    const pbKey = `vpb:${itemId}:${quality || "auto"}`;
    const cached = memCacheGet(pbKey);
    if (cached?.video_url) {
      return { url: cached.video_url, key: cached.protected ? cached.key : "" };
    }
    const kvCached = await this._kvGetJson(`fqedge:vpb:${itemId}:${quality || "auto"}`);
    if (kvCached?.url) {
      return { url: kvCached.url, key: kvCached.key || "" };
    }
    const playback = await this.hongguo.resolvePlayback(itemId, { quality });
    memCacheSet(pbKey, playback, 600_000);
    return { url: playback.video_url, key: playback.protected ? playback.key : "" };
  }

  async getVideoHlsPlaylist({ itemId, quality = "", origin = "", apiKey = "" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const cacheKey = `v:${cleanItemId}:${quality || "auto"}`;
    const meta = await this._resolveHlsMediaMeta(cacheKey, () =>
      this._resolveVideoPlaybackCached(cleanItemId, quality)
    );
    const qsBase = [
      `item_id=${encodeURIComponent(cleanItemId)}`,
      quality ? `quality=${encodeURIComponent(quality)}` : "",
      apiKey ? `api_key=${encodeURIComponent(apiKey)}` : "",
    ]
      .filter(Boolean)
      .join("&");
    const base = `${origin}/api/video/seg.mp4?${qsBase}`;
    return renderHlsPlaylist(meta.parsed.segments, `${base}&part=init`, (idx) => `${base}&part=${idx}`);
  }

  async getVideoHlsSegment({ itemId, quality = "", part = "init" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const cacheKey = `v:${cleanItemId}:${quality || "auto"}`;
    return this._buildMediaHlsSegment(
      cacheKey,
      () => this.hongguo.resolvePlayback(cleanItemId, { quality }).then((pb) => ({
        url: pb.video_url,
        key: pb.protected ? pb.key : "",
      })),
      part
    );
  }

  async getVideoStreamPayload({ itemId, seriesId = "", episodeIndex = 0, quality = "" } = {}) {
    const cleanItemId = String(itemId || "").trim();
    if (!cleanItemId) throw new Error("缺少必填参数 item_id");
    const idx = Math.max(0, parseInt(String(episodeIndex || 0), 10) || 0);

    // For episodes 0..2 when no explicit high-bitrate quality is forced, redirect directly to the
    // unencrypted public CDN MP4 so EdgeOne never hits its ~5MB OverSize payload buffer limit.
    if (seriesId && idx < 3 && !quality) {
      const fb = await this.hongguo.resolvePublicFallback(seriesId, idx);
      if (fb?.video_url) {
        return {
          redirectUrl: fb.video_url,
          item_id: cleanItemId,
          series_id: String(seriesId),
          definition: "fallback",
          codec: "h264",
          decrypted: false,
        };
      }
    }

    const playback = await this.hongguo.resolvePlayback(cleanItemId, { quality });
    let targetStream = playback;
    // EdgeOne Edge Functions enforce ~5MB body limit: when single-file /api/video/stream is used
    // without explicit quality, auto-pick a stream <= 4.5MB (e.g. 360p) to avoid 502 OverSize.
    if (!quality && Array.isArray(playback.streams) && playback.streams.length > 0) {
      const firstStream = playback.streams[0];
      if (!firstStream.size || firstStream.size > 4_500_000) {
        const safe = playback.streams.find((s) => s.size > 0 && s.size <= 4_500_000);
        if (safe) {
          targetStream = await this.hongguo.resolvePlayback(cleanItemId, { quality: safe.definition });
        }
      }
    }

    const urls = [targetStream.video_url, targetStream.backup_url].filter(Boolean);
    let lastErr = null;
    for (const url of urls) {
      try {
        const res = await this.fetch(url, { referrerPolicy: "no-referrer" });
        if (!res.ok) {
          lastErr = new Error(`视频流拉取失败 (HTTP ${res.status})`);
          continue;
        }
        const raw = new Uint8Array(await res.arrayBuffer());
        const isDecrypted = Boolean(targetStream.protected && targetStream.key);
        const body = isDecrypted ? await decryptCencMp4InPlace(raw, targetStream.key) : raw;
        return {
          body,
          contentType: "video/mp4",
          item_id: cleanItemId,
          series_id: String(seriesId || ""),
          definition: targetStream.definition,
          codec: targetStream.codec,
          decrypted: isDecrypted,
        };
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error("视频流拉取失败");
  }

  async getChapterParagraphTimeTag(itemId, toneId) {
    const j = await this.appGetJson("/reader/audio/timepoint/", {
      item_id: String(itemId),
      tone_id: String(toneId),
      req_type: "1",
    });
    const points = Array.isArray(j?.data?.time_points) ? j.data.time_points : [];
    return points.map((p) => ({
      startms: p.start_time,
      endms: p.end_time,
      startidx: p.start_para,
      endidx: p.end_para,
      is_title: p.start_para === 10000,
    }));
  }

  // ----------------------------- Comic Image Decrypt & Book CSS -----------------------------

  async fetchComicImage(url, hexKey = "") {
    if (!isAllowedImageUrl(url)) {
      throw new Error("不允许的图片域名，仅允许番茄小说官方图片 CDN");
    }
    const res = await this.fetch(url, {
      headers: {
        "User-Agent": WEB_USER_AGENT,
        Referer: "https://fanqienovel.com/",
      },
    });
    if (!res.ok) {
      throw new Error(`图片获取失败 (HTTP ${res.status})`);
    }
    let buffer = await res.arrayBuffer();
    if (hexKey) {
      buffer = await decryptComicImage(buffer, hexKey);
    }
    return {
      buffer,
      contentType: sniffImageMime(buffer),
    };
  }

  async fetchBookCss({ uri = "", cssMap = "", scope = "" } = {}) {
    const uris = [];
    if (uri) uris.push(uri);
    if (cssMap) {
      const map = parseCssMap(cssMap);
      for (const v of Object.values(map)) {
        if (typeof v === "string" && v) uris.push(v);
      }
    }
    const safeUris = uris.filter((u) => /^[a-zA-Z0-9._/-]+$/.test(u) && !u.includes(".."));
    if (safeUris.length === 0) return "";

    const sheets = await Promise.all(
      safeUris.map(async (u) => {
        const res = await this.fetch(CSS_CDN_PREFIX + u.replace(/^\/+/, ""));
        return res.ok ? res.text() : "";
      })
    );
    const valid = sheets.filter(Boolean);
    if (scope) {
      return valid.map((css) => scopeCss(css, scope)).join("\n");
    }
    return valid.join("\n");
  }

  // ----------------------------- Unified Category List & Books (App + Web) -----------------------------

  async _getCategoryListApp(gender) {
    const j = await this.appGetJson("/bookapi/new_category/front/v/", { gender: String(gender) });
    if (j?.code !== 0 || !j?.data) {
      throw new Error(j?.message || `App 分类列表获取失败 (code=${j?.code ?? "unknown"})`);
    }
    const rawItems = [
      ...(Array.isArray(j.data.hot_category) ? j.data.hot_category : []),
      ...(Array.isArray(j.data.down_category) ? j.data.down_category : []),
    ];
    const seen = new Set();
    const categories = [];
    for (const it of rawItems) {
      const cid = String(it?.id ?? it?.category_id ?? "");
      const name = String(it?.name ?? "").trim();
      if (!cid || !name || seen.has(cid)) continue;
      seen.add(cid);
      const tag = num(it?.tag);
      const dim = String(it?.dim ?? "");
      const label = APP_DIM_LABELS[dim] || "主分类";
      categories.push({
        category_id: cid,
        name,
        gender: Number(gender),
        label,
        dim,
        tag,
        cover_url: String(it?.cover || ""),
        description: String(it?.description || ""),
      });
    }
    return { categories, rawResp: j };
  }

  async _getCategoryListWeb(gender) {
    const url = `https://fanqienovel.com/api/author/book/category_list/v0/?gender=${encodeURIComponent(gender)}`;
    const res = await this.fetch(url, {
      headers: {
        "User-Agent": WEB_USER_AGENT,
        Referer: "https://fanqienovel.com/library",
      },
    });
    const text = await res.text();
    const j = JSON.parse(text);
    const list = Array.isArray(j?.data) ? j.data : [];
    if (!list.length) {
      throw new Error(`Web 分类列表获取失败 (gender=${gender})`);
    }
    const seen = new Set();
    const categories = [];
    for (const it of list) {
      const cid = String(it?.category_id ?? it?.id ?? "");
      const name = String(it?.name ?? "").trim();
      if (!cid || !name || seen.has(cid)) continue;
      seen.add(cid);
      categories.push({
        category_id: cid,
        name,
        gender: Number(gender),
        label: String(it?.label || "分类"),
        tag: it?.label === "主分类" ? 1 : 0,
        cover_url: "",
        description: "",
      });
    }
    return { categories, rawResp: j };
  }

  async getCategoryList({ gender = "1", type = "", genreType = "", source = "app", raw = false } = {}) {
    const mode = String(source || "app").toLowerCase();
    const resolved = resolveCategoryGenreType(type, genreType, Number(gender) === 0 ? 0 : 1);
    const genders =
      String(gender).toLowerCase() === "all"
        ? [1, 0]
        : [Number(gender) === 0 ? 0 : Number(gender) === 2 ? 2 : resolved.gender];

    const fetchOne = async (g) => {
      if (mode === "web") {
        try {
          const res = await this._getCategoryListWeb(g);
          return { usedSource: "web", ...res };
        } catch (err) {
          const fallback = await this._getCategoryListApp(g);
          return { usedSource: "app", fallbackFrom: "web", ...fallback };
        }
      }
      try {
        const res = await this._getCategoryListApp(g);
        return { usedSource: "app", ...res };
      } catch (err) {
        const fallback = await this._getCategoryListWeb(g);
        return { usedSource: "web", fallbackFrom: "app", ...fallback };
      }
    };

    const batch = await Promise.all(genders.map(fetchOne));
    if (raw) {
      return batch.length === 1 ? batch[0].rawResp : batch.map((b) => b.rawResp);
    }

    const categories = batch.flatMap((b) => b.categories);
    const usedSource = batch[0]?.usedSource || "app";
    return {
      source: usedSource,
      type: resolved.type,
      genre_type: resolved.genreType,
      gender: genders.length === 1 ? genders[0] : "all",
      total: categories.length,
      categories,
      filters: CATEGORY_FILTERS_META,
    };
  }

  async _getCategoryBooksApp({ categoryId, gender, genreType = "0", mediaType = "novel", statusObj, wordObj, sortObj, page, limit, offset, hasExplicitOffset }) {
    const isMediaTypeWithWords = mediaType === "novel" || mediaType === "publish";
    const matchesWordRange = (book) => {
      if (!isMediaTypeWithWords) return true;
      if (wordObj.minWords > 0 && book.word_count < wordObj.minWords) return false;
      if (wordObj.maxWords < Infinity && book.word_count >= wordObj.maxWords) return false;
      return true;
    };

    const fetchChunk = async (wordNum, chunkLimit, chunkOffset) => {
      const j = await this.appGetJson("/bookapi/new_category/landing/v/", {
        category_id: String(categoryId),
        gender: String(gender),
        genre_type: String(genreType),
        book_status: statusObj.appValue,
        word_number: String(wordNum),
        sort_by: sortObj.appValue,
        limit: String(chunkLimit),
        offset: String(chunkOffset),
      });
      if (j?.code !== 0 || !j?.data) {
        throw new Error(j?.message || `App 分类书单获取失败 (code=${j?.code ?? "unknown"})`);
      }
      const d = j.data;
      const catName = String(d?.category?.name || d?.category_desc?.name || "");
      const rawVideos = Array.isArray(d.video_info) ? d.video_info : [];
      const rawBooks = Array.isArray(d.book_info) ? d.book_info : [];
      const normalized = rawVideos.length
        ? rawVideos.map((v) => normalizeVideoItem(v, catName)).filter(Boolean)
        : rawBooks.map((b) => normalizeAppCategoryBook(b, catName, gender, mediaType)).filter(Boolean);
      const rawNextOffset = num(d.offset) > chunkOffset ? num(d.offset) : chunkOffset + normalized.length;
      return {
        rawResp: j,
        catName,
        rule: d.rule || null,
        books: normalized,
        hasMore: Boolean(d.has_more) && normalized.length > 0,
        nextOffset: rawNextOffset,
      };
    };

    if (!isMediaTypeWithWords || wordObj.exactUpstream) {
      const chunk = await fetchChunk(wordObj.appValue, limit, offset);
      return {
        usedSource: "app",
        category_name: chunk.catName,
        books: chunk.books.filter(matchesWordRange),
        next_offset: chunk.nextOffset,
        has_more: chunk.hasMore,
        rule: chunk.rule,
        rawResp: chunk.rawResp,
      };
    }

    // For App-exposed thresholds without a 1:1 native word_number enum (e.g. gt30, gt50, gt100, gt200),
    // fetch a deterministic 100-item window per page from word_number=0 (preserving App sort order) and filter accurately.
    const scanWindow = Math.min(100, Math.max(limit * 2, 60));
    let scanOffset = hasExplicitOffset ? offset : (page - 1) * scanWindow;
    let firstChunk = await fetchChunk(wordObj.appValue, scanWindow, scanOffset);
    let filtered = firstChunk.books.filter(matchesWordRange);
    let currentNextOffset = firstChunk.nextOffset;
    let hasMore = firstChunk.hasMore;

    if (filtered.length === 0 && hasMore) {
      const nextChunk = await fetchChunk(wordObj.appValue, scanWindow, currentNextOffset);
      filtered = nextChunk.books.filter(matchesWordRange);
      currentNextOffset = nextChunk.nextOffset;
      hasMore = nextChunk.hasMore;
    }

    // Niche category fallback when page 1 of word_number=0 had no >=100万 or >=200万 books
    if (filtered.length === 0 && page === 1 && (wordObj.canonical === "gt100" || wordObj.canonical === "gt200")) {
      const bucket2 = await fetchChunk("2", limit, 0);
      filtered = bucket2.books.filter(matchesWordRange);
      if (filtered.length === 0) {
        const bucket3 = await fetchChunk("3", limit, 0);
        filtered = bucket3.books.filter(matchesWordRange);
        hasMore = bucket3.hasMore;
      } else {
        hasMore = bucket2.hasMore;
      }
    }

    return {
      usedSource: "app",
      category_name: firstChunk.catName,
      books: filtered,
      next_offset: currentNextOffset,
      has_more: hasMore,
      rule: firstChunk.rule,
      rawResp: firstChunk.rawResp,
    };
  }

  async _getCategoryBooksWeb({ categoryId, gender, statusObj, wordObj, sortObj, page, limit }) {
    const pageIndex = Math.max(0, page - 1);
    const qs = new URLSearchParams({
      page_count: String(limit),
      page_index: String(pageIndex),
      gender: String(gender),
      category_id: String(categoryId),
      creation_status: statusObj.webValue,
      word_count: wordObj.webValue,
      book_type: "-1",
      sort: sortObj.webValue,
    });
    const url = `https://fanqienovel.com/api/author/library/book_list/v0/?${qs.toString()}`;
    const res = await this.fetch(url, {
      headers: {
        "User-Agent": WEB_USER_AGENT,
        Referer: "https://fanqienovel.com/library",
      },
    });
    const text = await res.text();
    const j = JSON.parse(text);
    const d = j?.data;
    if (!d || !Array.isArray(d.book_list)) {
      throw new Error(j?.message || "Web 书库获取失败");
    }
    const books = d.book_list
      .map((b) => normalizeWebLibraryBook(b, "", gender))
      .filter((b) => {
        if (!b) return false;
        if (wordObj.minWords > 0 && b.word_count > 0 && b.word_count < wordObj.minWords) return false;
        if (wordObj.maxWords < Infinity && b.word_count > 0 && b.word_count >= wordObj.maxWords) return false;
        return true;
      });
    const totalCount = num(d.total_count);
    const nextOffset = pageIndex * limit + d.book_list.length;
    return {
      usedSource: "web",
      category_name: "",
      books,
      next_offset: nextOffset,
      has_more: totalCount > 0 ? nextOffset < totalCount : d.book_list.length >= limit,
      total_count: totalCount,
      rule: null,
      rawResp: j,
    };
  }

  async getCategoryBooks({
    categoryId,
    gender = "1",
    type = "",
    genreType = "",
    source = "app",
    status = "all",
    wordCount = "all",
    sort = "default",
    page = 1,
    limit = 20,
    offset,
    raw = false,
  } = {}) {
    const baseGender = Number(gender) === 0 ? 0 : Number(gender) === 2 ? 2 : 1;
    const resolvedGenre = resolveCategoryGenreType(type, genreType, baseGender);
    const cleanGender = resolvedGenre.gender;
    const cleanLimit = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const cleanPage = Math.max(1, parseInt(page, 10) || 1);
    const hasExplicitOffset = offset !== undefined && offset !== "" && Number.isFinite(Number(offset));
    const cleanOffset = hasExplicitOffset
      ? Math.max(0, parseInt(offset, 10))
      : (cleanPage - 1) * cleanLimit;

    const reqSource = String(source || "app").toLowerCase();
    const statusObj = normalizeCategoryStatus(status);
    const wordObj = normalizeCategoryWordCount(wordCount, reqSource === "web" ? "web" : "app");
    const sortObj = normalizeCategorySort(sort);

    // Only novel/publish support Web library fallback; drama/audio/comic require App landing/v with genre_type.
    const canFallbackWeb = resolvedGenre.type === "novel" || resolvedGenre.type === "publish";
    const preferWeb = canFallbackWeb && (reqSource === "web" || (reqSource === "auto" && wordObj.webOnly));

    let result;
    if (preferWeb) {
      try {
        result = await this._getCategoryBooksWeb({
          categoryId,
          gender: cleanGender,
          statusObj,
          wordObj,
          sortObj,
          page: cleanPage,
          limit: cleanLimit,
        });
      } catch (err) {
        result = await this._getCategoryBooksApp({
          categoryId,
          gender: cleanGender,
          genreType: resolvedGenre.genreType,
          mediaType: resolvedGenre.type,
          statusObj,
          wordObj,
          sortObj,
          page: cleanPage,
          limit: cleanLimit,
          offset: cleanOffset,
          hasExplicitOffset,
        });
      }
    } else {
      try {
        result = await this._getCategoryBooksApp({
          categoryId,
          gender: cleanGender,
          genreType: resolvedGenre.genreType,
          mediaType: resolvedGenre.type,
          statusObj,
          wordObj,
          sortObj,
          page: cleanPage,
          limit: cleanLimit,
          offset: cleanOffset,
          hasExplicitOffset,
        });
      } catch (err) {
        if (!canFallbackWeb) throw err;
        result = await this._getCategoryBooksWeb({
          categoryId,
          gender: cleanGender,
          statusObj,
          wordObj,
          sortObj,
          page: cleanPage,
          limit: cleanLimit,
        });
      }
    }

    if (raw) return result.rawResp;

    return {
      source: result.usedSource,
      type: resolvedGenre.type,
      genre_type: resolvedGenre.genreType,
      category_id: String(categoryId),
      category_name: result.category_name,
      gender: cleanGender,
      page: cleanPage,
      limit: cleanLimit,
      offset: cleanOffset,
      next_offset: result.next_offset,
      has_more: result.has_more,
      applied_filters: {
        status: statusObj.canonical,
        word_count: wordObj.canonical,
        sort: sortObj.canonical,
      },
      books: result.books,
      filters: CATEGORY_FILTERS_META[result.usedSource] || CATEGORY_FILTERS_META.app,
      ...(result.rule ? { upstream_rule: result.rule } : {}),
    };
  }

  // ----------------------------- Generic Signed Reading Proxy -----------------------------

  async proxyReadingGet(subPath, searchParams) {
    const cleanPath = subPath.startsWith("/") ? subPath : `/${subPath}`;
    if (cleanPath.includes("..") || cleanPath.includes("://")) {
      throw new Error("非法路径");
    }
    const query = {};
    for (const [k, v] of searchParams.entries()) {
      if (k === "api_key") continue;
      query[k] = v;
    }
    return this.appGetJson(cleanPath, query);
  }
}

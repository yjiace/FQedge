// Unified Web API Router for EdgeOne Pages Functions, EdgeOne Edge Functions, and Node dev server.

import { buildRangeResponse } from "./cenc.js";
import { FanqieClient } from "./client.js";
import { buildLegadoESource, buildLegadoSource, buildUserscript } from "./clients.js";
import { getEnvVar, getSharedDeviceManager } from "./device.js";
import { decryptFontText, listSupportedFonts } from "./font.js";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-API-Key",
  "Access-Control-Max-Age": "86400",
};

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function ok(data, extraHeaders = {}) {
  return jsonResponse({ code: 0, message: "ok", data }, 200, extraHeaders);
}

function fail(message, status = 400, code = status) {
  return jsonResponse({ code, message, data: null }, status);
}

function checkApiKey(request, url, env) {
  const configuredKey = getEnvVar(env, "FQ_API_KEY") || getEnvVar(env, "API_KEY");
  if (!configuredKey) return true;

  const authHeader = request.headers.get("authorization") || "";
  const bearer = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : "";
  const headerKey = (request.headers.get("x-api-key") || "").trim();
  const queryKey = (url.searchParams.get("api_key") || "").trim();

  return bearer === configuredKey || headerKey === configuredKey || queryKey === configuredKey;
}

async function readJsonBody(request) {
  if (request.method === "GET" || request.method === "HEAD") return {};
  const ct = request.headers.get("content-type") || "";
  if (!ct.includes("application/json")) return {};
  try {
    return (await request.json()) || {};
  } catch {
    throw new Error("请求体不是合法的 JSON");
  }
}

export function getApiManifest() {
  return {
    name: "FQWeb EdgeOne API",
    version: "1.0.0",
    source: "番茄小说助手.js -> EdgeOne Web API",
    endpoints: [
      { method: "GET", path: "/api/health", description: "健康检查与设备状态" },
      { method: "GET", path: "/api/device/info", params: "init=0|1", description: "设备池状态、当前主用设备与全部硬件指纹信息" },
      { method: "POST", path: "/api/device/add", params: "count=1..2", description: "注册并经正文接口验活的新虚拟设备加入设备池" },
      { method: "POST", path: "/api/device/verify", description: "对设备池逐台执行正文接口验活，自动清理失效/空响应设备" },
      { method: "POST", path: "/api/device/refresh", params: "device_id(可选), all=0|1", description: "刷新替换指定设备、当前主用设备或重置整个设备池" },
      { method: "POST", path: "/api/device/primary", params: "device_id", description: "将设备池中的指定设备设为主用（并解除冷却）" },
      { method: "POST", path: "/api/device/recover", params: "device_id(可选)", description: "手动解除指定设备或全部设备的异常冷却状态" },
      { method: "POST/DELETE", path: "/api/device/remove", aliases: ["/api/device"], params: "device_id | all=1", description: "注销并移除指定设备或清空整个设备池与 KV 缓存" },
      { method: "GET", path: "/api/search", aliases: ["/search"], params: "query, passback|page, tab_type(1|2|3|5|8|11|19), type(novel|audio|comic|drama|manju), selected_items, raw" },
      { method: "GET", path: "/api/search/landing", params: "raw", description: "热搜词与搜索推荐" },
      { method: "GET", path: "/api/category/list", params: "gender=1|0|2|all, type=novel|audio|comic|drama|publish, genre_type, source=app|web, raw", description: "统一分类列表（默认 App 端，兼容 Web 端与多内容类型）" },
      { method: "GET", path: "/api/category/books", params: "category_id, gender, type=novel|audio|comic|drama|publish, genre_type, source=app|web|auto, status, word_count, sort, page, limit, offset, raw", description: "统一分类书单（支持小说/听书/漫画/短剧/出版筛选）" },
      { method: "GET", path: "/api/book/info", aliases: ["/info"], params: "book_id, with_catalog, raw", description: "书籍详情" },
      { method: "GET", path: "/api/book/catalog", aliases: ["/catalog"], params: "book_id, raw", description: "书籍目录与分卷" },
      { method: "GET", path: "/api/chapter/content", aliases: ["/content"], params: "item_id, format=raw|text|both", description: "单章解密正文（小说/漫画）" },
      { method: "GET/POST", path: "/api/chapter/batch", params: "item_ids(<=30), book_id, format=raw|text|both", description: "批量解密章节正文" },
      { method: "GET", path: "/api/chapter/info", params: "item_id | item_ids(<=100)", description: "章节元信息" },
      { method: "GET", path: "/api/audio/tones", params: "book_id", description: "听书可用音色列表" },
      { method: "GET", path: "/api/audio/playinfo", params: "item_id|item_ids, tone_id(可选), book_id(可选)", description: "听书播放地址与解密密钥（兼容 stream_url 与 hls_url）" },
      { method: "GET", path: "/api/audio/stream", params: "item_id, tone_id(可选), book_id(可选)", description: "听书透明解密音频流代理（直接输出可播 .m4a，支持 Range）" },
      { method: "GET", path: "/api/audio/play.m3u8", params: "item_id, tone_id(可选), book_id(可选)", description: "听书 HLS fMP4 分片播放列表（避免超大音频触及网关大小上限）" },
      { method: "GET", path: "/api/audio/timepoint", params: "item_id, tone_id", description: "听书段落时间戳" },
      { method: "GET", path: "/api/video/playinfo", params: "item_id, series_id(可选), index(可选), quality=360p|480p|540p|720p|1080p", description: "短剧视频播放信息（含直链、hls_url、stream_url 与解密密钥）" },
      { method: "GET", path: "/api/video/play.m3u8", aliases: ["/api/video/hls.m3u8"], params: "item_id, quality(可选)", description: "短剧 HLS fMP4 分片播放列表（支持全清晰度解密流，每片 <=1.2MB 无 OverSize）" },
      { method: "GET", path: "/api/video/seg.mp4", params: "item_id, part=init|0|1..., quality(可选)", description: "短剧 HLS fMP4 透明解密分片" },
      { method: "GET", path: "/api/video/stream", params: "item_id, series_id(可选), index(可选), quality(可选)", description: "短剧直出流（前3集302公开直链，其余自动选<=4.5MB清晰度解密输出）" },
      { method: "GET", path: "/api/comic/image", params: "url, key", description: "漫画加密图片代理与 AES-GCM 解密" },
      { method: "GET/POST", path: "/api/font/decrypt", params: "text, font_id", description: "网页版自定义字体解密" },
      { method: "GET", path: "/api/book/css", params: "uri | css_map, scope", description: "获取书籍样式表" },
      { method: "GET", path: "/api/legado.json", aliases: ["/api/client/legado"], params: "api_key(可选), download=0|1", description: "获取适配当前域名的 Legado（阅读）书源 JSON" },
      { method: "GET", path: "/api/legado-e.json", aliases: ["/api/client/legado-e"], params: "api_key(可选), download=0|1", description: "获取适配 Luoyacheng/legado-E（阅读 Sigma）的番茄小说/漫画/听书/短剧全套书源 JSON" },
      { method: "GET", path: "/api/fqweb-edge-helper.user.js", aliases: ["/api/client/userscript.user.js"], params: "api_key(可选)", description: "点击直接安装到油猴（Tampermonkey）的番茄小说助手脚本" },
      { method: "GET", path: "/reading/*", description: "兼容原版 FQWeb 的签名透传代理" },
    ],
  };
}

export async function handleRequest(request, env = {}, options = {}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  // Public info/health check
  if (path === "/api" || path === "/api/index") {
    return ok(getApiManifest());
  }

  // Public Client Distribution Endpoints (Legado Book Sources & Tampermonkey Userscript)
  if (path === "/api/legado.json" || path === "/api/client/legado" || path === "/api/client/legado.json") {
    const clientApiKey = (url.searchParams.get("api_key") || "").trim();
    const sources = buildLegadoSource(url.origin, clientApiKey);
    const extraHeaders = {
      "Cache-Control": clientApiKey ? "private, no-store" : "public, max-age=300",
    };
    if (url.searchParams.get("download") === "1") {
      extraHeaders["Content-Disposition"] = 'attachment; filename="legado-source.json"';
    }
    return new Response(JSON.stringify(sources, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...CORS_HEADERS,
        ...extraHeaders,
      },
    });
  }

  if (path === "/api/legado-e.json" || path === "/api/client/legado-e" || path === "/api/client/legado-e.json") {
    const clientApiKey = (url.searchParams.get("api_key") || "").trim();
    const sources = buildLegadoESource(url.origin, clientApiKey);
    const extraHeaders = {
      "Cache-Control": clientApiKey ? "private, no-store" : "public, max-age=300",
    };
    if (url.searchParams.get("download") === "1") {
      extraHeaders["Content-Disposition"] = 'attachment; filename="legado-e-source.json"';
    }
    return new Response(JSON.stringify(sources, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...CORS_HEADERS,
        ...extraHeaders,
      },
    });
  }

  if (
    path === "/api/fqweb-edge-helper.user.js" ||
    path === "/api/client/fqweb-edge-helper.user.js" ||
    path === "/api/client/userscript.user.js"
  ) {
    const clientApiKey = (url.searchParams.get("api_key") || "").trim();
    const script = buildUserscript(url.origin, clientApiKey);
    return new Response(script, {
      status: 200,
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": clientApiKey ? "private, no-store" : "public, max-age=300",
        ...CORS_HEADERS,
      },
    });
  }

  const deviceManager = options.deviceManager || getSharedDeviceManager(env, options.fetch);
  const client = options.client || new FanqieClient(env, options.fetch, deviceManager);

  if (path === "/api/health" || path === "/health") {
    await deviceManager.hydrateFromCache();
    return ok({
      status: "healthy",
      timestamp: Date.now(),
      device: deviceManager.getStatus({ includeDetails: false }),
      fonts: listSupportedFonts(),
    });
  }

  // Root homepage HTML (when embedded in standalone Edge Function bundle)
  if (path === "/") {
    const html = options.homepageHtml ?? globalThis.__FQ_HOMEPAGE_HTML__;
    const accept = request.headers.get("accept") || "";
    const wantJson = url.searchParams.get("format") === "json";
    if (html && !wantJson && accept.includes("text/html")) {
      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          ...CORS_HEADERS,
        },
      });
    }
    return ok(getApiManifest());
  }

  // Optional API Key guard for all functional endpoints
  if (!checkApiKey(request, url, env)) {
    return fail("Unauthorized: 缺少或无效的 API Key", 401);
  }

  const q = (name, fallback = "") => (url.searchParams.get(name) ?? fallback).trim();
  const isRaw = q("raw") === "1" || q("raw") === "true";

  try {
    // 1. Search
    if (path === "/api/search" || path === "/search") {
      const query = q("query") || q("q") || q("keyword");
      if (!query) return fail("缺少必填参数 query", 400);
      const page = parseInt(q("page"), 10);
      const passbackParam = q("passback");
      const passback =
        passbackParam !== ""
          ? parseInt(passbackParam, 10) || 0
          : Number.isFinite(page) && page > 1
            ? (page - 1) * 10
            : 0;
      const tabType = parseInt(q("tab_type") || "1", 10) || 1;
      const type = q("type");
      const selectedItems = q("selected_items");

      const data = await client.search({ query, passback, selectedItems, tabType, type, raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=60" });
    }

    // 2. Search Landing (Hotwords & Recommendations)
    if (path === "/api/search/landing") {
      const data = await client.getSearchLanding({ raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=300" });
    }

    // 2b. Unified Category List (App primary, Web compatible)
    if (path === "/api/category/list") {
      const gender = q("gender", "1");
      const type = q("type");
      const genreType = q("genre_type") || q("genreType");
      const source = q("source", "app");
      const data = await client.getCategoryList({ gender, type, genreType, source, raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=1800" });
    }

    // 2c. Unified Category Books / Discovery (App primary, Web compatible)
    if (path === "/api/category/books") {
      const categoryId = q("category_id") || q("categoryId");
      if (!categoryId) return fail("缺少必填参数 category_id", 400);
      const gender = q("gender", "1");
      const type = q("type");
      const genreType = q("genre_type") || q("genreType");
      const source = q("source", "app");
      const status = q("status") || q("creation_status") || q("book_status") || "all";
      const wordCount = q("word_count") || q("word_number") || q("word_type") || "all";
      const sort = q("sort") || q("sort_by") || "default";
      const page = parseInt(q("page") || "1", 10) || 1;
      const limit = parseInt(q("limit") || "20", 10) || 20;
      const offsetParam = q("offset");
      const offset = offsetParam !== "" ? parseInt(offsetParam, 10) : undefined;
      const data = await client.getCategoryBooks({
        categoryId,
        gender,
        type,
        genreType,
        source,
        status,
        wordCount,
        sort,
        page,
        limit,
        offset,
        raw: isRaw,
      });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=120" });
    }

    // 3. Book Info
    if (path === "/api/book/info" || path === "/info") {
      const bookId = q("book_id") || q("bookId");
      if (!bookId) return fail("缺少必填参数 book_id", 400);
      const withCatalog = q("with_catalog") === "1" || q("with_catalog") === "true";
      const data = await client.getBookInfo(bookId, { raw: isRaw, withCatalog });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=300" });
    }

    // 4. Book Catalog
    if (path === "/api/book/catalog" || path === "/catalog") {
      const bookId = q("book_id") || q("bookId");
      if (!bookId) return fail("缺少必填参数 book_id", 400);
      const data = await client.getCatalog(bookId, { raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=300" });
    }

    // 5. Single Chapter Content
    if (path === "/api/chapter/content" || path === "/content") {
      const itemId = q("item_id") || q("itemId");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const format = q("format", "raw").toLowerCase();
      const data = await client.getChapter(itemId, { format, origin: url.origin });
      return ok(data, { "Cache-Control": "public, max-age=600" });
    }

    // 6. Batch Chapter Contents (<= 30)
    if (path === "/api/chapter/batch") {
      const body = await readJsonBody(request);
      const itemIds = body.item_ids || q("item_ids") || q("itemIds");
      if (!itemIds || (Array.isArray(itemIds) && itemIds.length === 0)) {
        return fail("缺少必填参数 item_ids", 400);
      }
      const bookId = String(body.book_id ?? (q("book_id") || "0"));
      const format = String(body.format ?? q("format", "raw")).toLowerCase();
      const data = await client.getChapters(itemIds, { bookId, format, origin: url.origin });
      return ok(data);
    }

    // 7. Chapter Metadata Info (<= 100)
    if (path === "/api/chapter/info") {
      const itemIds = q("item_ids") || q("item_id") || q("itemId");
      if (!itemIds) return fail("缺少必填参数 item_id 或 item_ids", 400);
      const list = await client.getChapterInfos(itemIds);
      const single = !q("item_ids") && !itemIds.includes(",");
      return ok(single ? list[0] ?? null : list, { "Cache-Control": "public, max-age=300" });
    }

    // 8. Audiobook Tones
    if (path === "/api/audio/tones") {
      const bookId = q("book_id") || q("bookId");
      if (!bookId) return fail("缺少必填参数 book_id", 400);
      const data = await client.getBookAvailableTones(bookId);
      return ok(data, { "Cache-Control": "public, max-age=600" });
    }

    // 9. Audiobook Play Info (with SpadeA decrypted key & stream proxy URL)
    if (path === "/api/audio/playinfo") {
      const itemIds = q("item_ids") || q("item_id") || q("itemId");
      const toneId = q("tone_id") || q("toneId") || "0";
      const bookId = q("book_id") || q("bookId");
      if (!itemIds) return fail("缺少必填参数 item_id(s)", 400);
      const apiKeyParam = q("api_key") ? `&api_key=${encodeURIComponent(q("api_key"))}` : "";
      const bookParam = bookId ? `&book_id=${encodeURIComponent(bookId)}` : "";
      const list = await client.getPlayInfo(itemIds, toneId, { bookId });
      const enriched = list.map((item) => {
        const tId = encodeURIComponent(item.tone_id || toneId);
        return {
          ...item,
          stream_url: `${url.origin}/api/audio/stream?item_id=${encodeURIComponent(item.item_id)}&tone_id=${tId}${bookParam}${apiKeyParam}`,
          hls_url: `${url.origin}/api/audio/play.m3u8?item_id=${encodeURIComponent(item.item_id)}&tone_id=${tId}${bookParam}${apiKeyParam}`,
        };
      });
      return ok(enriched);
    }

    // 9b. Audiobook Transparent CENC-Decrypted Stream (.m4a)
    if (path === "/api/audio/stream") {
      const itemId = q("item_id") || q("itemId") || q("item_ids");
      const toneId = q("tone_id") || q("toneId") || "0";
      const bookId = q("book_id") || q("bookId");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const payload = await client.getAudioStreamPayload({ itemId, bookId, toneId });
      return buildRangeResponse(payload.body, payload.contentType, request.headers.get("range") || "", CORS_HEADERS);
    }

    // 9c. Audiobook HLS fMP4 Playlist & Segments
    if (path === "/api/audio/play.m3u8" || path === "/api/audio/hls.m3u8") {
      const itemId = q("item_id") || q("itemId") || q("item_ids");
      const toneId = q("tone_id") || q("toneId") || "0";
      const bookId = q("book_id") || q("bookId");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const m3u8 = await client.getAudioHlsPlaylist({ itemId, bookId, toneId, origin: url.origin, apiKey: q("api_key") });
      return new Response(m3u8, {
        status: 200,
        headers: {
          "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
          "Cache-Control": "no-store",
          ...CORS_HEADERS,
        },
      });
    }

    if (path === "/api/audio/seg.mp4") {
      const itemId = q("item_id") || q("itemId");
      const toneId = q("tone_id") || q("toneId") || "0";
      const bookId = q("book_id") || q("bookId");
      const part = q("part", "init");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const seg = await client.getAudioHlsSegment({ itemId, bookId, toneId, part });
      return buildRangeResponse(seg.body, seg.contentType, request.headers.get("range") || "", CORS_HEADERS);
    }

    // 10. Audiobook Timepoints
    if (path === "/api/audio/timepoint") {
      const itemId = q("item_id") || q("itemId");
      const toneId = q("tone_id") || q("toneId") || "0";
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const data = await client.getChapterParagraphTimeTag(itemId, toneId);
      return ok(data, { "Cache-Control": "public, max-age=600" });
    }

    // 10b. Short Drama Video Play Info
    if (path === "/api/video/playinfo") {
      const itemId = q("item_id") || q("itemId") || q("episode_id");
      const seriesId = q("series_id") || q("seriesId") || q("book_id");
      const index = q("index") || q("ep") || "0";
      const quality = q("quality");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const data = await client.getVideoPlayInfo({ itemId, seriesId, episodeIndex: index, quality });
      const apiKeyParam = q("api_key") ? `&api_key=${encodeURIComponent(q("api_key"))}` : "";
      const extraQs = [
        seriesId ? `series_id=${encodeURIComponent(seriesId)}` : "",
        index !== "" ? `index=${encodeURIComponent(index)}` : "",
        quality ? `quality=${encodeURIComponent(quality)}` : "",
      ]
        .filter(Boolean)
        .join("&");
      const streamUrl = `${url.origin}/api/video/stream?item_id=${encodeURIComponent(data.item_id)}${extraQs ? `&${extraQs}` : ""}${apiKeyParam}`;
      const hlsUrl = `${url.origin}/api/video/play.m3u8?item_id=${encodeURIComponent(data.item_id)}${quality ? `&quality=${encodeURIComponent(quality)}` : ""}${apiKeyParam}`;
      return ok({ ...data, stream_url: streamUrl, hls_url: hlsUrl });
    }

    // 10c. Short Drama HLS fMP4 Playlist & On-Demand Decrypted Segments
    if (path === "/api/video/play.m3u8" || path === "/api/video/hls.m3u8") {
      const itemId = q("item_id") || q("itemId") || q("episode_id");
      const quality = q("quality");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const m3u8 = await client.getVideoHlsPlaylist({ itemId, quality, origin: url.origin, apiKey: q("api_key") });
      return new Response(m3u8, {
        status: 200,
        headers: {
          "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
          "Cache-Control": "no-store",
          ...CORS_HEADERS,
        },
      });
    }

    if (path === "/api/video/seg.mp4") {
      const itemId = q("item_id") || q("itemId") || q("episode_id");
      const quality = q("quality");
      const part = q("part", "init");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const seg = await client.getVideoHlsSegment({ itemId, quality, part });
      return buildRangeResponse(seg.body, seg.contentType, request.headers.get("range") || "", CORS_HEADERS);
    }

    // 10d. Short Drama Single-File Stream (302 for public fallback; <=4.5MB MP4 otherwise)
    if (path === "/api/video/stream") {
      const itemId = q("item_id") || q("itemId") || q("episode_id");
      const seriesId = q("series_id") || q("seriesId") || q("book_id");
      const index = q("index") || q("ep") || "0";
      const quality = q("quality");
      if (!itemId) return fail("缺少必填参数 item_id", 400);
      const payload = await client.getVideoStreamPayload({ itemId, seriesId, episodeIndex: index, quality });
      if (payload.redirectUrl) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: payload.redirectUrl,
            "Cache-Control": "no-store",
            ...CORS_HEADERS,
          },
        });
      }
      return buildRangeResponse(payload.body, payload.contentType, request.headers.get("range") || "", CORS_HEADERS);
    }

    // 11. Comic Encrypted Image Proxy & Decrypt
    if (path === "/api/comic/image") {
      const targetUrl = q("url");
      const key = q("key");
      if (!targetUrl) return fail("缺少必填参数 url", 400);
      const { buffer, contentType } = await client.fetchComicImage(targetUrl, key);
      return new Response(buffer, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400",
          ...CORS_HEADERS,
        },
      });
    }

    // 12. Web Font Cipher Decrypt
    if (path === "/api/font/decrypt") {
      const body = await readJsonBody(request);
      const text = typeof body.text === "string" ? body.text : url.searchParams.get("text") || "";
      const fontId = String(body.font_id ?? q("font_id", "DNMrHsV173Pd4pgy"));
      if (!text) return fail("缺少必填参数 text", 400);
      return ok({
        font_id: fontId,
        supported_fonts: listSupportedFonts(),
        decrypted: decryptFontText(text, fontId),
      });
    }

    // 13. Book CSS Fetch & Scope
    if (path === "/api/book/css") {
      const uri = q("uri");
      const cssMap = q("css_map");
      const scope = q("scope");
      if (!uri && !cssMap) return fail("缺少必填参数 uri 或 css_map", 400);
      const css = await client.fetchBookCss({ uri, cssMap, scope });
      if (q("format") === "json") {
        return ok({ css });
      }
      return new Response(css, {
        status: 200,
        headers: {
          "Content-Type": "text/css; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
          ...CORS_HEADERS,
        },
      });
    }

    // 14. Current Device Pool & Fingerprint Info
    if (path === "/api/device/info") {
      const shouldInit = q("init") === "1" || q("init") === "true";
      if (shouldInit) {
        const slot = await deviceManager.ensurePoolReady();
        if (slot && !slot.keyInfo?.key) {
          try {
            await deviceManager.ensureSlotKeyinfo(slot);
          } catch {
            // Keep device info visible even if key registration fails temporarily
          }
        }
      } else {
        await deviceManager.hydrateFromCache();
      }
      return ok(deviceManager.getStatus({ includeDetails: true }));
    }

    // 15. Force Refresh Device (primary, specific device_id, or all)
    if (path === "/api/device/refresh") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法刷新设备", 405);
      }
      const body = await readJsonBody(request);
      const isAll =
        q("all") === "1" ||
        q("all") === "true" ||
        q("mode") === "all" ||
        body.all === true ||
        body.all === 1 ||
        body.mode === "all";
      const targetId = String(body.device_id ?? q("device_id") ?? "").trim();
      await deviceManager.replaceDevice(true, isAll ? "all" : targetId || null);
      return ok(deviceManager.getStatus({ includeDetails: true }));
    }

    // 15b. Add New Verified Device(s) to Pool
    if (path === "/api/device/add") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法新增设备", 405);
      }
      const body = await readJsonBody(request);
      const count = body.count ?? q("count", "1");
      const res = await deviceManager.addDevice({ count });
      return ok({ ...res.status, added_device_ids: res.added_device_ids });
    }

    // 15b-2. Verify All Pool Devices & Evict Born-Dead Slots
    if (path === "/api/device/verify") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法验活设备池", 405);
      }
      const res = await deviceManager.verifyPool();
      return ok({
        ...res.status,
        verified_device_ids: res.verified_device_ids,
        removed_device_ids: res.removed_device_ids,
      });
    }

    // 15c. Switch Sticky Primary Device
    if (path === "/api/device/primary") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法切换主用设备", 405);
      }
      const body = await readJsonBody(request);
      const deviceId = String(body.device_id ?? q("device_id") ?? "").trim();
      if (!deviceId) return fail("缺少必填参数 device_id", 400);
      const status = await deviceManager.setPrimaryDevice(deviceId);
      return ok(status);
    }

    // 15d. Recover Cooldown Device(s)
    if (path === "/api/device/recover") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法解除设备冷却", 405);
      }
      const body = await readJsonBody(request);
      const deviceId = String(body.device_id ?? q("device_id") ?? "").trim();
      const status = await deviceManager.recoverDevice(deviceId || null);
      return ok(status);
    }

    // 15e. Revoke / Remove Device from Pool & KV
    if (path === "/api/device/remove" || path === "/api/device") {
      if (request.method !== "POST" && request.method !== "DELETE") {
        return fail("请使用 POST 或 DELETE 方法注销设备", 405);
      }
      const body = await readJsonBody(request);
      const isAll =
        q("all") === "1" ||
        q("all") === "true" ||
        body.all === true ||
        body.all === 1;
      const deviceId = String(body.device_id ?? q("device_id") ?? "").trim();
      if (!isAll && !deviceId) {
        return fail("请传入 device_id 注销单台设备，或传入 all=1 注销全部设备", 400);
      }
      const res = await deviceManager.removeDevice(deviceId || null, { all: isAll });
      return ok({ ...res.status, removed_device_ids: res.removed_device_ids });
    }

    // 16. Legacy FQWeb /reading/* Signed Proxy
    if (path.startsWith("/reading/")) {
      const subPath = path.slice("/reading".length);
      const upstreamJson = await client.proxyReadingGet(subPath, url.searchParams);
      return jsonResponse(upstreamJson);
    }

    return fail(`未找到接口路由: ${path}`, 404);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return fail(message || "服务器内部错误", 502);
  }
}

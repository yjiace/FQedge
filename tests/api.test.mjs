import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import zlib from "node:zlib";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  SHARED_KEY,
  b64decode,
  b64encode,
  decryptChapter,
  decryptComicImage,
  encryptDeviceRegister,
  getSubtle,
  gunzip,
  gzip,
  hex,
  md5,
  sm3,
  sniffImageMime,
} from "../src/crypto.js";
import { signRequest } from "../src/sign.js";
import { decryptFontText, listSupportedFonts } from "../src/font.js";
import { formatDateTime, hdCover, htmlToPlainText, scopeCss } from "../src/text.js";
import { DeviceManager } from "../src/device.js";
import { decryptCencMp4InPlace, buildRangeResponse, inspectMp4MoovEnd, parseMp4ForHls, renderHlsPlaylist, buildHlsSegment } from "../src/cenc.js";
import { FanqieClient, isAllowedImageUrl } from "../src/client.js";
import { handleRequest } from "../src/router.js";
import edgeApiHandler from "../edge-functions/api/[[default]].js";
import edgeApiIndexHandler from "../edge-functions/api/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

async function encryptAesCbc(keyBuf, ivBytes, plaintextBytes) {
  const subtle = getSubtle();
  const key = await subtle.importKey("raw", keyBuf, { name: "AES-CBC" }, false, ["encrypt"]);
  const ct = await subtle.encrypt({ name: "AES-CBC", iv: ivBytes }, key, plaintextBytes);
  const combined = new Uint8Array(ivBytes.length + ct.byteLength);
  combined.set(ivBytes, 0);
  combined.set(new Uint8Array(ct), ivBytes.length);
  return b64encode(combined);
}

test("crypto: MD5 & SM3 standard test vectors", () => {
  assert.equal(md5(""), "d41d8cd98f00b204e9800998ecf8427e");
  assert.equal(md5("abc"), "900150983cd24fb0d6963f7d28e17f72");
  assert.equal(md5("message digest"), "f96b697d7cb7938d525a2f31aaf161d0");

  // GB/T 32905-2016 standard SM3("abc")
  assert.equal(
    hex(sm3("abc")),
    "66c7f0f462eeedd9d1f2d46bdc10e4e24167c4875cf2f7a2297da02b8f4ba8e0"
  );
});

test("crypto: pure-JS gzip/gunzip cross-checked with node:zlib (stored, fixed, dynamic Huffman) and device register encryption", async () => {
  const sample = "番茄小说 EdgeOne 测试文本 1234567890";
  const compressed = await gzip(sample);
  // Our pure-JS gzip must be valid RFC 1952 for native zlib.gunzipSync
  assert.equal(zlib.gunzipSync(Buffer.from(compressed)).toString("utf8"), sample);
  const decompressed = await gunzip(compressed);
  assert.equal(new TextDecoder().decode(decompressed), sample);

  // Empty & multi-block (>65535 bytes) round-trip
  const emptyGz = await gzip("");
  assert.equal(zlib.gunzipSync(Buffer.from(emptyGz)).toString("utf8"), "");
  assert.equal(new TextDecoder().decode(await gunzip(emptyGz)), "");

  const bigNovel = "<article><h1>第一章</h1>" + "<p>这是用于验证动态霍夫曼编码与超长回溯距离的番茄小说正文测试段落！</p>".repeat(1600) + "</article>";
  const bigGz = await gzip(bigNovel);
  assert.equal(zlib.gunzipSync(Buffer.from(bigGz)).toString("utf8"), bigNovel);
  assert.equal(new TextDecoder().decode(await gunzip(bigGz)), bigNovel);

  // Decompress real zlib.gzipSync outputs across stored (level 0), default (level 6), best (level 9)
  for (const level of [0, 1, 6, 9]) {
    const zShort = zlib.gzipSync(Buffer.from(sample, "utf8"), { level });
    assert.equal(new TextDecoder().decode(await gunzip(zShort)), sample);
    const zBig = zlib.gzipSync(Buffer.from(bigNovel, "utf8"), { level });
    assert.equal(new TextDecoder().decode(await gunzip(zBig)), bigNovel);
  }

  const encReg = new Uint8Array(await encryptDeviceRegister(JSON.stringify({ hello: "world" })));
  assert.deepEqual([...encReg.slice(0, 6)], [116, 99, 5, 16, 0, 0]);
  assert.ok(encReg.length > 38);
});

test("crypto: chapter AES-CBC + gzip decryption and comic AES-GCM decryption", async () => {
  const rawKey = new Uint8Array(16).fill(0x42).buffer;
  const iv = new Uint8Array(16).fill(0x11);
  const html = "<article><h1>第一章</h1><p>你好世界</p></article>";
  const gzipped = new Uint8Array(await gzip(html));
  const encryptedB64 = await encryptAesCbc(rawKey, iv, gzipped);

  const plain = await decryptChapter(encryptedB64, { compress_status: 1 }, rawKey);
  assert.equal(plain, html);

  // Comic AES-GCM
  const comicKeyHex = "00112233445566778899aabbccddeeff";
  const gcmIv = new Uint8Array(12).fill(0x33);
  const jpegPayload = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]);
  const subtle = getSubtle();
  const gcmKey = await subtle.importKey(
    "raw",
    new Uint8Array(comicKeyHex.match(/../g).map((h) => parseInt(h, 16))),
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );
  const ct = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv: gcmIv }, gcmKey, jpegPayload));
  const combined = new Uint8Array(gcmIv.length + ct.length);
  combined.set(gcmIv, 0);
  combined.set(ct, gcmIv.length);

  const decBuf = await decryptComicImage(combined.buffer, comicKeyHex);
  assert.deepEqual(new Uint8Array(decBuf), jpegPayload);
  assert.equal(sniffImageMime(decBuf), "image/jpeg");
});

test("sign: signRequest produces valid x-argus, x-ladon, x-khronos, and X-SS-STUB", async () => {
  const url = "https://reading.snssdk.com/reading/bookapi/detail/v?device_id=123456&version_name=7.0.1.32&book_id=999";
  const headers = await signRequest(url, '{"a":1}');
  assert.ok(headers["x-argus"].length > 20);
  assert.ok(headers["x-ladon"].length > 20);
  assert.match(headers["x-khronos"], /^\d{10}$/);
  assert.match(headers["x-ss-req-ticket"], /^\d{13}$/);
  assert.equal(headers["X-SS-STUB"], md5('{"a":1}'));

  const argusBytes = new Uint8Array(b64decode(headers["x-argus"]));
  assert.deepEqual([...argusBytes.slice(0, 2)], [242, 129]);
});

test("font & text helpers: font cipher decryption, htmlToPlainText, formatDateTime, hdCover, scopeCss", () => {
  assert.deepEqual(listSupportedFonts(), ["DNMrHsV173Pd4pgy", "fKts9tCXDjS49UhH", "_search"]);
  // 58344 = 0xE3E8 -> 'D' in DNMrHsV173Pd4pgy, '体' in fKts9tCXDjS49UhH
  assert.equal(decryptFontText("\uE3E8\uE3E9测试", "DNMrHsV173Pd4pgy"), "D在测试");
  assert.equal(decryptFontText("\uE3E8\uE3E9", "fKts9tCXDjS49UhH"), "体y");

  const txt = htmlToPlainText(
    "<article><h1>第一章 初遇</h1><p>第一段&amp;内容。</p><p>第二段&nbsp;内容。</p></article>",
    "第一章 初遇"
  );
  assert.equal(txt, "第一段&内容。\n\n第二段 内容。");

  assert.equal(formatDateTime(1700000000000), "2023-11-15 06:13:20");
  assert.equal(
    hdCover("https://p3-reading-sign.fqnovelpic.com/novel-pic/abc~tplv-resize:225:0.image?x=1"),
    "https://p6-novel.byteimg.com/origin/novel-pic/abc"
  );
  assert.equal(scopeCss("body { color: red; margin: 4px; } p { text-indent: 2em; }", "#reader"),
    ":where(#reader){ margin: 4px; }:where(#reader) p{ text-indent: 2em; }"
  );
  assert.equal(isAllowedImageUrl("https://p3-novel.byteimg.com/origin/a.jpg"), true);
  assert.equal(isAllowedImageUrl("http://127.0.0.1/secret"), false);
  assert.equal(isAllowedImageUrl("https://evil.example.com/a.jpg"), false);
});

test("router & edge-functions: full mocked end-to-end API flow + KV + API key auth", async () => {
  const kvStore = new Map();
  const mockKV = {
    async get(k) { return kvStore.get(k) ?? null; },
    async put(k, v) { kvStore.set(k, v); },
    async delete(k) { kvStore.delete(k); },
  };

  const chapterKeyBytes = new Uint8Array(16).fill(0x7a);
  const keyRespIv = new Uint8Array(16).fill(0x22);
  const encryptedKeyForClient = await encryptAesCbc(SHARED_KEY, keyRespIv, chapterKeyBytes);

  const chapterHtml = "<article><h1>第1章</h1><p>正文测试段落</p></article>";
  const chapterIv = new Uint8Array(16).fill(0x55);
  const encryptedChapter = await encryptAesCbc(
    chapterKeyBytes.buffer,
    chapterIv,
    new Uint8Array(await gzip(chapterHtml))
  );

  const mockFetch = async (url) => {
    const u = new URL(url);
    if (u.pathname.includes("/device_register")) {
      return new Response(JSON.stringify({
        device_id: 9876543210,
        device_id_str: "9876543210",
        install_id_str: "1234567890",
      }));
    }
    if (u.pathname.includes("/privilege/add")) {
      return new Response(JSON.stringify({ code: 0, data: { expire_time: "2099-01-01" } }));
    }
    if (u.pathname.includes("/crypt/registerkey")) {
      return new Response(JSON.stringify({ code: 0, data: { key: encryptedKeyForClient, keyver: 7 } }));
    }
    if (u.pathname.includes("/bookapi/search/tab/v")) {
      return new Response(JSON.stringify({
        code: 0,
        search_tabs: [{
          tab_type: 1,
          title: "书籍",
          passback: 10,
          has_more: true,
          data: [{
            show_type: 110,
            book_data: [{
              book_id: "7143038691944959011",
              book_name: "十日终焉",
              author: "杀虫队队员",
              thumb_url: "https://p3-novel.byteimg.com/cover.jpg",
              abstract: "简介",
              creation_status: "0",
              word_number: "2000000",
              score: "9.8",
            }],
          }],
        }],
      }));
    }
    if (u.pathname.includes("/bookapi/detail/v")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          book_id: "7143038691944959011",
          book_name: "十日终焉",
          author: "杀虫队队员",
          thumb_url: "https://p3-novel.byteimg.com/cover.jpg",
          abstract: "简介",
          creation_status: "0",
          word_number: 2000000,
          last_chapter_first_pass_time: 1700000000,
        },
      }));
    }
    if (u.pathname.includes("/bookapi/directory/all_items/v")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          item_data_list: [{
            item_id: "10001",
            title: "第1章",
            first_pass_time: 1700000000,
            chapter_word_number: 3000,
            volume_name: "第一卷",
          }],
        },
      }));
    }
    if (u.pathname.includes("/reader/full/v")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          item_id: "10001",
          key_version: 7,
          compress_status: 1,
          content: encryptedChapter,
          novel_data: { title: "第1章", book_id: "7143038691944959011" },
        },
      }));
    }
    if (u.pathname.includes("/reader/batch_full/v")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          "10001": {
            code: 0,
            key_version: 7,
            compress_status: 1,
            content: encryptedChapter,
            novel_data: { title: "第1章", book_id: "7143038691944959011" },
          },
        },
      }));
    }
    if (u.pathname.includes("/bookapi/audio/toneinfo/")) {
      return new Response(JSON.stringify({
        code: 0,
        data: { tts_tones: [{ id: 1, title: "温柔女声", tone_gender: 2 }] },
      }));
    }
    if (u.pathname.includes("/bookapi/new_category/front/v")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          hot_category: [{ id: 7, name: "玄幻", tag: 1, dim: "1048576", cover: "https://p3-novel.byteimg.com/cat7.png" }],
          down_category: [
            { id: 7, name: "玄幻", tag: 1, dim: "1048576" },
            { id: 19, name: "系统", tag: 0, dim: "2097152" },
            { id: 91, name: "多女主", tag: 0, dim: "3145728" },
            { id: 47, name: "文学小说", tag: 0, dim: "1" },
          ],
        },
      }));
    }
    if (u.pathname.includes("/api/author/book/category_list/v0")) {
      return new Response(JSON.stringify({
        code: 0,
        data: [
          { category_id: 7, name: "玄幻", label: "主分类" },
          { category_id: 257, name: "玄幻脑洞", label: "主题" },
        ],
      }));
    }
    if (u.pathname.includes("/bookapi/new_category/landing/v")) {
      const wn = u.searchParams.get("word_number");
      const allMockBooks = [
        {
          book_id: "7143038691944959001",
          book_name: "短篇20万",
          author: "作者1",
          thumb_url: "https://p3-novel.byteimg.com/cover1.jpg",
          abstract: "简介1",
          creation_status: "0",
          gender: "1",
          word_number: "200000",
          score: "8.5",
          category: "玄幻",
          last_chapter_title: "第80章",
          last_chapter_first_pass_time: 1700000000,
        },
        {
          book_id: "7143038691944959002",
          book_name: "中篇80万",
          author: "作者2",
          thumb_url: "https://p3-novel.byteimg.com/cover2.jpg",
          abstract: "简介2",
          creation_status: "1",
          gender: "1",
          word_number: "800000",
          score: "9.0",
          category: "玄幻",
          last_chapter_title: "第300章",
          last_chapter_first_pass_time: 1700000000,
        },
        {
          book_id: "7143038691944959011",
          book_name: "十日终焉",
          author: "杀虫队队员",
          thumb_url: "https://p3-novel.byteimg.com/cover.jpg",
          abstract: "简介",
          creation_status: "0",
          gender: "1",
          word_number: "2200000",
          score: "9.8",
          category: "玄幻",
          last_chapter_title: "第500章",
          last_chapter_first_pass_time: 1700000000,
        },
      ];
      const filteredMock =
        wn === "4"
          ? allMockBooks.filter((b) => Number(b.word_number) < 300000)
          : wn === "3"
            ? []
            : wn === "2"
              ? allMockBooks.filter((b) => Number(b.word_number) >= 1000000 && Number(b.word_number) < 3000000)
              : allMockBooks;
      return new Response(JSON.stringify({
        code: 0,
        data: {
          category: { id: 7, name: "玄幻" },
          offset: 10,
          has_more: false,
          book_info: filteredMock,
          rule: {
            echo_book_status: u.searchParams.get("book_status"),
            echo_word_number: wn,
            echo_sort_by: u.searchParams.get("sort_by"),
          },
        },
      }));
    }
    if (u.pathname.includes("/api/author/library/book_list/v0")) {
      return new Response(JSON.stringify({
        code: 0,
        data: {
          total_count: 100,
          book_list: [{
            book_id: "7143038691944959011",
            book_name: "\uE3E8测试", // '体' in fKts9tCXDjS49UhH
            author: "作者A",
            abstract: "简介Web",
            creation_status: Number(u.searchParams.get("creation_status") === "0" ? 0 : 1),
            word_count: "45.5万字",
            read_count: "12.3万人在读",
            thumb_url: "https://p3-novel.byteimg.com/cover.jpg",
            last_chapter_time: "1700000000",
          }],
        },
      }));
    }
    if (u.pathname.includes("/reading/bookapi/echo_proxy")) {
      return new Response(JSON.stringify({
        code: 0,
        has_api_key: u.searchParams.has("api_key"),
        foo: u.searchParams.get("foo"),
      }));
    }
    return new Response("Not Found", { status: 404 });
  };

  const env = { FQ_KV: mockKV, FQ_API_KEY: "secret-123" };
  const dm = new DeviceManager(env, mockFetch);
  const client = new FanqieClient(env, mockFetch, dm);
  const opts = { deviceManager: dm, client, fetch: mockFetch };

  // 1. Unauthorized without API key
  const unauthRes = await handleRequest(new Request("https://fq.example.com/api/search?query=十日终焉"), env, opts);
  assert.equal(unauthRes.status, 401);

  // 2. Health endpoint is public
  const healthRes = await handleRequest(new Request("https://fq.example.com/api/health"), env, opts);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.code, 0);
  assert.equal(healthJson.data.device.kv_enabled, true);

  // 3. Search with X-API-Key
  const searchRes = await handleRequest(
    new Request("https://fq.example.com/search?query=十日终焉", { headers: { "X-API-Key": "secret-123" } }),
    env,
    opts
  );
  const searchJson = await searchRes.json();
  assert.equal(searchJson.code, 0);
  assert.equal(searchJson.data.books[0].title, "十日终焉");
  assert.ok(kvStore.has("fq:device:v1"));

  // 4. Book info + Catalog
  const infoRes = await handleRequest(
    new Request("https://fq.example.com/info?book_id=7143038691944959011&with_catalog=1&api_key=secret-123"),
    env,
    opts
  );
  const infoJson = await infoRes.json();
  assert.equal(infoJson.data.status, "完结");
  assert.equal(infoJson.data.chapter_list[0].item_id, "10001");

  // 5. Decrypted single chapter content (format=both)
  const contentRes = await handleRequest(
    new Request("https://fq.example.com/content?item_id=10001&format=both", {
      headers: { Authorization: "Bearer secret-123" },
    }),
    env,
    opts
  );
  const contentJson = await contentRes.json();
  assert.equal(contentJson.code, 0);
  assert.equal(contentJson.data.content, chapterHtml);
  assert.equal(contentJson.data.text, "正文测试段落");

  // 6. Batch chapter POST
  const batchRes = await handleRequest(
    new Request("https://fq.example.com/api/chapter/batch", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": "secret-123" },
      body: JSON.stringify({ item_ids: ["10001"], format: "text" }),
    }),
    env,
    opts
  );
  const batchJson = await batchRes.json();
  assert.equal(batchJson.data["10001"].content, "正文测试段落");

  // 7. Audio tones
  const tonesRes = await handleRequest(
    new Request("https://fq.example.com/api/audio/tones?book_id=7143038691944959011&api_key=secret-123"),
    env,
    opts
  );
  const tonesJson = await tonesRes.json();
  assert.equal(tonesJson.data[0].name, "温柔女声");

  // 7b. Unified Category List & Books (App + Web + Auto + Proxy api_key stripping)
  const catAppRes = await handleRequest(
    new Request("https://fq.example.com/api/category/list?gender=1&source=app&api_key=secret-123"),
    env,
    opts
  );
  const catAppJson = await catAppRes.json();
  assert.equal(catAppJson.code, 0);
  assert.equal(catAppJson.data.source, "app");
  assert.equal(catAppJson.data.categories.length, 4); // deduplicated with dim labels
  assert.deepEqual(
    catAppJson.data.categories.map((c) => c.label),
    ["主题", "情节", "角色", "主分类"]
  );

  const catWebRes = await handleRequest(
    new Request("https://fq.example.com/api/category/list?gender=1&source=web&api_key=secret-123"),
    env,
    opts
  );
  const catWebJson = await catWebRes.json();
  assert.equal(catWebJson.data.source, "web");
  assert.equal(catWebJson.data.categories[0].label, "主分类");

  // App lt30 -> native word_number=4
  const booksLt30Res = await handleRequest(
    new Request("https://fq.example.com/api/category/books?category_id=7&gender=1&source=app&word_count=lt30&api_key=secret-123"),
    env,
    opts
  );
  const booksLt30Json = await booksLt30Res.json();
  assert.equal(booksLt30Json.data.upstream_rule.echo_word_number, "4");
  assert.equal(booksLt30Json.data.books.length, 1);
  assert.equal(booksLt30Json.data.books[0].book_id, "7143038691944959001");

  // App gt200 -> word_number=0 + server filter >= 2,000,000
  const booksAppRes = await handleRequest(
    new Request("https://fq.example.com/api/category/books?category_id=7&gender=1&source=app&status=3&word_count=gt200&sort=score&api_key=secret-123"),
    env,
    opts
  );
  const booksAppJson = await booksAppRes.json();
  assert.equal(booksAppJson.code, 0);
  assert.equal(booksAppJson.data.source, "app");
  assert.equal(booksAppJson.data.upstream_rule.echo_book_status, "3");
  assert.equal(booksAppJson.data.upstream_rule.echo_word_number, "0");
  assert.equal(booksAppJson.data.upstream_rule.echo_sort_by, "12");
  assert.equal(booksAppJson.data.books.length, 1);
  assert.equal(booksAppJson.data.books[0].title, "十日终焉");

  // App gt50 -> filters out 20万 book, keeps 80万 & 220万
  const booksGt50Res = await handleRequest(
    new Request("https://fq.example.com/api/category/books?category_id=7&gender=1&source=app&word_count=gt50&api_key=secret-123"),
    env,
    opts
  );
  const booksGt50Json = await booksGt50Res.json();
  assert.equal(booksGt50Json.data.books.length, 2);
  assert.ok(booksGt50Json.data.books.every((b) => b.word_count >= 500000));

  const booksWebRes = await handleRequest(
    new Request("https://fq.example.com/api/category/books?category_id=7&gender=1&source=auto&status=0&word_count=30-50&sort=word&api_key=secret-123"),
    env,
    opts
  );
  const booksWebJson = await booksWebRes.json();
  assert.equal(booksWebJson.code, 0);
  assert.equal(booksWebJson.data.source, "web");
  assert.equal(booksWebJson.data.books[0].title, "体测试"); // decrypted via fKts9tCXDjS49UhH
  assert.equal(booksWebJson.data.books[0].word_count, 455000);
  assert.equal(booksWebJson.data.books[0].status, "完结");

  const proxyRes = await handleRequest(
    new Request("https://fq.example.com/reading/bookapi/echo_proxy/?foo=bar&api_key=secret-123"),
    env,
    opts
  );
  const proxyJson = await proxyRes.json();
  assert.equal(proxyJson.foo, "bar");
  assert.equal(proxyJson.has_api_key, false);

  // 8. SSRF protection on comic image proxy
  const ssrfRes = await handleRequest(
    new Request("https://fq.example.com/api/comic/image?url=http://169.254.169.254/latest/meta-data/&api_key=secret-123"),
    env,
    opts
  );
  assert.equal(ssrfRes.status, 502);

  // 8b. Device info & full fingerprint + manual device refresh
  const devInfoRes = await handleRequest(
    new Request("https://fq.example.com/api/device/info", { headers: { "X-API-Key": "secret-123" } }),
    env,
    opts
  );
  const devInfoJson = await devInfoRes.json();
  assert.equal(devInfoJson.code, 0);
  assert.equal(devInfoJson.data.device_id, "9876543210");
  assert.ok(devInfoJson.data.fingerprint?.cdid);
  assert.ok(devInfoJson.data.fingerprint?.openudid);
  assert.ok(Array.isArray(devInfoJson.data.fingerprint?.ipv6_list));

  const oldCdid = devInfoJson.data.fingerprint.cdid;
  const refreshRes = await handleRequest(
    new Request("https://fq.example.com/api/device/refresh", {
      method: "POST",
      headers: { "X-API-Key": "secret-123" },
    }),
    env,
    opts
  );
  const refreshJson = await refreshRes.json();
  assert.equal(refreshJson.code, 0);
  assert.ok(refreshJson.data.fingerprint?.cdid);
  assert.notEqual(refreshJson.data.fingerprint.cdid, oldCdid);

  // 9b. Client distribution endpoints: /api/legado.json and /api/fqweb-edge-helper.user.js (public, dynamic origin)
  const legadoRes = await handleRequest(
    new Request("https://demo.example.org/api/legado.json?api_key=custom-k"),
    env,
    opts
  );
  assert.equal(legadoRes.status, 200);
  assert.match(legadoRes.headers.get("content-type") || "", /application\/json/);
  const legadoArr = await legadoRes.json();
  assert.ok(Array.isArray(legadoArr) && legadoArr.length === 1);
  assert.equal(legadoArr[0].bookSourceUrl, "https://demo.example.org");
  assert.ok(legadoArr[0].searchUrl.startsWith("https://demo.example.org/api/search"));
  assert.ok(legadoArr[0].exploreUrl.includes("https://demo.example.org"));
  assert.ok(!legadoArr[0].exploreUrl.includes("novel.snssdk.com"));
  assert.ok(!legadoArr[0].exploreUrl.includes("fanqienovel.com"));
  assert.equal(JSON.parse(legadoArr[0].header)["X-API-Key"], "custom-k");

  const usRes = await handleRequest(
    new Request("https://demo.example.org/api/fqweb-edge-helper.user.js?api_key=custom-k"),
    env,
    opts
  );
  assert.equal(usRes.status, 200);
  assert.match(usRes.headers.get("content-type") || "", /application\/javascript/);
  const usText = await usRes.text();
  assert.ok(usText.includes("// ==UserScript=="));
  assert.ok(usText.includes('apiBase: "https://demo.example.org"'));
  assert.ok(usText.includes('apiKey: "custom-k"'));
  assert.ok(usText.includes("// @connect      demo.example.org"));
  assert.ok(usText.includes("// @downloadURL  https://demo.example.org/api/fqweb-edge-helper.user.js"));
  new vm.Script(usText);
  assert.ok(usText.includes("playAudioHlsMse"));
  assert.ok(usText.includes("fmp4SegToWebmClusters"));
  assert.ok(usText.includes("item.hls_url"));
  assert.ok(usText.includes("item.stream_url"));
  assert.ok(!usText.includes("const srcUrl = item?.urls?.[0]"));

  // 9. EdgeOne Pages Function wrappers smoke check (/api and /api/*)
  const apiRootRes = await edgeApiIndexHandler({
    request: new Request("https://fq.example.com/api"),
    env: {},
  });
  assert.equal(apiRootRes.status, 200);
  const apiRootJson = await apiRootRes.json();
  assert.equal(apiRootJson.code, 0);
  assert.ok(Array.isArray(apiRootJson.data.endpoints));

  const pagesRes = await edgeApiHandler({
    request: new Request("https://fq.example.com/api/font/decrypt?text=%EE%8F%A8&font_id=DNMrHsV173Pd4pgy"),
    env: {},
  });
  const pagesJson = await pagesRes.json();
  assert.equal(pagesJson.code, 0);
  assert.equal(pagesJson.data.decrypted, "D");
});

test("standalone dist/edgeone-edge-function.js runs cleanly in simulated EdgeOne runtime", async () => {
  const code = await readFile(path.join(rootDir, "dist", "edgeone-edge-function.js"), "utf8");
  let fetchListener = null;

  const sandbox = {
    addEventListener(type, fn) {
      if (type === "fetch") fetchListener = fn;
    },
    crypto: globalThis.crypto,
    fetch: globalThis.fetch,
    Request,
    Response,
    Headers,
    URL,
    URLSearchParams,
    TextEncoder,
    TextDecoder,
    // Intentionally omit ReadableStream / CompressionStream / DecompressionStream
    // to match strict EdgeOne runtime constraints
    atob,
    btoa,
    console,
    setTimeout,
    clearTimeout,
  };
  sandbox.globalThis = sandbox;

  vm.runInNewContext(code, sandbox);
  assert.equal(typeof fetchListener, "function");

  let responsePromise;
  fetchListener({
    request: new Request("https://edge.example.com/api/font/decrypt?text=%EE%8F%A8%EE%8F%A9&font_id=DNMrHsV173Pd4pgy"),
    respondWith(p) {
      responsePromise = p;
    },
  });

  const res = await responsePromise;
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.code, 0);
  assert.equal(body.data.decrypted, "D在");

  // Also verify embedded HTML homepage at / for browser Accept header
  let homePromise;
  fetchListener({
    request: new Request("https://edge.example.com/", { headers: { Accept: "text/html" } }),
    respondWith(p) {
      homePromise = p;
    },
  });
  const homeRes = await homePromise;
  assert.equal(homeRes.status, 200);
  assert.match(homeRes.headers.get("content-type") || "", /text\/html/);
  const homeHtml = await homeRes.text();
  assert.ok(homeHtml.includes("一键测试全部接口"));
  assert.ok(homeHtml.includes("手动重置设备"));
});

test("cenc: in-place CENC AES-128-CTR MP4 decryption & HTTP Range helper", async () => {
  const keyHex = "00112233445566778899aabbccddeeff";
  const keyBytes = new Uint8Array(keyHex.match(/../g).map((h) => parseInt(h, 16)));
  const iv0 = new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88]);
  const samplePlain = new TextEncoder().encode("HELLO_CENC_AUDIO_SAMPLE_DATA_0123456789!");

  const counter = new Uint8Array(16);
  counter.set(iv0);
  const cryptoKey = await getSubtle().importKey("raw", keyBytes, { name: "AES-CTR" }, false, ["encrypt"]);
  const encryptedSample = new Uint8Array(
    await getSubtle().encrypt({ name: "AES-CTR", counter, length: 64 }, cryptoKey, samplePlain)
  );

  // Build minimal valid ISOBMFF MP4: ftyp + moov(trak(stbl(stsd(enca + sinf/frma) + stsz + stsc + stco) + senc)) + mdat
  const te = new TextEncoder();
  const box = (type, payload) => {
    const out = new Uint8Array(8 + payload.length);
    new DataView(out.buffer).setUint32(0, out.length, false);
    out.set(te.encode(type), 4);
    out.set(payload, 8);
    return out;
  };
  const concat = (...arrs) => {
    const out = new Uint8Array(arrs.reduce((s, a) => s + a.length, 0));
    let o = 0;
    for (const a of arrs) { out.set(a, o); o += a.length; }
    return out;
  };
  const u32 = (n) => {
    const b = new Uint8Array(4);
    new DataView(b.buffer).setUint32(0, n, false);
    return b;
  };

  const ftyp = box("ftyp", concat(te.encode("isom"), u32(512), te.encode("isommp41")));
  const frma = box("frma", te.encode("mp4a"));
  const sinf = box("sinf", frma);
  // enca sample entry has 28 bytes of fixed AudioSampleEntry header after 8-byte box header before sinf
  const enca = box("enca", concat(new Uint8Array(28), sinf));
  const stsd = box("stsd", concat(u32(0), u32(1), enca));
  const stsz = box("stsz", concat(u32(0), u32(samplePlain.length), u32(1)));
  const stsc = box("stsc", concat(u32(0), u32(1), u32(1), u32(1), u32(1)));
  const stcoPlaceholder = box("stco", concat(u32(0), u32(1), u32(0)));
  const stbl = box("stbl", concat(stsd, stsz, stsc, stcoPlaceholder));
  const senc = box("senc", concat(u32(0), u32(1), iv0));
  const trak = box("trak", concat(stbl, senc));
  const moov = box("moov", trak);
  const mdatPayloadOffset = ftyp.length + moov.length + 8;

  // Patch stco chunk 0 offset in moov before combining
  const mp4 = concat(ftyp, moov, box("mdat", encryptedSample));
  const stcoIdx = Buffer.from(mp4).indexOf("stco");
  new DataView(mp4.buffer).setUint32(stcoIdx + 12, mdatPayloadOffset, false);

  const decrypted = await decryptCencMp4InPlace(mp4, keyHex);
  const decSample = decrypted.slice(mdatPayloadOffset, mdatPayloadOffset + samplePlain.length);
  assert.equal(new TextDecoder().decode(decSample), "HELLO_CENC_AUDIO_SAMPLE_DATA_0123456789!");

  const headText = Buffer.from(decrypted.slice(0, mdatPayloadOffset)).toString("latin1");
  assert.equal(headText.includes("enca"), false);
  assert.equal(headText.includes("sinf"), false);
  assert.equal(headText.includes("senc"), false);
  assert.equal(headText.includes("mp4a"), true);

  const r200 = buildRangeResponse(decrypted, "audio/mp4");
  assert.equal(r200.status, 200);
  assert.equal(r200.headers.get("accept-ranges"), "bytes");

  const r206 = buildRangeResponse(decrypted, "audio/mp4", "bytes=0-15");
  assert.equal(r206.status, 206);
  assert.equal(r206.headers.get("content-range"), `bytes 0-15/${decrypted.length}`);
  assert.equal((await r206.arrayBuffer()).byteLength, 16);

  const r416 = buildRangeResponse(decrypted, "audio/mp4", "bytes=999999-1000000");
  assert.equal(r416.status, 416);
});

test("router & clients: short drama / audio stream / multi-type category & legado-e.json distribution", async () => {
  const dramaVideoBytes = new TextEncoder().encode("FAKE_MP4_STREAM_BYTES");
  const audioBytes = new TextEncoder().encode("FAKE_M4A_STREAM_BYTES");
  const mockKV = { async get() { return null; }, async put() {} };
  const env = { FQ_KV: mockKV };
  let lastCategoryQuery = null;

  const mockFetch = async (url) => {
    const u = new URL(url);
    if (u.pathname.includes("/device_register")) {
      return new Response(JSON.stringify({ device_id_str: "111222", install_id_str: "333444" }));
    }
    if (u.pathname.includes("/privilege/add")) {
      return new Response(JSON.stringify({ code: 0 }));
    }
    if (u.pathname.includes("/crypt/registerkey")) {
      return new Response(JSON.stringify({ code: 0, data: { key: "", keyver: 1 } }));
    }
    if (u.pathname.includes("/bookapi/search/tab/v")) {
      return new Response(JSON.stringify({
        code: 0,
        search_tabs: [{
          tab_type: 11,
          title: "短剧",
          has_more: false,
          data: [{
            show_type: 369,
            video_data: [{
              series_id: "7712756416481610777",
              vid: "7712759328511364120",
              title: "再婚关系",
              copyright: "片刻之间",
              video_desc: "短剧简介",
              cover: "https://p3-novel.byteimg.com/drama.jpg",
              episode_cnt: 69,
              score: "8.1",
              sub_title: "都市日常·9492万热度",
            }],
          }],
        }],
      }));
    }
    if (u.pathname.includes("/bookapi/new_category/landing/v")) {
      lastCategoryQuery = Object.fromEntries(u.searchParams.entries());
      return new Response(JSON.stringify({
        code: 0,
        data: {
          has_more: true,
          offset: 1,
          video_info: [{
            series_id: "7712756416481610777",
            vid: "7712759328511364120",
            title: "再婚关系",
            copyright: "片刻之间",
            video_desc: "短剧分类测试",
            cover: "https://p3-novel.byteimg.com/drama.jpg",
            episode_cnt: 69,
            score: "8.1",
          }],
        },
      }));
    }
    if (u.pathname.includes("/reader/audio/playinfo/")) {
      const tid = u.searchParams.get("tone_id");
      if (tid === "0") {
        return new Response(JSON.stringify({ code: 101019, message: "NO_THIS_TONE", data: [] }));
      }
      return new Response(JSON.stringify({
        code: 0,
        data: [{
          item_id: "10001",
          vid: "v_audio_1",
          main_url: "https://v3-novelapp.fqnovelvod.com/mock-audio.m4a",
          is_encrypt: false,
        }],
      }));
    }
    if (u.pathname.includes("/bookapi/audio/toneinfo/")) {
      return new Response(JSON.stringify({
        code: 0,
        data: { tts_tones: [{ id: 97, title: "升级版", tone_gender: 0 }] },
      }));
    }
    if (u.hostname === "v3-novelapp.fqnovelvod.com") {
      return new Response(audioBytes, { status: 200, headers: { "Content-Type": "audio/mp4" } });
    }
    if (u.pathname.includes("/detail")) {
      return new Response('"vid_list":["v1_mockToken1234567"]');
    }
    if (u.pathname.includes("/fallback-play-info")) {
      return new Response(JSON.stringify({ main_url: "https://v26-hgweb.qznovelvod.com/ep0.mp4" }));
    }
    if (u.hostname === "v26-hgweb.qznovelvod.com") {
      return new Response(dramaVideoBytes, { status: 200, headers: { "Content-Type": "video/mp4" } });
    }
    return new Response("not found", { status: 404 });
  };
  const opts = { fetch: mockFetch };

  // 1. Search with type=drama -> tab_type=11 + video_data normalized
  const sDrama = await handleRequest(new Request("https://fq.example.com/api/search?query=重生&type=drama"), env, opts);
  const sDramaJson = await sDrama.json();
  assert.equal(sDramaJson.data.tab_type, 11);
  assert.equal(sDramaJson.data.books[0].book_id, "7712756416481610777");
  assert.equal(sDramaJson.data.books[0].media_type, "drama");
  assert.equal(sDramaJson.data.books[0].episode_cnt, 69);

  // 2. Category books with type=drama -> genre_type=130 + video_info normalized
  const cDrama = await handleRequest(new Request("https://fq.example.com/api/category/books?category_id=261&type=drama"), env, opts);
  const cDramaJson = await cDrama.json();
  assert.equal(lastCategoryQuery.genre_type, "130");
  assert.equal(cDramaJson.data.type, "drama");
  assert.equal(cDramaJson.data.genre_type, "130");
  assert.equal(cDramaJson.data.books[0].media_type, "drama");

  // 3. Audio playinfo fallback tone + stream proxy
  const aPlay = await handleRequest(new Request("https://fq.example.com/api/audio/playinfo?item_id=10001&book_id=7143"), env, opts);
  const aPlayJson = await aPlay.json();
  assert.equal(aPlayJson.data[0].tone_id, "97");
  assert.ok(aPlayJson.data[0].stream_url.includes("/api/audio/stream?"));

  const aStream = await handleRequest(new Request("https://fq.example.com/api/audio/stream?item_id=10001&book_id=7143", { headers: { Range: "bytes=0-3" } }), env, opts);
  assert.equal(aStream.status, 206);
  assert.equal(await aStream.text(), "FAKE");

  // 4. Short drama stream public fallback (ep0 -> 302 redirect) + HLS fMP4 endpoints
  const vStream = await handleRequest(new Request("https://fq.example.com/api/video/stream?item_id=7712759328511364120&series_id=7712756416481610777&index=0"), env, opts);
  assert.equal(vStream.status, 302);
  assert.equal(vStream.headers.get("location"), "https://v26-hgweb.qznovelvod.com/ep0.mp4");

  const vPlayinfo = await handleRequest(new Request("https://fq.example.com/api/video/playinfo?item_id=7712759328511364120&series_id=7712756416481610777&index=0"), env, opts);
  const vPlayJson = await vPlayinfo.json();
  assert.ok(vPlayJson.data.hls_url.includes("/api/video/play.m3u8?"));

  // 5. legado-e.json distribution (4 specialized sources + valid JS blocks)
  const eRes = await handleRequest(new Request("https://sigma.example.org/api/legado-e.json?api_key=sig-key"), env, opts);
  assert.equal(eRes.status, 200);
  const eArr = await eRes.json();
  assert.equal(eArr.length, 4);
  assert.deepEqual(eArr.map((s) => s.bookSourceType), [0, 2, 1, 4]);
  assert.equal(new Set(eArr.map((s) => s.bookSourceUrl)).size, 4);
  const videoSrc = eArr.find((s) => s.bookSourceType === 4);
  assert.ok(videoSrc.ruleContent.content.includes("d.public_fallback_url || d.hls_url"));
  for (const src of eArr) {
    assert.ok(src.bookSourceUrl.startsWith("https://sigma.example.org#"));
    assert.equal(JSON.parse(src.header)["X-API-Key"], "sig-key");
    if (src.exploreUrl?.startsWith("@js:")) {
      new vm.Script(src.exploreUrl.slice(4));
    }
    for (const rule of [src.ruleToc?.chapterList, src.ruleContent?.content]) {
      const m = /^<js>([\s\S]*)<\/js>$/.exec(String(rule || "").trim());
      if (m) new vm.Script(m[1]);
    }
    if (src.loginUrl) new vm.Script(src.loginUrl);
  }
});

test("cenc & router HLS fMP4: parseMp4ForHls, decrypted seg.mp4 via Range, and /api/video + /api/audio play.m3u8", async () => {
  const keyHex = "00112233445566778899aabbccddeeff";
  const keyBytes = new Uint8Array(keyHex.match(/../g).map((h) => parseInt(h, 16)));
  const iv0 = new Uint8Array([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08]);
  const iv1 = new Uint8Array([0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18]);
  const sample0 = new TextEncoder().encode("SAMPLE_0_PLAINTEXT_FRAME!");
  const sample1 = new TextEncoder().encode("SAMPLE_1_PLAINTEXT_FRAME!");

  const cryptoKey = await getSubtle().importKey("raw", keyBytes, { name: "AES-CTR" }, false, ["encrypt"]);
  const encSample = async (iv, plain) => {
    const ctr = new Uint8Array(16);
    ctr.set(iv);
    return new Uint8Array(await getSubtle().encrypt({ name: "AES-CTR", counter: ctr, length: 64 }, cryptoKey, plain));
  };
  const enc0 = await encSample(iv0, sample0);
  const enc1 = await encSample(iv1, sample1);

  const te = new TextEncoder();
  const box = (type, ...parts) => {
    const len = 8 + parts.reduce((s, p) => s + p.length, 0);
    const out = new Uint8Array(len);
    new DataView(out.buffer).setUint32(0, len, false);
    out.set(te.encode(type), 4);
    let o = 8;
    for (const p of parts) { out.set(p, o); o += p.length; }
    return out;
  };
  const u32 = (n) => {
    const b = new Uint8Array(4);
    new DataView(b.buffer).setUint32(0, n, false);
    return b;
  };
  const tkhdPayload = new Uint8Array(84);
  new DataView(tkhdPayload.buffer).setUint32(0, 0x00000007, false);
  new DataView(tkhdPayload.buffer).setUint32(12, 1, false);
  new DataView(tkhdPayload.buffer).setUint32(20, 2000, false);

  const mvhdPayload = new Uint8Array(100);
  new DataView(mvhdPayload.buffer).setUint32(12, 1000, false);
  new DataView(mvhdPayload.buffer).setUint32(16, 2000, false);

  const mdhdPayload = new Uint8Array(24);
  new DataView(mdhdPayload.buffer).setUint32(12, 44100, false);
  new DataView(mdhdPayload.buffer).setUint32(16, 44100, false);

  const hdlr = box("hdlr", u32(0), u32(0), te.encode("soun"), u32(0), u32(0), u32(0), te.encode("Sound\0"));
  const frma = box("frma", te.encode("mp4a"));
  const sinf = box("sinf", frma);
  const enca = box("enca", new Uint8Array(28), sinf);
  const stsd = box("stsd", u32(0), u32(1), enca);
  const stts = box("stts", u32(0), u32(1), u32(2), u32(22050));
  const stsz = box("stsz", u32(0), u32(0), u32(2), u32(enc0.length), u32(enc1.length));
  const stsc = box("stsc", u32(0), u32(1), u32(1), u32(2), u32(1));
  const stcoPlaceholder = box("stco", u32(0), u32(1), u32(0));
  const stbl = box("stbl", stsd, stts, stsz, stsc, stcoPlaceholder);
  const vmhdOrSmhd = box("smhd", u32(0), u32(0));
  const minf = box("minf", vmhdOrSmhd, stbl);
  const mdia = box("mdia", box("mdhd", mdhdPayload), hdlr, minf);
  const senc = box("senc", u32(0), u32(2), iv0, iv1);
  const trak = box("trak", box("tkhd", tkhdPayload), mdia, senc);
  const moov = box("moov", box("mvhd", mvhdPayload), trak);
  const ftyp = box("ftyp", te.encode("isom"), u32(512), te.encode("isommp41"));

  const mdatPayloadOff = ftyp.length + moov.length + 8;
  const fullMp4 = new Uint8Array(mdatPayloadOff + enc0.length + enc1.length);
  fullMp4.set(ftyp, 0);
  fullMp4.set(moov, ftyp.length);
  const mdat = box("mdat", enc0, enc1);
  fullMp4.set(mdat, ftyp.length + moov.length);
  const stcoIdx = Buffer.from(fullMp4).indexOf("stco");
  new DataView(fullMp4.buffer).setUint32(stcoIdx + 12, mdatPayloadOff, false);

  const probe = inspectMp4MoovEnd(fullMp4);
  assert.equal(probe.complete, true);
  assert.equal(probe.moovEnd, ftyp.length + moov.length);

  const parsed = parseMp4ForHls(fullMp4.subarray(0, probe.moovEnd));
  assert.equal(parsed.segments.length, 1);
  const initText = Buffer.from(parsed.initMp4).toString("latin1");
  assert.equal(initText.includes("mvex"), true);
  assert.equal(initText.includes("trex"), true);
  assert.equal(initText.includes("mp4a"), true);
  assert.equal(initText.includes("enca"), false);

  const m3u8 = renderHlsPlaylist(parsed.segments, "https://example.org/init.mp4", (i) => `https://example.org/seg-${i}.mp4`);
  assert.ok(m3u8.includes("#EXT-X-VERSION:7"));
  assert.ok(m3u8.includes('#EXT-X-MAP:URI="https://example.org/init.mp4"'));
  assert.ok(m3u8.includes("https://example.org/seg-0.mp4"));

  const rangeSpec = parsed.segments[0].ranges[0];
  const segBytes = await buildHlsSegment(parsed, 0, [fullMp4.subarray(rangeSpec.start, rangeSpec.end + 1)], keyHex);
  const segText = Buffer.from(segBytes).toString("latin1");
  assert.equal(segText.startsWith("\u0000"), true);
  assert.ok(segText.includes("styp"));
  assert.ok(segText.includes("moof"));
  assert.ok(segText.includes("trun"));
  assert.ok(segText.includes("SAMPLE_0_PLAINTEXT_FRAME!SAMPLE_1_PLAINTEXT_FRAME!"));

  // Router end-to-end for /api/audio/play.m3u8 & /api/audio/seg.mp4 via Range upstream mock
  const kvStore = new Map();
  const env = {
    FQ_KV: {
      async get(k) { return kvStore.get(k) || null; },
      async put(k, v) { kvStore.set(k, v); },
    },
  };
  let upstreamRangeCount = 0;
  const mockFetch = async (url, init) => {
    const u = new URL(url);
    if (u.pathname.includes("/device_register")) {
      return new Response(JSON.stringify({ device_id_str: "999", install_id_str: "888" }), { status: 200 });
    }
    if (u.pathname.includes("/reader/audio/playinfo/")) {
      return new Response(JSON.stringify({
        code: 0,
        data: [{
          item_id: "10002",
          vid: "v_hls_audio",
          main_url: "https://v3-novelapp.fqnovelvod.com/hls-audio.m4a",
          is_encrypt: false,
        }],
      }));
    }
    if (u.hostname === "v3-novelapp.fqnovelvod.com") {
      const rangeHeader = init?.headers?.Range || init?.headers?.range || "";
      const m = /^bytes=(\d+)-(\d+)$/.exec(rangeHeader);
      if (m) {
        upstreamRangeCount++;
        const s = Number(m[1]);
        const e = Math.min(Number(m[2]), fullMp4.length - 1);
        return new Response(fullMp4.subarray(s, e + 1), {
          status: 206,
          headers: {
            "Content-Type": "audio/mp4",
            "Content-Range": `bytes ${s}-${e}/${fullMp4.length}`,
          },
        });
      }
      return new Response(fullMp4, { status: 200, headers: { "Content-Type": "audio/mp4" } });
    }
    return new Response("not found", { status: 404 });
  };

  const m3u8Res = await handleRequest(new Request("https://fq.example.com/api/audio/play.m3u8?item_id=10002&book_id=7143&tone_id=97"), env, { fetch: mockFetch });
  assert.equal(m3u8Res.status, 200);
  const m3u8Text = await m3u8Res.text();
  assert.ok(m3u8Text.includes('#EXT-X-MAP:URI="https://fq.example.com/api/audio/seg.mp4?'));
  assert.ok(m3u8Text.includes("part=init"));
  assert.ok(m3u8Text.includes("part=0"));

  const initSegRes = await handleRequest(new Request("https://fq.example.com/api/audio/seg.mp4?item_id=10002&book_id=7143&tone_id=97&part=init"), env, { fetch: mockFetch });
  assert.equal(initSegRes.status, 200);
  assert.equal((await initSegRes.arrayBuffer()).byteLength, parsed.initMp4.byteLength);

  const seg0Res = await handleRequest(new Request("https://fq.example.com/api/audio/seg.mp4?item_id=10002&book_id=7143&tone_id=97&part=0"), env, { fetch: mockFetch });
  assert.equal(seg0Res.status, 200);
  assert.ok(upstreamRangeCount >= 2);
});

test("device pool: sticky primary, concurrency spread, failure cooldown failover, revoke & Legado non-JSON guard", async () => {
  const kvStore = new Map();
  const mockKV = {
    async get(k) { return kvStore.get(k) ?? null; },
    async put(k, v) { kvStore.set(k, v); },
    async delete(k) { kvStore.delete(k); },
  };

  let regSeq = 0;
  let bornDeadSeqs = new Set([1]); // Candidate #1 is born-dead (HTTP 200 empty on probe), must be rejected before entering pool!
  const deviceKeyMap = new Map();
  const observedChapterDeviceIds = [];
  let failDeviceId = null;
  let failMode = "empty"; // "empty" | "empty_content" | "biz_err"
  let holdFirstDetailResolve = null;
  let holdFirstDetailStarted = null;
  let detailCallCount = 0;
  const detailDeviceIds = [];

  const chapterHtml = "<article><h1>第260章</h1><p>设备池容灾正文</p></article>";
  const chapterGz = new Uint8Array(await gzip(chapterHtml));

  const mockFetch = async (url) => {
    const u = new URL(url);
    if (u.pathname.includes("/device_register")) {
      regSeq++;
      const devId = `700000000000000${regSeq}`;
      const instId = `800000000000000${regSeq}`;
      return new Response(JSON.stringify({
        device_id: Number(devId),
        device_id_str: devId,
        install_id_str: instId,
      }));
    }
    if (u.pathname.includes("/privilege/add")) {
      return new Response(JSON.stringify({ code: 0, data: { expire_time: "2099-12-31" } }));
    }
    if (u.pathname.includes("/crypt/registerkey")) {
      const devId = u.searchParams.get("device_id");
      const keyFill = (0x30 + parseInt(devId.slice(-1), 10)) & 0xff;
      const rawKey = new Uint8Array(16).fill(keyFill);
      deviceKeyMap.set(devId, rawKey);
      const encKey = await encryptAesCbc(SHARED_KEY, new Uint8Array(16).fill(0x21), rawKey);
      return new Response(JSON.stringify({ code: 0, data: { key: encKey, keyver: 1 } }));
    }
    if (u.pathname.includes("/bookapi/detail/v")) {
      const devId = u.searchParams.get("device_id");
      detailDeviceIds.push(devId);
      detailCallCount++;
      if (detailCallCount === 1 && holdFirstDetailResolve === null && holdFirstDetailStarted) {
        holdFirstDetailStarted();
        await new Promise((r) => { holdFirstDetailResolve = r; });
      }
      return new Response(JSON.stringify({
        code: 0,
        data: { book_id: "123", book_name: "池化测试书", author: "测试", creation_status: "1" },
      }));
    }
    if (u.pathname.includes("/reader/full/v")) {
      const devId = u.searchParams.get("device_id");
      const itemId = u.searchParams.get("item_id");
      if (bornDeadSeqs.has(parseInt(devId.slice(-1), 10))) {
        return new Response("", { status: 200 });
      }
      if (failDeviceId === "ALL") {
        return new Response(JSON.stringify({ code: 10009, message: "风控拦截测试", data: {} }));
      }
      if (failDeviceId && devId === failDeviceId) {
        if (failMode === "empty") return new Response("", { status: 200 });
        if (failMode === "empty_content") {
          return new Response(JSON.stringify({ code: 0, data: { item_id: itemId, content: "" } }));
        }
      }
      // Admission probe before registerKey (real Fanqie returns code=0, content="Invalid")
      const keyBytes = deviceKeyMap.get(devId);
      if (!keyBytes) {
        return new Response(JSON.stringify({
          code: 0,
          data: { item_id: itemId, content: "Invalid", crypt_status: 2 },
        }));
      }
      observedChapterDeviceIds.push(devId);
      const encChap = await encryptAesCbc(keyBytes.buffer, new Uint8Array(16).fill(0x44), chapterGz);
      return new Response(JSON.stringify({
        code: 0,
        data: {
          item_id: itemId,
          key_version: 1,
          compress_status: 1,
          content: encChap,
          novel_data: { title: "第260章", book_id: "123" },
        },
      }));
    }
    return new Response("not found", { status: 404 });
  };

  const env = { FQ_KV: mockKV, FQ_DEVICE_POOL_SIZE: "3", FQ_DEVICE_COOLDOWN_MS: "60000" };
  const dm = new DeviceManager(env, mockFetch);
  const client = new FanqieClient(env, mockFetch, dm);
  const opts = { deviceManager: dm, client, fetch: mockFetch };

  // 1. Add 2 verified devices into pool via POST /api/device/add (born-dead candidate #1 must be skipped!)
  const addRes = await handleRequest(new Request("https://fq.example.com/api/device/add?count=2", { method: "POST" }), env, opts);
  const addJson = await addRes.json();
  assert.equal(addJson.code, 0);
  assert.equal(addJson.data.added_device_ids.length, 2);
  assert.equal(addJson.data.pool.total, 2);
  assert.equal(addJson.data.pool.healthy, 2);
  assert.equal(addJson.data.pool.verified, 2);
  assert.ok(kvStore.has("fq:device_pool:v2"));
  const [dev1, dev2] = addJson.data.devices.map((d) => d.device_id);
  assert.equal(dev1, "7000000000000002"); // Candidate #1 was born-dead and discarded before registerKey!
  assert.equal(dev2, "7000000000000003");
  assert.equal(deviceKeyMap.has("7000000000000001"), false);
  assert.equal(addJson.data.device_id, dev1);

  // 2. Sticky primary: two sequential chapter requests stay on primary (dev1)
  const c1 = await (await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts)).json();
  const c2 = await (await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts)).json();
  assert.equal(c1.code, 0);
  assert.equal(c2.code, 0);
  assert.equal(c1.data.text, "设备池容灾正文");
  assert.deepEqual(observedChapterDeviceIds.slice(-2), [dev1, dev1]);

  // 3. Concurrency spread: two concurrent detail requests dispatch to dev1 and dev2
  let firstStartedResolve;
  const firstStarted = new Promise((r) => { firstStartedResolve = r; });
  holdFirstDetailStarted = firstStartedResolve;
  const p1 = handleRequest(new Request("https://fq.example.com/api/book/info?book_id=123"), env, opts);
  await firstStarted;
  const p2 = handleRequest(new Request("https://fq.example.com/api/book/info?book_id=123"), env, opts);
  const res2 = await p2;
  assert.equal(res2.status, 200);
  holdFirstDetailResolve();
  const res1 = await p1;
  assert.equal(res1.status, 200);
  assert.deepEqual(detailDeviceIds, [dev1, dev2]);

  // 4. Failure cooldown & seamless failover on empty HTTP 200 response (using dev2's bound AES key!)
  failDeviceId = dev1;
  failMode = "empty";
  const failoverRes = await (await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts)).json();
  assert.equal(failoverRes.code, 0);
  assert.equal(failoverRes.data.text, "设备池容灾正文");

  const infoAfterFail = await (await handleRequest(new Request("https://fq.example.com/api/device/info"), env, opts)).json();
  const dev1Info = infoAfterFail.data.devices.find((d) => d.device_id === dev1);
  assert.equal(dev1Info.status, "cooldown");
  assert.ok(dev1Info.cooldown_remaining_ms > 0);
  assert.equal(infoAfterFail.data.device_id, dev2); // Primary promoted to healthy dev2

  // 5. Recover dev1 & switch primary back, then test empty-content failover
  await handleRequest(new Request(`https://fq.example.com/api/device/primary?device_id=${dev1}`, { method: "POST" }), env, opts);
  failDeviceId = dev1;
  failMode = "empty_content";
  const failoverEmptyContent = await (await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts)).json();
  assert.equal(failoverEmptyContent.code, 0);
  assert.equal(failoverEmptyContent.data.text, "设备池容灾正文");

  // 6. When all slots return business error code, surface real upstream message instead of "Invalid encrypted chapter"
  await handleRequest(new Request("https://fq.example.com/api/device/recover", { method: "POST" }), env, opts);
  failDeviceId = "ALL";
  const bizErrRes = await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts);
  assert.equal(bizErrRes.status, 502);
  const bizErrJson = await bizErrRes.json();
  assert.match(bizErrJson.message, /code=10009.*风控拦截测试/);

  // 6b. POST /api/device/verify prunes dead device & keeps alive device
  failDeviceId = dev2;
  failMode = "empty";
  const verifyRes = await (await handleRequest(new Request("https://fq.example.com/api/device/verify", { method: "POST" }), env, opts)).json();
  assert.equal(verifyRes.code, 0);
  assert.deepEqual(verifyRes.data.verified_device_ids, [dev1]);
  assert.deepEqual(verifyRes.data.removed_device_ids, [dev2]);
  assert.equal(verifyRes.data.devices.length, 1);

  // 6c. When all pool devices become degraded (even after cooldown expires), next chapter request auto-heals & evicts dead slots
  dm.lastAutoProvisionAt = 0;
  for (const s of dm.pool) {
    s.failCount = 3;
    s.cooldownUntil = Date.now() - 10_000; // cooldown already expired, still permanently degraded!
  }
  const deadIds = dm.pool.map((s) => s.device.device_id);
  failDeviceId = null;
  const healedCh = await (await handleRequest(new Request("https://fq.example.com/api/chapter/content?item_id=555&format=text"), env, opts)).json();
  assert.equal(healedCh.code, 0);
  assert.equal(healedCh.data.text, "设备池容灾正文");
  const healedInfo = await (await handleRequest(new Request("https://fq.example.com/api/device/info"), env, opts)).json();
  assert.equal(healedInfo.data.pool.healthy, 1);
  assert.equal(healedInfo.data.pool.degraded, 0);
  assert.equal(deadIds.includes(healedInfo.data.device_id), false);

  // 7. Revoke all wipes KV cleanly
  failDeviceId = null;
  const removeAll = await (await handleRequest(new Request("https://fq.example.com/api/device?all=1", { method: "DELETE" }), env, opts)).json();
  assert.equal(removeAll.code, 0);
  assert.equal(removeAll.data.initialized, false);
  assert.equal(removeAll.data.devices.length, 0);
  assert.equal(kvStore.has("fq:device_pool:v2"), false);
  assert.equal(kvStore.has("fq:device:v1"), false);
  assert.equal(kvStore.has("fq:keyinfo:v1"), false);

  // 8. Legado ruleContent non-JSON guard turns "Error 502..." into clear Chinese message (no SyntaxError)
  const legadoSrcs = await (await handleRequest(new Request("https://fq.example.com/api/legado.json"), env, opts)).json();
  const contentJs = /^<js>([\s\S]*)<\/js>$/.exec(legadoSrcs[0].ruleContent.content)[1];
  assert.throws(
    () => vm.runInNewContext(contentJs, { result: "Error 502 Bad Gateway from EdgeOne" }),
    /接口返回非JSON响应.*Error 502 Bad Gateway/
  );
});

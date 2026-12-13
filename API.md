# FQWeb EdgeOne API 接口说明文档

> 项目架构、EdgeOne 部署步骤与底层核心机制请查看：**[项目说明文档（README.md）](./README.md)**

---

## 目录

1. [通用约定](#1-通用约定)
2. [接口总览](#2-接口总览)
3. [系统与运维接口](#3-系统与运维接口)
4. [搜索接口](#4-搜索接口)
5. [书籍接口](#5-书籍接口)
6. [章节正文与元信息接口](#6-章节正文与元信息接口)
7. [听书音频接口](#7-听书音频接口)
8. [漫画解密与工具接口](#8-漫画解密与工具接口)
9. [原版 FQWeb 兼容透传接口](#9-原版-fqweb-兼容透传接口)

---

## 1. 通用约定

### 1.1 统一响应格式

所有 JSON 接口（未传 `raw=1` 时）均返回统一结构：

```json
{
  "code": 0,
  "message": "ok",
  "data": {}
}
```

失败响应示例：

```json
{
  "code": 400,
  "message": "缺少必填参数 book_id",
  "data": null
}
```

### 1.2 HTTP 状态码说明

| 状态码 | 含义 |
| :--- | :--- |
| `200` | 请求成功 |
| `204` | `OPTIONS` CORS 预检成功 |
| `400` | 缺少必填参数或请求体 JSON 非法 |
| `401` | 已启用 `FQ_API_KEY`，但请求未携带或密钥错误 |
| `404` | 未匹配到接口路由 |
| `405` | HTTP 方法不支持（如 `/api/device/refresh` 未使用 `POST`） |
| `502` | 上游接口调用失败、空响应、解密失败或参数校验被拒绝（如 SSRF 拦截） |

### 1.3 CORS 跨域头

所有响应自动附带以下响应头，支持浏览器前端直接跨域调用：
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, POST, OPTIONS`
- `Access-Control-Allow-Headers: Content-Type, Authorization, X-API-Key`
- `Access-Control-Max-Age: 86400`

### 1.4 API Key 鉴权方式

若服务端配置了环境变量 `FQ_API_KEY`（或 `API_KEY`），除 `/api`、`/api/index`、`/api/health`、`/health` 外的所有接口均需携带密钥，支持以下任意一种方式：

1. 请求头：`X-API-Key: <你的密钥>`
2. 请求头：`Authorization: Bearer <你的密钥>`
3. 查询参数：`?api_key=<你的密钥>`

---

## 2. 接口总览

| 分类 | 方法 | 路径 | 兼容别名 | 边缘缓存 `max-age` | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 系统 | `GET` | `/api` | `/api/index` | 无 | 返回接口清单元数据 |
| 系统 | `GET` | `/api/health` | `/health` | 无 | 健康检查、设备脱敏状态、KV 状态与支持字体列表 |
| 运维 | `GET` | `/api/device/info` | - | 无 | 查看设备池状态、当前主用设备、密钥状态与全部硬件指纹（支持 `init=1` 自动初始化） |
| 运维 | `POST` | `/api/device/add` | - | 无 | 注册新虚拟设备并加入设备池（支持 `count=1..3`） |
| 运维 | `POST` | `/api/device/refresh` | - | 无 | 刷新替换当前主用设备、指定设备（`device_id`）或重置整个设备池（`all=1`） |
| 运维 | `POST` | `/api/device/primary` | - | 无 | 将指定 `device_id` 切换为当前主用设备（并清除其冷却状态） |
| 运维 | `POST` | `/api/device/recover` | - | 无 | 手动解除指定设备（`device_id`）或全部设备的异常冷却状态 |
| 运维 | `POST/DELETE` | `/api/device/remove` | `/api/device` | 无 | 注销并移除指定设备（`device_id`）或清空全部设备与 KV 缓存（`all=1`） |
| 搜索 | `GET` | `/api/search` | `/search` | 60s | 搜索（支持 `tab_type`：`1` 综合 / `2` 听书 / `3` 书籍 / `5` 全文 / `8` 漫画 / `11` 短剧 / `19` 漫剧，或 `type=novel\|audio\|comic\|drama\|manju`） |
| 搜索 | `GET` | `/api/search/landing` | - | 300s | 搜索页热搜词与推荐书籍 |
| 发现 | `GET` | `/api/category/list` | - | 1800s | 统一分类列表（支持 `type=novel\|audio\|comic\|drama\|publish` 与 `genre_type`） |
| 发现 | `GET` | `/api/category/books` | - | 120s | 统一分类书单（支持小说/听书/漫画/短剧/出版筛选，默认 App 端并兼容 Web 端） |
| 书籍 | `GET` | `/api/book/info` | `/info` | 300s | 获取书籍详情（可选附带完整目录） |
| 书籍 | `GET` | `/api/book/catalog` | `/catalog` | 300s | 获取书籍分卷与全部章节目录 |
| 书籍 | `GET` | `/api/book/css` | - | 86400s | 拉取书籍样式表并支持选择器作用域化 |
| 正文 | `GET` | `/api/chapter/content` | `/content` | 600s | 获取并解密单章内容（小说 HTML/纯文本、漫画图集） |
| 正文 | `GET/POST` | `/api/chapter/batch` | - | 无 | 批量获取并解密章节内容（单次最多 30 章） |
| 正文 | `GET` | `/api/chapter/info` | - | 300s | 查询单章或多章元信息（单次最多 100 章） |
| 听书 | `GET` | `/api/audio/tones` | - | 600s | 获取书籍可用的 AI 听书音色列表 |
| 听书 | `GET` | `/api/audio/playinfo` | - | 无 | 获取听书音频播放地址、透明流代理 `stream_url`、`hls_url` 与解密密钥 |
| 听书 | `GET` | `/api/audio/stream` | - | 无 | 听书透明解密音频流代理（输出可播 `.m4a`，支持 HTTP `Range`） |
| 听书 | `GET` | `/api/audio/play.m3u8` | `/api/audio/hls.m3u8` | 无 | 听书按需 fMP4 HLS v7 播放列表（突破 Edge ~5MB 响应体积限制） |
| 听书 | `GET` | `/api/audio/seg.mp4` | - | 无 | 听书 fMP4 初始化头/分段解密（`part=init\|0\|1...`） |
| 听书 | `GET` | `/api/audio/timepoint` | - | 600s | 获取听书段落时间轴标记 |
| 短剧 | `GET` | `/api/video/playinfo` | - | 无 | 获取短剧播放信息、公开直链 `public_fallback_url`、`hls_url`、`stream_url` 与解密密钥 |
| 短剧 | `GET` | `/api/video/play.m3u8` | `/api/video/hls.m3u8` | 无 | 短剧按需 fMP4 HLS v7 播放列表（`Range` 仅拉取 `<1.5MB` 分段解密，彻底避免 Edge `OverSize`） |
| 短剧 | `GET` | `/api/video/seg.mp4` | - | 无 | 短剧 fMP4 初始化头/加密分段实时解密（`part=init\|0\|1...`） |
| 短剧 | `GET` | `/api/video/stream` | - | 无 | 短剧单文件视频流代理（前 3 集无 `quality` 时自动 `302` 跳转直链；未指定清晰度时自动限制 `<= 4.5MB`） |
| 漫画 | `GET` | `/api/comic/image` | - | 86400s | 代理下载并 AES-GCM 解密漫画加密图片 |
| 工具 | `GET/POST` | `/api/font/decrypt` | - | 无 | 解密番茄网页版自定义字体混淆文本 |
| 客户端 | `GET` | `/api/legado.json` | `/api/client/legado` | 300s | 返回自动适配当前域名的 Legado（阅读 App）书源 JSON 数组（支持 `api_key`、`download=1`） |
| 客户端 | `GET` | `/api/legado-e.json` | `/api/client/legado-e` | 300s | 返回适配 `Luoyacheng/legado-E`（阅读 Sigma）的小说/漫画/听书/短剧全套书源 JSON |
| 客户端 | `GET` | `/api/fqweb-edge-helper.user.js` | `/api/client/userscript.user.js` | 300s | 返回 `application/javascript` 油猴脚本，浏览器点击可直接唤起油猴安装（支持 `api_key`） |
| 兼容 | `GET` | `/reading/*` | - | 无 | 兼容原 FQWeb 的签名透传代理 |

---

## 3. 系统与运维接口

### 3.1 获取接口清单 `GET /api`（别名 `/api/index`）

无需鉴权，返回服务名称、版本号及所有可用接口列表。

```bash
curl "https://your-domain.com/api"
```

### 3.2 健康检查 `GET /api/health`（别名 `/health`）

无需鉴权，用于探活和查看当前匿名设备及 KV 运行状态（敏感字段已脱敏）。

```bash
curl "https://your-domain.com/api/health"
```

响应示例：
```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "status": "healthy",
    "timestamp": 1765267200000,
    "device": {
      "initialized": true,
      "source": "auto_registered",
      "device_id_masked": "7391****4820",
      "device_type": "Pixel 6",
      "has_key": true,
      "keyver": 1,
      "vip_expire_time": "2027-01-08",
      "kv_enabled": true
    },
    "fonts": ["DNMrHsV173Pd4pgy", "fKts9tCXDjS49UhH", "_search"]
  }
}
```

### 3.3 获取当前设备与硬件指纹 `GET /api/device/info`

查看当前已注册设备的 `device_id`、`install_id`、密钥版本、`vip_expire_time` 以及完整随机硬件指纹（机型、品牌、Android 版本、ROM、`cdid`、`openudid`、`clientudid`、IPv6 等）。

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `init` | 否 | `0` | 传 `1` 时若尚未初始化则自动触发设备注册与密钥拉取；默认仅读取内存与 KV 缓存 |

```bash
curl "https://your-domain.com/api/device/info?init=1" \
  -H "X-API-Key: your-secret"
```

### 3.4 手动刷新 / 替换设备 `POST /api/device/refresh`

支持 3 种模式：
- 不传参：丢弃当前主用设备并重新注册新设备替换；
- `device_id=<id>`：仅替换设备池中的指定设备；
- `all=1`：注销池中全部设备并重新注册 1 台全新设备。

```bash
curl -X POST "https://your-domain.com/api/device/refresh" \
  -H "X-API-Key: your-secret"
```

### 3.5 设备池管理与注销接口

- **新增设备入池**：`POST /api/device/add?count=1`（单次 1~3 台，受 `FQ_DEVICE_POOL_SIZE` 上限控制，默认 4 台）。
- **切换主用设备**：`POST /api/device/primary?device_id=<id>`（同时清除冷却状态）。
- **解除异常冷却**：`POST /api/device/recover`（传 `device_id` 解除单台，不传解除全部）。
- **注销移除设备**：`POST /api/device/remove?device_id=<id>` 或 `DELETE /api/device?all=1`（从内存与 `FQ_KV` 彻底清除设备指纹与绑定密钥；若注销当前主用设备且池内仍有其他设备，会自动晋升最健康的设备为主用）。

---

## 4. 搜索接口

### 4.1 关键词搜索 `GET /api/search`（别名 `/search`）

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `query` | 是 | - | 搜索关键词（也支持别名 `q`、`keyword`） |
| `passback` | 否 | `0` | 分页游标（使用上次返回的 `next_passback` 翻页） |
| `page` | 否 | `1` | 兼容原 FQWeb 页码参数（未传 `passback` 时换算为 `(page - 1) * 10`） |
| `tab_type` | 否 | `1` | 频道分类：`1` 综合（支持 `selected_items` 筛选）、`2` 听书、`3` 书籍、`5` 全文、`8` 漫画、`11` 短剧、`19` 漫剧 |
| `type` | 否 | - | 类型别名：`all`、`audio`、`book`/`novel`、`comic`、`drama`/`video`、`manju`（传入后优先覆盖 `tab_type`） |
| `selected_items` | 否 | 空 | 筛选条件 ID（逗号分隔，仅 `tab_type=1` 生效，来源见返回中的 `selector_rows`） |
| `raw` | 否 | `0` | 传 `1` 或 `true` 直接返回上游原始 JSON |

```bash
curl "https://your-domain.com/api/search?query=%E5%8D%81%E6%97%A5%E7%BB%88%E7%84%89&tab_type=1"
```

返回 `data` 字段说明：
- `query`：当前搜索词
- `tab_type`：当前频道类型
- `books[]`：书籍结果数组，每项包含 `book_id`、`title`、`author`、`cover_url`、`summary`、`creation_status`、`status`、`word_count`、`sub_info`、`read_count`、`score`、`category`、`chapter_count`、`last_chapter_title`、`last_publish_time`、`update_time`、`highlight_title`、`genre`
- `next_passback`：下一页游标
- `has_more`：是否还有更多结果
- `tabs[]`：可用频道标签列表
- `selector_rows[]`：可用筛选条件组

### 4.2 搜索热词与推荐 `GET /api/search/landing`

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `raw` | 否 | `0` | 传 `1` 返回上游原始 JSON |

```bash
curl "https://your-domain.com/api/search/landing"
```

返回 `data` 为推荐分组列表：
```json
[
  {
    "title": "热搜榜",
    "kind": "hotword",
    "words": [{ "word": "十日终焉", "tag": "热", "label": "" }],
    "books": []
  }
]
```

### 4.3 统一分类列表 `GET /api/category/list`

默认走 **App 端** `/reading/bookapi/new_category/front/v/`（失败自动降级 Web 端 `category_list/v0/`），同时支持 `source=web` 拉取带 `主分类/主题/角色/情节` 标签的网页分类。

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `gender` | 否 | `1` | 频道：`1` 男频、`0` 女频、`2` 出版/综合、`all` 合并男女频 |
| `type` | 否 | `novel` | 内容类型：`novel`（小说）、`audio`（听书）、`comic`（漫画）、`drama`（短剧）、`publish`（出版） |
| `genre_type` | 否 | `0` | 显式透传上游 `genre_type`（`0` 小说、`1` 听书、`110` 漫画、`130` 短剧、`160` 出版） |
| `source` | 否 | `app` | 数据源：`app`（默认，失败降级 web）或 `web`（失败降级 app） |
| `raw` | 否 | `0` | 传 `1` 直接返回上游原始 JSON |

### 4.4 统一分类书单 `GET /api/category/books`

默认走 **App 端** `/reading/bookapi/new_category/landing/v/`（失败自动降级 Web 端 `library/book_list/v0/` 并自动解密网页字体），统一两端的筛选参数与输出结构。

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `category_id` | 是 | - | 分类 ID（兼容 `categoryId`） |
| `gender` | 否 | `1` | `1` 男频、`0` 女频、`2` 出版/综合 |
| `type` | 否 | `novel` | 内容类型：`novel`（小说）、`audio`（听书）、`comic`（漫画）、`drama`（短剧，解析 `video_info`）、`publish`（出版） |
| `genre_type` | 否 | `0` | 显式指定上游 `genre_type`（`0`/`1`/`110`/`130`/`160`） |
| `source` | 否 | `app` | `app`（默认优先 App）、`web`（强制 Web 端，支持 5 档细分字数并自动解密字体）、`auto`（传入 Web 专属 5 档字数时自动路由 Web，其余走 App） |
| `status` | 否 | `all` | 连载状态（兼容 `creation_status`/`book_status`）：`all` 全部、`0` 已完结、`1` 连载中、`3` 今日更新（App 专属） |
| `word_count` | 否 | `all` | 字数范围（兼容 `word_number`/`word_type`）：<br>- **App 6 档**：`all` 不限、`lt30`（30万以内）、`gt30`（30万以上）、`gt50`（50万以上）、`gt100`（100万以上）、`gt200`（200万以上）、`gt300`（300万以上），并向后兼容 `lt100` / `100-300`<br>- **Web 5 档**：`lt30`（30万以下）、`30-50`（30-50万）、`50-100`（50-100万）、`100-200`（100-200万）、`gt200`（200万以上） |
| `sort` | 否 | `default` | 排序（兼容 `sort_by`）：App 支持 `default` 综合、`hot` 热门、`new` 最新、`score` 评分；Web 支持 `hot` 最热、`new` 最新、`word` 字数 |
| `page` / `limit` / `offset` | 否 | `1` / `20` | 1-based 页码与每页条数（上限 100）；传 `offset` 时优先使用 `offset` |
| `raw` | 否 | `0` | 传 `1` 返回上游原始 JSON |

---

## 5. 书籍接口

### 5.1 书籍详情 `GET /api/book/info`（别名 `/info`）

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `book_id` | 是 | - | 书籍 ID（也支持 `bookId`） |
| `with_catalog` | 否 | `0` | 传 `1` 或 `true` 时同时附带 `volume_list`、`chapter_list`、`all_item_ids` |
| `raw` | 否 | `0` | 传 `1` 返回上游原始 JSON |

```bash
curl "https://your-domain.com/api/book/info?book_id=7143038691944959011"
```

返回 `data` 字段：
- `book_id`、`title`、`author`、`categories[]`、`roles[]`、`summary`、`copyright`
- `cover_url`（原始封面）、`hd_cover_url`（高清原图封面）
- `word_number`、`creation_status`、`status`（`完结`/`连载`/`断更`/`未知`）
- `score`、`read_count`、`chapter_count`、`last_chapter_title`、`update_time`（UTC+8 `YYYY-MM-DD HH:mm:ss`）

### 5.2 书籍目录 `GET /api/book/catalog`（别名 `/catalog`）

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `book_id` | 是 | - | 书籍 ID（也支持 `bookId`） |
| `raw` | 否 | `0` | 传 `1` 返回上游原始 JSON |

```bash
curl "https://your-domain.com/api/book/catalog?book_id=7143038691944959011"
```

返回 `data` 字段：
- `book_id`：书籍 ID
- `total_chapters`：总章节数
- `volume_list[]`：按卷分组列表 `[{ title, book_id, chapter_list }]`
- `chapter_list[]`：扁平章节列表 `[{ item_id, title, update_time, first_pass_time, char_count, volume_title }]`
- `all_item_ids[]`：所有章节 `item_id` 数组

### 5.3 获取书籍样式表 `GET /api/book/css`

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `uri` | 二选一 | - | 样式表相对路径 |
| `css_map` | 二选一 | - | 章节返回中的 `novel_data.css_map` JSON 字符串 |
| `scope` | 否 | 空 | CSS 作用域选择器（如 `#reader`），自动用 `:where(#reader)` 隔离并移除根节点颜色/字号覆盖 |
| `format` | 否 | `css` | 默认返回 `text/css`；传 `json` 时返回 `{ code: 0, message: "ok", data: { css } }` |

```bash
curl "https://your-domain.com/api/book/css?uri=example/style.css&scope=%23reader"
```

---

## 6. 章节正文与元信息接口

### 6.1 单章解密正文 `GET /api/chapter/content`（别名 `/content`）

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_id` | 是 | - | 章节 ID（也支持 `itemId`） |
| `format` | 否 | `raw` | 小说输出格式：<br>- `raw`：`content` 为原始解密 HTML<br>- `text`：`content` 与 `text` 均为清洗后的纯文本段落（已去重首行标题、解码 HTML 实体）<br>- `both`：`content` 为原始 HTML，同时附带 `text` 纯文本字段 |

```bash
curl "https://your-domain.com/api/chapter/content?item_id=7143039234567890001&format=both"
```

返回 `data` 说明：
- **小说章节**：`content_type: "novel"`，`content` 为 HTML 或纯文本（`format=both` 时同时返回 `text`），同时保留上游 `novel_data`（标题、卷名、书籍 ID、样式表映射 `css_map` 等）。
- **漫画章节**：`content_type: "comic"`，额外返回 `comic` 对象：
  ```json
  {
    "encrypt": true,
    "encrypt_key": "32位十六进制密钥",
    "images": [
      {
        "index": 0,
        "url": "加密原图URL",
        "decrypted_url": "https://your-domain.com/api/comic/image?url=...&key=...",
        "width": 1200,
        "height": 1800
      }
    ]
  }
  ```
  客户端可直接加载 `decrypted_url` 获取已实时解密的图片。

### 6.2 批量解密章节正文 `GET / POST /api/chapter/batch`

单次请求上限为 **30 章**（上游限制）。

- **GET 方式**：
  ```bash
  curl "https://your-domain.com/api/chapter/batch?item_ids=10001,10002,10003&book_id=7143038691944959011&format=text"
  ```
- **POST 方式**（推荐，避免 URL 过长）：
  ```bash
  curl -X POST "https://your-domain.com/api/chapter/batch" \
    -H "Content-Type: application/json" \
    -d '{"item_ids":["10001","10002","10003"],"book_id":"7143038691944959011","format":"text"}'
  ```

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_ids` | 是 | - | 章节 ID 列表（GET 为逗号分隔字符串，POST 支持数组或逗号分隔字符串，最多 30 个） |
| `book_id` | 否 | `"0"` | 所属书籍 ID |
| `format` | 否 | `raw` | 输出格式：`raw` / `text` / `both` |

返回 `data` 为以 `item_id` 为键的字典；单个章节若异常仅在对应条目附带 `error` 字段，不影响同批次其他章节。

### 6.3 章节元信息 `GET /api/chapter/info`

| 参数 | 必填 | 说明 |
| :--- | :--- | :--- |
| `item_id` 或 `item_ids` | 是 | 单个章节 ID 或逗号分隔的多个 ID（上限 100 个） |

```bash
curl "https://your-domain.com/api/chapter/info?item_ids=10001,10002"
```

- 仅传单个 `item_id`（无逗号）时，`data` 为单个章节对象；
- 传 `item_ids` 或包含多个 ID 时，`data` 为数组。
- 每项包含：`item_id`、`title`、`update_time`、`first_pass_time`、`char_count`、`volume_title` 及所属 `book` 概要对象。

---

## 7. 听书音频接口

### 7.1 获取可用音色 `GET /api/audio/tones`

| 参数 | 必填 | 说明 |
| :--- | :--- | :--- |
| `book_id` | 是 | 书籍 ID（也支持 `bookId`） |

```bash
curl "https://your-domain.com/api/audio/tones?book_id=7143038691944959011"
```

返回 `data`：`[{ id, name, gender, icon, description }]`。

### 7.2 获取播放地址与解密密钥 `GET /api/audio/playinfo`

| 参数 | 必填 | 说明 |
| :--- | :--- | :--- |
| `item_id` 或 `item_ids` | 是 | 单个或多个（逗号分隔）章节 ID |
| `tone_id` | 否 | 音色 ID（默认 `0` 适配真人有声书；若传入 `book_id` 则对纯 AI 听书自动回退可用音色） |
| `book_id` | 否 | 书籍 ID（辅助音色自动匹配与生成 `stream_url`） |

```bash
curl "https://your-domain.com/api/audio/playinfo?item_id=10001&book_id=7143038691944959011&tone_id=0"
```

返回 `data`（每项附加可直接播放的 `stream_url`）：
```json
[
  {
    "item_id": "10001",
    "vid": "v02...",
    "tone_id": "0",
    "urls": ["https://...", "https://..."],
    "stream_url": "https://your-domain.com/api/audio/stream?item_id=10001&tone_id=0&book_id=7143038691944959011",
    "hls_url": "https://your-domain.com/api/audio/play.m3u8?item_id=10001&tone_id=0&book_id=7143038691944959011",
    "is_encrypt": true,
    "key": "已通过 SpadeA 解密后的明文密钥"
  }
]
```

### 7.3 听书透明解密音频流与 HLS 分片 `GET /api/audio/stream` & `/api/audio/play.m3u8`

- `/api/audio/stream`：拉取上游 CENC 加密音频并完成 AES-128-CTR MP4 原地解密，输出标准可播放 `.m4a`（`Content-Type: audio/mp4`，支持 HTTP `Range` 206）。
- `/api/audio/play.m3u8` + `/api/audio/seg.mp4?part=init|0|1...`：面向超长章节的按需 fMP4 HLS v7 方案，每次仅通过上游 HTTP `Range` 拉取 `<= 1.2 MB` 切片并解密为 `styp+moof+mdat`，避免触发 EdgeOne ~5MB `OverSize` 限制。

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_id` | 是 | - | 章节 ID |
| `tone_id` | 否 | `0` | 音色 ID |
| `book_id` | 否 | - | 书籍 ID（用于纯 AI 音色自动回退） |

### 7.4 获取段落时间戳 `GET /api/audio/timepoint`

| 参数 | 必填 | 说明 |
| :--- | :--- | :--- |
| `item_id` | 是 | 章节 ID |
| `tone_id` | 否 | 音色 ID（默认 `0`） |

```bash
curl "https://your-domain.com/api/audio/timepoint?item_id=10001&tone_id=1"
```

返回 `data`：`[{ startms, endms, startidx, endidx, is_title }]`。

---

## 7B. 短剧视频接口

### 7B.1 获取短剧播放信息 `GET /api/video/playinfo`

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_id` | 是 | - | 短剧单集 ID（来自 `/api/book/catalog` 的 `item_id`） |
| `series_id` | 否 | - | 短剧剧集 ID（用于前 3 集公开直链优先与生成 `stream_url`） |
| `index` | 否 | `0` | 0-based 分集索引 |
| `quality` | 否 | 自动（`540p`） | 清晰度：`360p` / `480p` / `540p` / `720p` / `1080p` |

返回 `data` 包含 `item_id`、`vid`、`video_url`、`hls_url`、`stream_url`、`public_fallback_url`、`definition`、`codec`、`width`、`height`、`duration`、`protected`、`key`、`streams[]`。

### 7B.2 短剧按需 HLS fMP4（推荐）`GET /api/video/play.m3u8` & `/api/video/seg.mp4`

EdgeOne 边缘函数单次请求体/响应体上限约为 **5 MB**，直接全文件代理高清短剧 MP4（6–15 MB）会触发 `502 OverSize`。  
`legado-E` 书源默认对前 3 集优先使用 `public_fallback_url` 直连 CDN，对其余全集及高清画质使用 `/api/video/play.m3u8`：
1. `/api/video/play.m3u8`（别名 `/api/video/hls.m3u8`）：仅 `Range` 拉取上游 MP4 `moov` 头（通常 `< 256 KB`），按关键帧边界切成每片 `<= 1.1 MB` 的分段，输出 HLS v7 `#EXT-X-MAP` 列表（`< 2 KB`）。
2. `/api/video/seg.mp4?part=init|0|1...`：`part=init` 返回约 `1.5 KB` 的 fMP4 初始化头（`ftyp+moov+mvex`）；`part=N` 按 `Range` 拉取对应关键帧切片并用 CENC AES-128-CTR 原地解密后封装为标准 `styp+moof+mdat` 分段，单片体积 `< 1.5 MB`，实现秒开与无感拖动进度条。

### 7B.3 短剧单文件透明流 `GET /api/video/stream`

- 前 3 集且未强制指定 `quality` 时，自动返回 `302 Found` 跳转到公开无加密 CDN MP4（`public_fallback_url`），避免边缘大文件 `OverSize`。
- 未指定 `quality` 时自动优先选择体积 `<= 4.5 MB` 的可用清晰度；若需高码率大文件播放，请直接使用 `/api/video/play.m3u8`。

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `item_id` | 是 | - | 短剧单集 `item_id` |
| `series_id` | 否 | - | 短剧 `series_id` |
| `index` | 否 | `0` | 0-based 分集索引 |
| `quality` | 否 | 自动 | 指定清晰度 `360p`/`480p`/`540p`/`720p`/`1080p` |

---

## 8. 漫画解密与工具接口

### 8.1 漫画加密图片解密代理 `GET /api/comic/image`

| 参数 | 必填 | 说明 |
| :--- | :--- | :--- |
| `url` | 是 | 漫画图片地址（仅允许官方 CDN：`byteimg.com`、`fqnovelpic.com`、`bytecdn.cn`、`fanqienovel.com`、`snssdk.com`） |
| `key` | 否 | 十六进制 AES-GCM 密钥（传入时自动解密，不传则直接代理原图） |

```bash
curl -o page1.jpg "https://your-domain.com/api/comic/image?url=https%3A%2F%2F...&key=00112233445566778899aabbccddeeff"
```

直接返回解密后的二进制图片流，并根据文件魔数自动设置 `Content-Type`（`image/jpeg` / `image/png` / `image/webp` / `image/gif`）。

### 8.2 网页字体解密 `GET / POST /api/font/decrypt`

| 参数 | 必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `text` | 是 | - | 包含番茄私有区混淆字符（`U+E3E8`–`U+E55B`）的文本 |
| `font_id` | 否 | `DNMrHsV173Pd4pgy` | 字体码表 ID：`DNMrHsV173Pd4pgy`、`fKts9tCXDjS49UhH`、`_search` |

- **GET 示例**：
  ```bash
  curl "https://your-domain.com/api/font/decrypt?text=%EE%8F%A8%EE%8F%A9&font_id=DNMrHsV173Pd4pgy"
  ```
- **POST 示例**：
  ```bash
  curl -X POST "https://your-domain.com/api/font/decrypt" \
    -H "Content-Type: application/json" \
    -d '{"text":"\ue3e8\ue3e9","font_id":"DNMrHsV173Pd4pgy"}'
  ```

响应示例：
```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "font_id": "DNMrHsV173Pd4pgy",
    "supported_fonts": ["DNMrHsV173Pd4pgy", "fKts9tCXDjS49UhH", "_search"],
    "decrypted": "D在"
  }
}
```

---

## 9. 原版 FQWeb 兼容透传接口

### 9.1 签名透传 `GET /reading/*`

兼容原版 FQWeb 暴露的直通路由，自动附加设备公共参数和请求签名后转发至 `https://reading.snssdk.com/reading/*`，并直接返回上游原始 JSON。

典型示例：
```bash
# 发现/书城换一换
curl "https://your-domain.com/reading/bookapi/bookmall/cell/change/v1/?..."

# 分类落地页
curl "https://your-domain.com/reading/bookapi/new_category/landing/v/?..."
```

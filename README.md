# FQWeb EdgeOne 项目说明文档

> 接口调用参数、示例与响应结构请查看独立接口文档：**[API 接口说明（API.md）](./API.md)**

---

## 目录

1. [项目说明](#1-项目说明)
2. [部署方式](#2-部署方式)
3. [环境变量与存储配置](#3-环境变量与存储配置)
4. [核心机制说明](#4-核心机制说明)
5. [本地开发与测试](#5-本地开发与测试)
6. [常见问题与注意事项](#6-常见问题与注意事项)

---

## 1. 项目说明

### 1.1 项目背景与定位

本项目将油猴用户脚本 `番茄小说助手.js` 中的协议签名、匿名设备注册、正文/漫画/音频/字体解密与上游接口调用能力完整剥离并重构为**纯 Web 标准 API、零第三方运行时依赖**的 Serverless Web 接口服务，专门适配 **腾讯云 EdgeOne** 边缘运行时（V8 Isolate）。

同时，项目保留了对原版 `FQWeb`（Android Xposed 服务端）核心路由（`/search`、`/info`、`/catalog`、`/content`、`/reading/*`）的兼容，便于阅读器（如 Legado / 阅读）或已有客户端无缝迁移。

### 1.2 核心特性

- **零外部依赖**：不依赖 `vue`、`moment`、`jszip` 或任何 Node.js 专有内置模块（运行时仅使用 Web 标准 `fetch`、`crypto.subtle`、`CompressionStream`、`DecompressionStream`、`URL`、`BigInt` 等）。
- **双部署形态支持**：
  - **EdgeOne Pages**：文件系统自动路由（`edge-functions/`）+ 静态在线调试首页（`public/index.html`）。
  - **EdgeOne 控制台边缘函数**：单文件打包产物（`dist/edgeone-edge-function.js`），即粘即用。
- **完整协议栈移植**：支持 `x-argus` / `x-ladon` / `x-khronos` 签名、匿名设备注册与会员激活、AES-CBC+Gzip 小说正文解密、AES-GCM 漫画图片解密、SpadeA 听书密钥解密、网页字体码表解密。
- **边缘存储与自动恢复**：支持绑定 EdgeOne KV（`FQ_KV`）持久化设备与密钥，内置设备失效自动重注册与密钥过期自动刷新。

### 1.3 目录结构与模块职责

本目录（`edge-function/`）是一个**完全独立、零外部依赖、可单独拷贝或单独建仓运行与部署**的项目，不依赖上级仓库中的任何文件。

```text
edge-function/
├── src/                               # 核心业务模块（纯 ESM，零外部依赖）
│   ├── crypto.js                      # MD5 / SM3 / Gzip / AES-CBC / AES-GCM / SpadeA / 图片 MIME 探测
│   ├── sign.js                        # Protobuf 编码 / Simon-72(x-argus) / Speck-34(x-ladon) 请求签名
│   ├── cenc.js                        # 纯 JS / WebCrypto CENC AES-128-CTR MP4 原地解密与 HTTP Range 支持
│   ├── hongguo.js                     # 纯 JS 红果短剧匿名协议客户端与视频流签名解析
│   ├── font.js                        # 番茄网页版自定义字体私有区码表解密（3 套码表）
│   ├── text.js                        # UTC+8 时间格式化 / HTML 转纯文本 / 高清封面转换 / CSS 作用域化
│   ├── device.js                      # 设备注册、会员激活、密钥注册、KV/内存缓存与并发去重
│   ├── client.js                      # 番茄上游 API 封装（小说/漫画/听书/短剧）、降级回退与 SSRF 白名单校验
│   ├── clients.js                     # 构建时生成的客户端配置模块（Legado / legado-E / 油猴脚本）
│   └── router.js                      # 统一 HTTP 路由、CORS、可选 API Key 鉴权、响应封装
├── edge-functions/                    # EdgeOne Pages Functions 文件系统路由入口
│   ├── api/[[default]].js             # 通配路由：匹配 /api 及 /api/*
│   ├── reading/[[default]].js         # 通配路由：匹配 /reading/*（兼容原 FQWeb 透传）
│   ├── search.js                      # 兼容入口：/search
│   ├── info.js                        # 兼容入口：/info
│   ├── catalog.js                     # 兼容入口：/catalog
│   ├── content.js                     # 兼容入口：/content
│   └── health.js                      # 兼容入口：/health
├── public/
│   └── index.html                     # 控制台首页（设备指纹、一键批量测试、Legado / legado-E / 油猴脚本二维码与接入）
├── clients/
│   ├── fqweb-edge-helper.user.js      # 基于本 EdgeOne 服务的轻量油猴脚本（默认指向 https://fq.smallyoung.cn）
│   ├── legado-source.json             # 适配本 EdgeOne 服务的标准 Legado（阅读）书源
│   └── legado-e-source.json           # 适配 Luoyacheng/legado-E（阅读 Sigma）的小说/漫画/听书/短剧全套书源
├── dist/
│   └── edgeone-edge-function.js       # 单文件边缘函数产物（供 EdgeOne 控制台直接粘贴）
├── scripts/
│   ├── sync-clients.mjs               # 客户端脚本/书源内嵌生成脚本
│   ├── build-standalone.mjs           # 零依赖打包脚本：合并 src/*.js 生成 dist/edgeone-edge-function.js
│   └── dev-server.mjs                 # 本地 Node 调试服务器（模拟 EdgeOne Pages 静态+函数路由）
├── tests/
│   └── api.test.mjs                   # 基于 node:test 的单元测试与全链路集成测试
├── edgeone.json                       # EdgeOne Pages 项目配置（outputDirectory: public）
├── package.json                       # npm 脚本与 ESM 模块声明
├── .gitignore                         # 独立项目忽略配置
├── README.md                          # 本文档（项目架构、部署与核心机制说明）
└── API.md                             # 独立接口说明文档（参数、示例与响应结构）
```

---

## 2. 部署方式

### 2.1 方式一：腾讯云 EdgeOne Pages（推荐）

EdgeOne Pages 支持 Git 仓库联动部署，部署后同时提供 **在线调试界面（`/`）** 与 **全部 REST 接口**。

#### A. 通过 Git 仓库部署

1. 将 `edge-function/` 目录作为独立仓库推送至 GitHub / GitLab / Gitee / Coding（若仍在 monorepo 中，则在 EdgeOne Pages 项目设置中将 **根目录（Root Directory）** 设为 `edge-function`）。
2. 登录 **腾讯云 EdgeOne 控制台** -> **Pages** -> **创建项目** -> 关联代码仓库。
3. 确认构建配置（根目录的 `edgeone.json` 已预配置）：
   - **构建命令**：留空即可（纯静态 + 原生 ESM 函数，无需安装依赖或编译；如希望每次自动更新 `dist/` 可填 `npm run build`）
   - **输出目录**：`public`
4. **绑定 KV 存储（强烈推荐）**：
   - 在 EdgeOne Pages 控制台 -> **KV 存储** 中新建一个命名空间（例如 `fqweb-kv`）。
   - 进入项目 **设置 -> KV 命名空间绑定**，将其绑定为变量名：`FQ_KV`。
5. **配置环境变量（按需）**：
   - 在项目 **设置 -> 环境变量** 中配置 `FQ_API_KEY` 等变量（详见第 3 节）。
6. 触发部署，等待构建完成后即可通过分配域名或自定义域名访问。

#### B. 通过 EdgeOne CLI 部署

```bash
npm install -g edgeone
edgeone login
# 在项目根目录执行
edgeone pages deploy
```

> 本地调试也可以直接使用内置服务器 `npm run dev`，无需安装 CLI。

---

### 2.2 方式二：腾讯云 EdgeOne 控制台边缘函数（单文件）

如果需要在已有加速站点上通过站点级 **边缘函数（Edge Functions）** 部署：

1. 若修改过 `src/` 下的代码，先在本地重新打包单文件产物：
   ```bash
   npm run build
   ```
   产物会输出到 `dist/edgeone-edge-function.js`（约 94 KB）。
2. 登录 **腾讯云 EdgeOne 控制台** -> 进入目标站点 -> **边缘函数** -> **新建函数**。
3. 将 `dist/edgeone-edge-function.js` 的全部代码复制粘贴到控制台编辑器并保存发布。
4. 在 **触发规则** 中配置匹配规则（例如：`Host 等于 fq.example.com` 或 `URL 路径前缀匹配 /api/`）。
5. （推荐）在边缘函数设置中绑定 KV 命名空间，变量名设为 `FQ_KV`。

> **首页说明**：单文件边缘函数已内嵌 `public/index.html`，浏览器直接访问根路径 `/` 即可打开完整的设备指纹监控与一键全接口测试控制台；若请求头为 `Accept: application/json` 或携带 `?format=json`，则返回 JSON 接口清单。

---

## 3. 环境变量与存储配置

项目通过 `getEnvVar()` 依次从 `context.env`、`globalThis`、`process.env` 读取配置，兼容 EdgeOne Pages、控制台边缘函数和本地 Node 环境。

| 变量 / 绑定名 | 类型 | 是否必填 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `FQ_KV` | EdgeOne KV 绑定 | 推荐 | 无（回退内存） | 持久化存储匿名设备信息（`fq:device:v1`）与章节解密密钥（`fq:keyinfo:v1`），大幅降低冷启动注册耗时 |
| `FQ_API_KEY` | 环境变量 | 可选 | 空（公开访问） | 开启接口鉴权密钥。设置后除 `/api/health`、`/health`、`/api` 外所有接口均需校验（也兼容别名 `API_KEY`） |
| `FQ_DEVICE_ID` | 环境变量 | 可选 | 自动注册 | 手动固定设备 ID（须与 `FQ_INSTALL_ID` 同时设置才生效） |
| `FQ_INSTALL_ID` | 环境变量 | 可选 | 自动注册 | 手动固定安装 ID（须与 `FQ_DEVICE_ID` 同时设置才生效） |
| `FQ_DEVICE_TYPE` | 环境变量 | 可选 | `P30` | 手动固定设备机型（配合手动设备使用） |
| `FQ_DEVICE_BRAND` | 环境变量 | 可选 | `realme` | 手动固定设备品牌（配合手动设备使用） |
| `PORT` | 环境变量 | 仅本地开发 | `8788` | `npm run dev` 本地服务器监听端口 |

---

## 4. 核心机制说明

### 4.1 请求签名机制（`src/sign.js`）

番茄 App 端核心接口均校验字节安全签名头。每次发起上游请求前，`signRequest(url, body)` 会动态生成以下 4~5 个请求头：

1. **`X-SS-STUB`**（仅当有请求体时）：对请求体（字符串或 Gzip 后的二进制 `ArrayBuffer`）计算纯 JS 实现的 MD5 十六进制摘要。
2. **`x-khronos` & `x-ss-req-ticket`**：当前 Unix 秒级时间戳与毫秒级时间戳。
3. **`x-argus`**：
   - 将 `aid=1967`、`device_id`、`licenseId`、`version_name`、`sdkVersion`、时间戳、请求体 SM3 前 6 字节摘要、Query SM3 前 6 字节摘要等字段序列化为自定义 **Protobuf** 字节流并做 PKCS7 填充。
   - 使用固定 32 字节 `signKey` 与随机前缀拼接后做 **SM3**，派生出 4 个 64 位密钥，用 **72 轮 Simon-128/256** 分组加密 Protobuf。
   - 拼接异或前缀并做自异或、字节反转、拼接魔数头部，再以 `signKey` 前/后 16 字节的 MD5 分别作为密钥和 IV 进行 **AES-CBC** 加密，最终 Base64 输出。
4. **`x-ladon`**：
   - 构造明文 `${timestamp}-${licenseId}-${aid}`，生成 4 字节随机数与 `aid` 拼接求 MD5 作为 32 字节密钥，采用 **34 轮 Speck-128/256** 加密并 Base64 输出。

---

### 4.2 设备生命周期与重置机制（`src/device.js`）

由于番茄正文等接口需要绑定合法的设备 ID 与密钥，`DeviceManager` 实现了一套完整的无状态边缘环境设备管理机制：

#### 设备获取优先级

```text
1. 环境变量手动指定（FQ_DEVICE_ID + FQ_INSTALL_ID）
        ↓ 未配置
2. 当前 Isolate 内存缓存（热实例零额外开销）
        ↓ 冷启动为空
3. EdgeOne KV 持久化缓存（key: fq:device:v1）
        ↓ 未绑定 KV 或首次运行
4. 自动注册新虚拟硬件（provisionDevice）
        ↓ 注册网络异常时兜底
5. 内置默认匿名设备（DEFAULT_DEVICE）
```

#### 自动注册三步曲（`provisionDevice`）

1. **生成随机硬件指纹并注册（`registerDevice`）**：随机组合 Android 版本（9–14）、21 种机型、12 个品牌、随机 `cdid` / `openudid` / `clientudid` / `rom` / 本地 IPv6 地址，经 `SHA-512 + Gzip + AES-128-CBC` 封装为 `tt-data=a` 载荷，提交至 `https://i.snssdk.com/service/2/device_register/?tt_data=a`，获取服务端签发的 `device_id` 与 `install_id`。
2. **自动激活体验特权（`activatePremium`）**：签名调用 `/reading/user/privilege/add/v` 为新设备激活阅读特权。
3. **注册正文解密密钥（`registerKey`）**：将 `device_id` 转为 16 字节小端序，使用内置 `SHARED_KEY` 进行 AES-CBC 加密并 Gzip 压缩后提交至 `/reading/crypt/registerkey`，再用 `SHARED_KEY` 解密服务端下发的专属密钥与 `keyver`。
4. **回写持久化**：将设备与密钥异步写入 `FQ_KV`（`fq:device:v1`、`fq:keyinfo:v1`）。

#### 多设备池调度策略（粘性主用 + 并发分摊 + 异常冷却）

- **粘性主用（Sticky Primary）**：单读者连续顺读时优先复用当前主用设备，保持自然连续阅读序列；达到粘性窗口上限（默认 `10 分钟` 或 `80 次请求`，可通过 `FQ_DEVICE_STICKY_MS` / `FQ_DEVICE_STICKY_REQUESTS` 调整）后再平滑切换到池内另一台健康设备。
- **并发分摊（Concurrency Spread）**：当主用设备已有在途请求（`inflight > 0`，如阅读 App 预加载或多人同时请求）时，自动把并发请求分摊到池内其他空闲/低负载健康设备；若池子未满上限（默认 `FQ_DEVICE_POOL_SIZE=4`）且满足全局注册冷却间隔（`FQ_DEVICE_REGISTER_COOLDOWN_MS=15000`），会自动懒扩容新增 1 台设备入池。
- **异常冷却与无感容灾（Failure Cooldown）**：单设备收到空响应、空密文或业务错误码时，不再永久锁死熔断，而是进入指数退避冷却（`60s → 120s → 240s → 300s`，可通过 `FQ_DEVICE_COOLDOWN_MS` 配置），同时将主用自动晋升为池内健康设备并立即切换槽位重试当前请求。每台设备与自己的 `keyInfo` 强绑定存储于 `FQ_KV`（`fq:device_pool:v2`）。
- **设备注销与生命周期控制**：支持通过控制台或接口单台刷新替换（`POST /api/device/refresh?device_id=...`）、单台注销移除（`POST /api/device/remove?device_id=...`）与清空全池注销（`DELETE /api/device?all=1`），彻底清除内存与 KV 中的虚拟硬件指纹及解密密钥。

---

### 4.3 加解密与密钥自动刷新机制

#### 小说/漫画章节正文（AES-CBC + Gzip）

- 请求 `/reader/full/v` 或 `/reader/batch_full/v` 前，先通过 `ensureKeyinfo()` 确认内存或 `FQ_KV` 中已有密钥。
- 若服务端返回 `content === "Invalid"` 或返回的 `key_version` 与本地 `keyver` 不一致：
  - 自动调用 `refreshKey()` 重新向 `/reading/crypt/registerkey` 注册并更新 KV 缓存。
  - **单章接口**最多自动重试 **4 次**；**批量接口**检测到任意章节密钥过期时刷新密钥、等待 `500ms` 后最多自动重试 **2 次**。
- 解密过程：Base64 解码 -> 前 16 字节作为 IV、剩余字节作为密文 -> 用设备专属密钥执行 **AES-CBC** 解密 -> 若 `compress_status === 1` 则经 Web `DecompressionStream("gzip")` 解压 -> 自动识别 `<` 开头的 HTML 字符串或 JSON 漫画对象。

#### 漫画图片解密（AES-GCM）

- 加密图片前 12 字节为 GCM IV，剩余为密文与认证标签；使用章节下发的 16 字节（32 位十六进制）`encrypt_key` 经 Web Crypto `AES-GCM` 实时解密，并按魔数探测真实图片 MIME 类型输出。

#### 听书密钥解密（SpadeA）

- 听书 `playinfo` 返回的 `encryption_key` 为自定义 Base64 编码混淆结构，`decryptSpadeA()` 按异或校验长度、逐字节位计数偏移与 Base36 截断算法还原出明文音频解密密钥。

#### 网页版字体解密（Private Use Area）

- 番茄网页版将部分高频汉字映射到 Unicode 私有区 `U+E3E8`–`U+E55B`（十进制 `58344`–`58715`，共 372 个码位）。`src/font.js` 内置了 3 套完整码表（`DNMrHsV173Pd4pgy`、`fKts9tCXDjS49UhH`、`_search`），O(1) 查表还原明文。

---

### 4.4 多级降级与容错机制

1. **搜索与热搜双通道回退**：`webGetJson()` 优先请求 `https://fanqienovel.com/reading/...`；若遇到非 2xx、空响应或非 JSON（如风控拦截页），自动回退到带完整 App 签名的 `https://reading.snssdk.com/reading/...`。
2. **目录双源回退**：`getCatalog()` 优先调用 App 目录接口 `/bookapi/directory/all_items/v`；若返回为空或非 0 状态码，自动降级调用网页目录接口 `https://fanqienovel.com/api/reader/directory/detail`。
3. **KV 静默降级**：所有 KV 读写均包裹容错处理；未绑定 `FQ_KV` 或 KV 偶发异常时自动退化为当前 Isolate 内存缓存，不中断业务请求。

---

### 4.5 安全与防滥用机制

- **可选 API Key 守卫**：配置 `FQ_API_KEY` 后，所有业务接口与设备刷新接口均强制校验，避免公网边缘额度被他人盗刷。
- **漫画代理 SSRF 防护**：`/api/comic/image` 严格校验 URL 协议（仅 `http:` / `https:`）与主机名，仅允许以下官方 CDN 后缀：`byteimg.com`、`fqnovelpic.com`、`bytecdn.cn`、`fanqienovel.com`、`snssdk.com`，拦截内网 IP 及任意第三方域名。
- **样式表与透传路径校验**：`/api/book/css` 仅允许安全相对路径字符集并拒绝 `..`；`/reading/*` 禁止 `..` 与 `://` 注入，且仅允许 `GET` 请求。
- **脱敏输出**：`/api/health` 仅返回掩码后的 `device_id`（如 `7391****4820`），绝不暴露解密密钥明文。

---

## 5. 本地开发与测试

环境要求：**Node.js >= 20**（无需执行 `npm install`，零外部包依赖）。

```bash
# 进入独立项目目录
cd edge-function

# 1. 启动本地开发与在线调试服务（默认 http://localhost:8788，也支持 npm start）
npm run dev

# 2. 运行全部单元测试与集成测试
npm test

# 3. 重新构建单文件 EdgeOne 控制台边缘函数产物
npm run build
```

自动化测试（`tests/api.test.mjs`）已覆盖：
- MD5（RFC 1321）与 SM3（GB/T 32905-2016）标准向量校验
- Gzip 往返与设备注册加密载荷校验
- 章节 AES-CBC+Gzip 解密、漫画 AES-GCM 解密与 MIME 识别
- `signRequest` 签名头结构校验
- 网页字体解密、HTML 转纯文本、UTC+8 时间格式化、高清封面转换、CSS 作用域化
- 全链路 Mock 接口、KV 读写、`FQ_API_KEY` 鉴权、SSRF 拦截、EdgeOne Pages 入口校验
- `dist/edgeone-edge-function.js` 在模拟 EdgeOne `addEventListener("fetch")` 沙箱中的运行验证

---

## 6. 常见问题与注意事项

1. **首次冷启动稍慢属正常现象**
   - 未绑定 `FQ_KV` 时，边缘节点冷启动首次请求需要完成「注册设备 -> 激活特权 -> 注册密钥」3 次上游交互（约 0.8–1.5 秒），之后同 Isolate 热请求直接复用内存缓存。**强烈建议绑定 `FQ_KV`**，可将跨冷启动延迟降至最低。
2. **边缘节点 IP 地区限制**
   - 番茄上游接口（`snssdk.com` / `fanqienovel.com`）对部分海外数据中心 IP 可能存在风控或空响应。部署 EdgeOne 时建议优先使用中国大陆或周边可用区节点；如遇空响应，可先调用 `POST /api/device/refresh` 测试换设备。
3. **批量拉取章节限流**
   - 原脚本实测单次批量上限为 `30` 章，且高频连续请求建议客户端在批次之间保持 **750ms 以上间隔**，否则上游可能触发软限流（单批只返回少量章节）。
4. **免责声明**
   - 本项目仅供技术学习、协议研究与个人阅读辅助使用，请遵守相关平台服务条款与法律法规，切勿用于大规模商业抓取或非法用途。

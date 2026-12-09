// FQWeb EdgeOne Console Edge Function (Standalone Single-File Bundle)
// Auto-generated from src/*.js and public/index.html by scripts/build-standalone.mjs
// Deploy directly in Tencent Cloud EdgeOne -> Edge Functions (边缘函数)
// Optional bindings/globals:
//   - FQ_KV: EdgeOne KV Namespace (recommended for device & key caching)
//   - FQ_API_KEY: Optional API key for request authentication
//   - FQ_DEVICE_ID / FQ_INSTALL_ID / FQ_DEVICE_TYPE: Optional manual device config

(() => {
  "use strict";

  const __FQ_HOMEPAGE_HTML__ = "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>FQWeb EdgeOne 控制台 · 设备指纹监控与全接口测试</title>\n  <style>\n    :root {\n      --bg: #0b1120;\n      --surface: #111827;\n      --card: #1e293b;\n      --card-soft: #162032;\n      --border: #334155;\n      --border-soft: rgba(148, 163, 184, 0.16);\n      --text: #f1f5f9;\n      --muted: #94a3b8;\n      --accent: #ff5f00;\n      --accent-hover: #ff7a29;\n      --blue: #3b82f6;\n      --ok: #22c55e;\n      --ok-bg: rgba(34, 197, 94, 0.14);\n      --err: #ef4444;\n      --err-bg: rgba(239, 68, 68, 0.14);\n      --warn: #f59e0b;\n      --warn-bg: rgba(245, 158, 11, 0.14);\n      --code-bg: #090e1a;\n      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n    }\n    * { box-sizing: border-box; }\n    body {\n      margin: 0;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n      background: radial-gradient(circle at top right, rgba(255, 95, 0, 0.08), transparent 36%), var(--bg);\n      color: var(--text);\n      line-height: 1.55;\n    }\n    .wrap {\n      max-width: 1200px;\n      margin: 0 auto;\n      padding: 24px 20px 64px;\n    }\n\n    /* Header */\n    header {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      margin-bottom: 22px;\n      padding-bottom: 18px;\n      border-bottom: 1px solid var(--border);\n    }\n    .brand {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n    }\n    h1 {\n      margin: 0;\n      font-size: 22px;\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 10px;\n    }\n    .pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      font-size: 12px;\n      font-weight: 600;\n      padding: 2px 10px;\n      border-radius: 999px;\n      border: 1px solid var(--border);\n      background: var(--card);\n      color: var(--muted);\n    }\n    .pill.orange {\n      background: rgba(255, 95, 0, 0.16);\n      color: #ff944d;\n      border-color: rgba(255, 95, 0, 0.35);\n    }\n    .pill.ok {\n      background: var(--ok-bg);\n      color: #4ade80;\n      border-color: rgba(34, 197, 94, 0.35);\n    }\n    .pill.err {\n      background: var(--err-bg);\n      color: #f87171;\n      border-color: rgba(239, 68, 68, 0.35);\n    }\n    .pill.warn {\n      background: var(--warn-bg);\n      color: #fbbf24;\n      border-color: rgba(245, 158, 11, 0.35);\n    }\n    .dot {\n      width: 7px;\n      height: 7px;\n      border-radius: 50%;\n      background: currentColor;\n      display: inline-block;\n    }\n    .sub { color: var(--muted); font-size: 13px; }\n    .header-right {\n      display: flex;\n      align-items: flex-end;\n      gap: 10px;\n      flex-wrap: wrap;\n    }\n\n    /* Buttons & Inputs */\n    label {\n      display: block;\n      font-size: 12px;\n      color: var(--muted);\n      margin-bottom: 4px;\n    }\n    input, select, textarea {\n      width: 100%;\n      padding: 8px 11px;\n      border-radius: 8px;\n      border: 1px solid var(--border);\n      background: var(--code-bg);\n      color: var(--text);\n      font-size: 13px;\n      outline: none;\n      transition: border-color 0.15s;\n    }\n    input:focus, select:focus, textarea:focus {\n      border-color: var(--accent);\n    }\n    .btn {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      padding: 8px 14px;\n      border-radius: 8px;\n      border: 1px solid transparent;\n      font-size: 13px;\n      font-weight: 600;\n      cursor: pointer;\n      white-space: nowrap;\n      transition: background 0.15s, border-color 0.15s, opacity 0.15s;\n    }\n    .btn:disabled { opacity: 0.55; cursor: not-allowed; }\n    .btn-primary {\n      background: var(--accent);\n      color: #fff;\n    }\n    .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }\n    .btn-secondary {\n      background: var(--card-soft);\n      border-color: var(--border);\n      color: var(--text);\n    }\n    .btn-secondary:hover:not(:disabled) { border-color: #64748b; background: #1e293b; }\n    .btn-danger {\n      background: rgba(239, 68, 68, 0.16);\n      border-color: rgba(239, 68, 68, 0.45);\n      color: #fca5a5;\n    }\n    .btn-danger:hover:not(:disabled) {\n      background: rgba(239, 68, 68, 0.28);\n      color: #fff;\n    }\n    .btn-sm {\n      padding: 5px 10px;\n      font-size: 12px;\n      border-radius: 6px;\n    }\n\n    /* Cards */\n    .card {\n      background: var(--card);\n      border: 1px solid var(--border);\n      border-radius: 14px;\n      padding: 18px 20px;\n      margin-bottom: 20px;\n    }\n    .card-head {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      margin-bottom: 16px;\n    }\n    .card-title {\n      margin: 0;\n      font-size: 16px;\n      font-weight: 700;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n    .btn-group {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 8px;\n    }\n\n    /* Device Summary Grid */\n    .kpi-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));\n      gap: 10px;\n      margin-bottom: 14px;\n    }\n    .kpi {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 10px 12px;\n    }\n    .kpi-label {\n      font-size: 11px;\n      color: var(--muted);\n      margin-bottom: 3px;\n    }\n    .kpi-val {\n      font-size: 13px;\n      font-weight: 600;\n      font-family: var(--mono);\n      word-break: break-all;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 6px;\n    }\n    .copy-mini {\n      background: transparent;\n      border: 1px solid var(--border);\n      color: var(--muted);\n      border-radius: 4px;\n      padding: 1px 5px;\n      font-size: 11px;\n      cursor: pointer;\n    }\n    .copy-mini:hover { color: var(--text); border-color: var(--accent); }\n\n    /* Fingerprint Box */\n    .fp-section {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 12px 14px;\n    }\n    .fp-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      margin-bottom: 10px;\n      font-size: 13px;\n      font-weight: 600;\n      color: #cbd5e1;\n    }\n    .fp-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\n      gap: 8px 14px;\n    }\n    .fp-item {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      padding: 6px 8px;\n      border-radius: 6px;\n      background: rgba(30, 41, 59, 0.45);\n    }\n    .fp-k {\n      font-size: 11px;\n      color: var(--muted);\n    }\n    .fp-v {\n      font-size: 12px;\n      font-family: var(--mono);\n      color: #e2e8f0;\n      word-break: break-all;\n    }\n\n    /* Tabs */\n    .tabs {\n      display: flex;\n      gap: 8px;\n      margin-bottom: 16px;\n      border-bottom: 1px solid var(--border);\n      padding-bottom: 10px;\n    }\n    .tab-btn {\n      background: transparent;\n      border: 1px solid transparent;\n      color: var(--muted);\n      padding: 8px 16px;\n      border-radius: 8px;\n      font-size: 14px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n    .tab-btn:hover { color: var(--text); background: rgba(148, 163, 184, 0.08); }\n    .tab-btn.active {\n      background: rgba(255, 95, 0, 0.14);\n      border-color: rgba(255, 95, 0, 0.4);\n      color: #ff944d;\n    }\n    .tab-pane { display: none; }\n    .tab-pane.active { display: block; }\n\n    /* Test Config Bar */\n    .config-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\n      gap: 10px;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 12px;\n      margin-bottom: 14px;\n    }\n\n    /* Progress & Summary */\n    .summary-bar {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 10px 14px;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      margin-bottom: 12px;\n      font-size: 13px;\n    }\n    .stats {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 14px;\n      align-items: center;\n    }\n    .stat-ok { color: #4ade80; font-weight: 700; }\n    .stat-err { color: #f87171; font-weight: 700; }\n    .stat-skip { color: #fbbf24; font-weight: 700; }\n    .progress-track {\n      width: 100%;\n      height: 6px;\n      background: rgba(148, 163, 184, 0.14);\n      border-radius: 999px;\n      overflow: hidden;\n      margin-bottom: 14px;\n    }\n    .progress-fill {\n      height: 100%;\n      width: 0%;\n      background: linear-gradient(90deg, var(--accent), #22c55e);\n      transition: width 0.25s ease;\n    }\n\n    /* Suite Rows */\n    .suite-list {\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n    }\n    .suite-row {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      overflow: hidden;\n      transition: border-color 0.15s;\n    }\n    .suite-row.pass { border-color: rgba(34, 197, 94, 0.35); }\n    .suite-row.fail { border-color: rgba(239, 68, 68, 0.45); }\n    .suite-row.running { border-color: rgba(255, 95, 0, 0.55); }\n    .suite-head {\n      display: grid;\n      grid-template-columns: 78px 60px minmax(180px, 240px) 1fr auto;\n      align-items: center;\n      gap: 10px;\n      padding: 10px 12px;\n      cursor: pointer;\n    }\n    @media (max-width: 860px) {\n      .suite-head {\n        grid-template-columns: auto auto 1fr;\n      }\n      .suite-summary, .suite-actions {\n        grid-column: 1 / -1;\n      }\n    }\n    .suite-head:hover { background: rgba(255, 255, 255, 0.02); }\n    .method-tag {\n      font-size: 11px;\n      font-weight: 700;\n      font-family: var(--mono);\n      text-align: center;\n      padding: 2px 6px;\n      border-radius: 5px;\n      background: rgba(34, 197, 94, 0.16);\n      color: #4ade80;\n    }\n    .method-tag.post {\n      background: rgba(59, 130, 246, 0.2);\n      color: #60a5fa;\n    }\n    .suite-path {\n      font-family: var(--mono);\n      font-size: 12px;\n      color: #e2e8f0;\n      font-weight: 600;\n      word-break: break-all;\n    }\n    .suite-name {\n      font-size: 12px;\n      color: var(--muted);\n    }\n    .suite-summary {\n      font-size: 12px;\n      color: #cbd5e1;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n    .suite-actions {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      justify-content: flex-end;\n    }\n    .latency {\n      font-family: var(--mono);\n      font-size: 11px;\n      color: var(--muted);\n      min-width: 54px;\n      text-align: right;\n    }\n    .suite-detail {\n      display: none;\n      border-top: 1px solid var(--border-soft);\n      padding: 12px;\n      background: rgba(15, 23, 42, 0.7);\n    }\n    .suite-row.open .suite-detail { display: block; }\n    .req-line {\n      font-family: var(--mono);\n      font-size: 12px;\n      color: #93c5fd;\n      word-break: break-all;\n      margin-bottom: 8px;\n    }\n    pre {\n      margin: 0;\n      padding: 12px;\n      background: #060a13;\n      border: 1px solid var(--border-soft);\n      border-radius: 8px;\n      overflow: auto;\n      max-height: 360px;\n      font-size: 12px;\n      font-family: var(--mono);\n      white-space: pre-wrap;\n      word-break: break-word;\n      color: #e2e8f0;\n    }\n    .img-preview {\n      max-width: 240px;\n      max-height: 240px;\n      border-radius: 8px;\n      border: 1px solid var(--border);\n      display: block;\n      margin-top: 8px;\n    }\n\n    /* Single Debugger */\n    .debug-grid {\n      display: grid;\n      grid-template-columns: 320px 1fr;\n      gap: 16px;\n      align-items: start;\n    }\n    @media (max-width: 860px) {\n      .debug-grid { grid-template-columns: 1fr; }\n    }\n    .ep-list {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      max-height: 560px;\n      overflow-y: auto;\n    }\n    .ep-item {\n      width: 100%;\n      text-align: left;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      padding: 8px 10px;\n      border-radius: 8px;\n      color: var(--text);\n      font-size: 12px;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n    .ep-item:hover, .ep-item.active {\n      border-color: var(--accent);\n      background: rgba(255, 95, 0, 0.1);\n    }\n    .ep-item .desc {\n      margin-left: auto;\n      color: var(--muted);\n      font-size: 11px;\n    }\n\n    /* Toast */\n    .toast {\n      position: fixed;\n      left: 50%;\n      bottom: 28px;\n      transform: translateX(-50%) translateY(20px);\n      background: rgba(15, 23, 42, 0.96);\n      border: 1px solid var(--border);\n      color: #fff;\n      padding: 10px 18px;\n      border-radius: 10px;\n      font-size: 13px;\n      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);\n      opacity: 0;\n      pointer-events: none;\n      transition: all 0.2s ease;\n      z-index: 9999;\n    }\n    .toast.show {\n      opacity: 1;\n      transform: translateX(-50%) translateY(0);\n    }\n  </style>\n</head>\n<body>\n  <div class=\"wrap\">\n    <header>\n      <div class=\"brand\">\n        <h1>\n          FQWeb EdgeOne 控制台\n          <span class=\"pill orange\">EdgeOne Serverless</span>\n          <span class=\"pill\" id=\"serviceBadge\"><span class=\"dot\"></span>检测中…</span>\n        </h1>\n        <div class=\"sub\">实时查看当前注册设备与硬件指纹、一键巡检全部接口可用性、支持手动重置虚拟硬件与单接口调试</div>\n      </div>\n      <div class=\"header-right\">\n        <div style=\"min-width: 240px;\">\n          <label for=\"apiKeyInput\">可选 API Key（若已配置 FQ_API_KEY）</label>\n          <input id=\"apiKeyInput\" type=\"password\" placeholder=\"留空则不携带 X-API-Key\" />\n        </div>\n      </div>\n    </header>\n\n    <!-- Device & Fingerprint Panel -->\n    <section class=\"card\" id=\"deviceCard\">\n      <div class=\"card-head\">\n        <h2 class=\"card-title\">\n          当前注册设备与硬件指纹\n          <span class=\"pill\" id=\"deviceSourceBadge\">未加载</span>\n          <span class=\"pill\" id=\"kvBadge\">KV: -</span>\n        </h2>\n        <div class=\"btn-group\">\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnRefreshInfo\">刷新状态</button>\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnInitDevice\">初始化 / 注册设备</button>\n          <button class=\"btn btn-danger btn-sm\" id=\"btnResetDevice\">手动重置设备</button>\n        </div>\n      </div>\n\n      <div class=\"kpi-grid\" id=\"deviceKpis\">\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">Device ID</div>\n          <div class=\"kpi-val\" id=\"kpiDeviceId\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">Install ID</div>\n          <div class=\"kpi-val\" id=\"kpiInstallId\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">解密密钥状态 / keyver</div>\n          <div class=\"kpi-val\" id=\"kpiKey\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">特权过期时间</div>\n          <div class=\"kpi-val\" id=\"kpiVip\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">品牌 / 机型</div>\n          <div class=\"kpi-val\" id=\"kpiModel\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">注册时间</div>\n          <div class=\"kpi-val\" id=\"kpiRegTime\">-</div>\n        </div>\n      </div>\n\n      <div class=\"fp-section\">\n        <div class=\"fp-head\">\n          <span>硬件指纹详情（用于设备注册与协议签名）</span>\n          <span class=\"sub\" id=\"fpHint\">点击“初始化 / 注册设备”或“手动重置设备”可生成全新随机指纹</span>\n        </div>\n        <div class=\"fp-grid\" id=\"fingerprintGrid\">\n          <div class=\"sub\">正在加载设备与指纹信息…</div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Main Workbench Card -->\n    <section class=\"card\">\n      <div class=\"tabs\">\n        <button class=\"tab-btn active\" data-tab=\"suite\">一键全接口测试（批量巡检）</button>\n        <button class=\"tab-btn\" data-tab=\"single\">单接口自定义调试</button>\n      </div>\n\n      <!-- Tab 1: Full API Batch Suite -->\n      <div class=\"tab-pane active\" id=\"tab-suite\">\n        <div class=\"card-head\" style=\"margin-bottom: 12px;\">\n          <div>\n            <div style=\"font-size: 14px; font-weight: 600;\">默认测试参数（留空项将在执行过程中自动从上游结果联动提取）</div>\n            <div class=\"sub\">按依赖顺序自动检测全部 17 个只读/功能接口，并将所有接口状态、耗时与响应结果完整罗列</div>\n          </div>\n          <div class=\"btn-group\">\n            <button class=\"btn btn-primary\" id=\"btnRunAll\">▶ 一键测试全部接口</button>\n            <button class=\"btn btn-secondary\" id=\"btnStopAll\" disabled>停止</button>\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnExpandAll\">展开全部</button>\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnCollapseAll\">折叠全部</button>\n          </div>\n        </div>\n\n        <div class=\"config-grid\">\n          <div>\n            <label for=\"cfgQuery\">搜索关键词 (query)</label>\n            <input id=\"cfgQuery\" value=\"十日终焉\" />\n          </div>\n          <div>\n            <label for=\"cfgBookId\">测试书籍 ID (book_id)</label>\n            <input id=\"cfgBookId\" value=\"7143038691944959011\" />\n          </div>\n          <div>\n            <label for=\"cfgItemId\">章节 ID (可选，留空自动提取)</label>\n            <input id=\"cfgItemId\" placeholder=\"自动从目录结果获取首章\" />\n          </div>\n          <div>\n            <label for=\"cfgToneId\">听书音色 ID (可选，留空自动提取)</label>\n            <input id=\"cfgToneId\" placeholder=\"自动从音色列表获取\" />\n          </div>\n          <div>\n            <label for=\"cfgFontText\">字体解密测试密文</label>\n            <input id=\"cfgFontText\" value=\"&#xe3e8;&#xe3e9;&#xe3ea;\" />\n          </div>\n        </div>\n\n        <div class=\"summary-bar\">\n          <div class=\"stats\">\n            <span>总计：<strong id=\"statTotal\">17</strong></span>\n            <span>通过：<span class=\"stat-ok\" id=\"statPass\">0</span></span>\n            <span>失败：<span class=\"stat-err\" id=\"statFail\">0</span></span>\n            <span>跳过：<span class=\"stat-skip\" id=\"statSkip\">0</span></span>\n            <span>状态：<strong id=\"statState\">待测试</strong></span>\n          </div>\n          <div class=\"sub\" id=\"statElapsed\">总耗时：-</div>\n        </div>\n        <div class=\"progress-track\"><div class=\"progress-fill\" id=\"progressFill\"></div></div>\n\n        <div class=\"suite-list\" id=\"suiteList\"></div>\n      </div>\n\n      <!-- Tab 2: Single Endpoint Debugger -->\n      <div class=\"tab-pane\" id=\"tab-single\">\n        <div class=\"debug-grid\">\n          <div class=\"ep-list\" id=\"singleEpList\"></div>\n          <div>\n            <div class=\"card-head\" style=\"margin-bottom: 10px;\">\n              <h3 style=\"margin:0;font-size:15px;\" id=\"singleTitle\">接口调试</h3>\n              <button class=\"btn btn-primary btn-sm\" id=\"btnSendSingle\">发送请求</button>\n            </div>\n            <div class=\"req-line\" id=\"singlePreviewUrl\"></div>\n            <div id=\"singleParams\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px;\"></div>\n            <div style=\"display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:6px;\">\n              <span id=\"singleStatus\">等待请求…</span>\n              <span id=\"singleLatency\"></span>\n            </div>\n            <div id=\"singleImageWrap\"></div>\n            <pre id=\"singleOutput\">{}</pre>\n          </div>\n        </div>\n      </div>\n    </section>\n  </div>\n\n  <div class=\"toast\" id=\"toast\"></div>\n\n  <script>\n    // -------------------- Shared Helpers --------------------\n    const apiKeyInput = document.getElementById(\"apiKeyInput\");\n    apiKeyInput.value = sessionStorage.getItem(\"fq_api_key\") || \"\";\n    apiKeyInput.addEventListener(\"input\", () => {\n      sessionStorage.setItem(\"fq_api_key\", apiKeyInput.value.trim());\n    });\n\n    function getAuthHeaders(extra = {}) {\n      const headers = { ...extra };\n      const key = apiKeyInput.value.trim();\n      if (key) headers[\"X-API-Key\"] = key;\n      return headers;\n    }\n\n    let toastTimer = null;\n    function showToast(msg) {\n      const el = document.getElementById(\"toast\");\n      el.textContent = msg;\n      el.classList.add(\"show\");\n      clearTimeout(toastTimer);\n      toastTimer = setTimeout(() => el.classList.remove(\"show\"), 2800);\n    }\n\n    function escapeHtml(str) {\n      return String(str ?? \"\")\n        .replace(/&/g, \"&amp;\")\n        .replace(/</g, \"&lt;\")\n        .replace(/>/g, \"&gt;\")\n        .replace(/\"/g, \"&quot;\");\n    }\n\n    function fmtTime(ts) {\n      if (!ts) return \"-\";\n      const d = new Date(Number(ts));\n      if (Number.isNaN(d.getTime())) return String(ts);\n      const p = (n) => String(n).padStart(2, \"0\");\n      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;\n    }\n\n    async function copyText(text) {\n      try {\n        await navigator.clipboard.writeText(text);\n        showToast(\"已复制到剪贴板\");\n      } catch {\n        showToast(\"复制失败，请手动选中复制\");\n      }\n    }\n\n    // -------------------- Device & Fingerprint Panel --------------------\n    const SOURCE_LABELS = {\n      auto_registered: { text: \"自动注册\", cls: \"ok\" },\n      env: { text: \"环境变量固定\", cls: \"orange\" },\n      default_fallback: { text: \"内置兜底设备\", cls: \"warn\" },\n      none: { text: \"尚未初始化\", cls: \"\" },\n    };\n\n    function renderCopyable(el, value, fallback = \"-\") {\n      if (!value) {\n        el.textContent = fallback;\n        return;\n      }\n      el.innerHTML = `<span>${escapeHtml(value)}</span><button class=\"copy-mini\" type=\"button\">复制</button>`;\n      el.querySelector(\"button\").addEventListener(\"click\", () => copyText(value));\n    }\n\n    function renderDeviceStatus(dev) {\n      const badge = document.getElementById(\"deviceSourceBadge\");\n      const kvBadge = document.getElementById(\"kvBadge\");\n      const src = SOURCE_LABELS[dev?.source] || SOURCE_LABELS.none;\n      badge.className = `pill ${src.cls}`;\n      badge.innerHTML = `<span class=\"dot\"></span>${src.text}`;\n\n      kvBadge.className = `pill ${dev?.kv_enabled ? \"ok\" : \"warn\"}`;\n      kvBadge.textContent = dev?.kv_enabled ? \"KV: 已绑定 (FQ_KV)\" : \"KV: 未绑定 (内存模式)\";\n\n      renderCopyable(document.getElementById(\"kpiDeviceId\"), dev?.device_id || dev?.device_id_masked, \"未初始化\");\n      renderCopyable(document.getElementById(\"kpiInstallId\"), dev?.install_id || dev?.install_id_masked, \"未初始化\");\n\n      const keyEl = document.getElementById(\"kpiKey\");\n      if (dev?.has_key) {\n        keyEl.innerHTML = `<span style=\"color:#4ade80\">已就绪</span><span style=\"color:var(--muted)\">v${escapeHtml(dev.keyver ?? \"?\")}</span>`;\n      } else {\n        keyEl.innerHTML = `<span style=\"color:#fbbf24\">未加载 / 按需获取</span>`;\n      }\n\n      document.getElementById(\"kpiVip\").textContent = dev?.vip_expire_time || \"-\";\n      document.getElementById(\"kpiModel\").textContent =\n        dev?.device_brand || dev?.device_type\n          ? `${dev.device_brand || \"-\"} / ${dev.device_type || \"-\"}`\n          : \"-\";\n      document.getElementById(\"kpiRegTime\").textContent = fmtTime(dev?.registered_at);\n\n      const fpGrid = document.getElementById(\"fingerprintGrid\");\n      const fpHint = document.getElementById(\"fpHint\");\n      const fp = dev?.fingerprint;\n\n      if (!dev?.initialized) {\n        fpHint.textContent = \"当前尚未注册设备，点击上方“初始化 / 注册设备”或运行接口测试将自动注册\";\n        fpGrid.innerHTML = `<div class=\"sub\">暂无已注册设备。首次调用上游接口或点击“初始化 / 注册设备”后将在此展示完整虚拟硬件指纹。</div>`;\n        return;\n      }\n\n      if (!fp) {\n        fpHint.textContent =\n          dev.source === \"env\"\n            ? \"当前使用环境变量手动固定设备（不含随机注册指纹）\"\n            : dev.source === \"default_fallback\"\n              ? \"当前处于内置默认兜底设备，可点击“手动重置设备”尝试重新注册\"\n              : \"缓存设备未记录完整指纹，点击“手动重置设备”可生成完整硬件指纹\";\n        fpGrid.innerHTML = `\n          <div class=\"fp-item\"><span class=\"fp-k\">设备型号 (device_type)</span><span class=\"fp-v\">${escapeHtml(dev.device_type || \"-\")}</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">设备品牌 (device_brand)</span><span class=\"fp-v\">${escapeHtml(dev.device_brand || \"-\")}</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">客户端版本</span><span class=\"fp-v\">com.dragon.read / 7.0.1.32 (70132)</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">应用 ID / 渠道</span><span class=\"fp-v\">aid=1967 / channel=43536163a</span></div>\n        `;\n        return;\n      }\n\n      fpHint.textContent = `注册于 ${fmtTime(dev.registered_at)} · 每次手动重置都会重新生成全新随机硬件指纹`;\n      const fields = [\n        [\"品牌 / 制造商\", `${fp.device_brand || \"-\"} / ${fp.device_manufacturer || \"-\"}`],\n        [\"设备型号 (device_model)\", fp.device_model || \"-\"],\n        [\"操作系统 (OS / API)\", `${fp.os || \"Android\"} ${fp.os_version || \"-\"} (API ${fp.os_api || \"-\"})`],\n        [\"CPU 架构 / 分辨率 / DPI\", `${fp.cpu_abi || \"-\"} · ${fp.resolution || \"-\"} · ${fp.density_dpi || \"-\"}dpi`],\n        [\"ROM 标识 / Build\", `${fp.rom || \"-\"} / ${fp.release_build || \"-\"}`],\n        [\"ROM 版本 (rom_version)\", fp.rom_version || \"-\"],\n        [\"CDID\", fp.cdid || \"-\"],\n        [\"OpenUDID\", fp.openudid || \"-\"],\n        [\"ClientUDID\", fp.clientudid || \"-\"],\n        [\"Request ID (req_id)\", fp.req_id || \"-\"],\n        [\"签名哈希 (sig_hash)\", fp.sig_hash || \"-\"],\n        [\"IPv6 列表\", Array.isArray(fp.ipv6_list) ? fp.ipv6_list.join(\" , \") : \"-\"],\n        [\"模拟首次安装时间\", fmtTime(fp.apk_first_install_time)],\n        [\"客户端标识\", \"com.dragon.read · aid=1967 · 7.0.1.32\"],\n      ];\n\n      fpGrid.innerHTML = fields\n        .map(\n          ([k, v]) =>\n            `<div class=\"fp-item\"><span class=\"fp-k\">${escapeHtml(k)}</span><span class=\"fp-v\">${escapeHtml(v)}</span></div>`\n        )\n        .join(\"\");\n    }\n\n    async function loadDeviceInfo(init = false) {\n      const serviceBadge = document.getElementById(\"serviceBadge\");\n      try {\n        const healthRes = await fetch(\"/api/health\");\n        const healthJson = await healthRes.json();\n        if (healthRes.ok && healthJson.code === 0) {\n          serviceBadge.className = \"pill ok\";\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务正常`;\n        } else {\n          serviceBadge.className = \"pill err\";\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务异常`;\n        }\n\n        const url = init ? \"/api/device/info?init=1\" : \"/api/device/info\";\n        const res = await fetch(url, { headers: getAuthHeaders() });\n        const json = await res.json();\n        if (res.status === 401) {\n          renderDeviceStatus(healthJson?.data?.device || {});\n          showToast(\"已开启 API Key 鉴权，请在右上角填写 FQ_API_KEY 查看完整设备信息\");\n          return;\n        }\n        if (res.ok && json.code === 0) {\n          renderDeviceStatus(json.data);\n          if (init) showToast(\"设备信息已加载 / 初始化完成\");\n        } else {\n          renderDeviceStatus(healthJson?.data?.device || {});\n          showToast(`获取设备状态失败：${json.message || res.status}`);\n        }\n      } catch (err) {\n        serviceBadge.className = \"pill err\";\n        serviceBadge.innerHTML = `<span class=\"dot\"></span>连接失败`;\n        showToast(`请求失败：${err.message || err}`);\n      }\n    }\n\n    document.getElementById(\"btnRefreshInfo\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      btn.disabled = true;\n      await loadDeviceInfo(false);\n      btn.disabled = false;\n      showToast(\"状态已刷新\");\n    });\n\n    document.getElementById(\"btnInitDevice\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      const old = btn.textContent;\n      btn.disabled = true;\n      btn.textContent = \"初始化中…\";\n      await loadDeviceInfo(true);\n      btn.textContent = old;\n      btn.disabled = false;\n    });\n\n    document.getElementById(\"btnResetDevice\").addEventListener(\"click\", async (e) => {\n      if (!confirm(\"确认手动重置当前设备？将丢弃旧设备与密钥缓存，并向番茄上游重新注册一套全新虚拟硬件指纹。\")) {\n        return;\n      }\n      const btn = e.currentTarget;\n      const old = btn.textContent;\n      btn.disabled = true;\n      btn.textContent = \"正在重置注册…\";\n      try {\n        const res = await fetch(\"/api/device/refresh\", {\n          method: \"POST\",\n          headers: getAuthHeaders(),\n        });\n        const json = await res.json();\n        if (res.ok && json.code === 0) {\n          renderDeviceStatus(json.data);\n          showToast(`重置成功！新设备：${json.data.device_brand || \"\"} ${json.data.device_type || \"\"} (${json.data.device_id_masked || \"\"})`);\n        } else {\n          showToast(`重置失败：${json.message || \"HTTP \" + res.status}`);\n        }\n      } catch (err) {\n        showToast(`重置异常：${err.message || err}`);\n      } finally {\n        btn.textContent = old;\n        btn.disabled = false;\n      }\n    });\n\n    // -------------------- Tabs --------------------\n    document.querySelectorAll(\".tab-btn\").forEach((btn) => {\n      btn.addEventListener(\"click\", () => {\n        const target = btn.dataset.tab;\n        document.querySelectorAll(\".tab-btn\").forEach((b) => b.classList.toggle(\"active\", b === btn));\n        document.querySelectorAll(\".tab-pane\").forEach((p) => p.classList.toggle(\"active\", p.id === `tab-${target}`));\n      });\n    });\n\n    // -------------------- Full API Test Suite --------------------\n    const suiteCtx = {\n      bookId: \"\",\n      itemIds: [],\n      toneId: \"\",\n      coverUrl: \"\",\n      cssMap: \"\",\n    };\n\n    function getBaseCfg() {\n      return {\n        query: document.getElementById(\"cfgQuery\").value.trim() || \"十日终焉\",\n        bookId: document.getElementById(\"cfgBookId\").value.trim() || suiteCtx.bookId || \"7143038691944959011\",\n        itemId: document.getElementById(\"cfgItemId\").value.trim() || suiteCtx.itemIds[0] || \"\",\n        itemIds: document.getElementById(\"cfgItemId\").value.trim()\n          ? document.getElementById(\"cfgItemId\").value.trim().split(\",\").map((s) => s.trim()).filter(Boolean)\n          : suiteCtx.itemIds.slice(0, 2),\n        toneId: document.getElementById(\"cfgToneId\").value.trim() || suiteCtx.toneId || \"\",\n        fontText: document.getElementById(\"cfgFontText\").value || \"\\ue3e8\\ue3e9\\ue3ea\",\n      };\n    }\n\n    const SUITE_CASES = [\n      {\n        id: \"manifest\",\n        method: \"GET\",\n        path: \"/api\",\n        name: \"接口清单\",\n        build: () => ({ url: \"/api\" }),\n        check: (j) => {\n          const count = j?.data?.endpoints?.length || 0;\n          return { ok: j?.code === 0 && count > 0, summary: `返回 ${count} 个接口定义` };\n        },\n      },\n      {\n        id: \"health\",\n        method: \"GET\",\n        path: \"/api/health\",\n        name: \"健康检查\",\n        build: () => ({ url: \"/api/health\" }),\n        check: (j) => ({\n          ok: j?.code === 0 && j?.data?.status === \"healthy\",\n          summary: `状态 healthy · KV=${j?.data?.device?.kv_enabled ? \"已绑定\" : \"内存\"}`,\n        }),\n      },\n      {\n        id: \"device_info\",\n        method: \"GET\",\n        path: \"/api/device/info\",\n        name: \"设备与指纹\",\n        build: () => ({ url: \"/api/device/info?init=1\" }),\n        check: (j) => {\n          if (j?.code === 0 && j?.data) renderDeviceStatus(j.data);\n          const d = j?.data;\n          return {\n            ok: j?.code === 0 && Boolean(d?.initialized),\n            summary: d?.initialized\n              ? `${d.device_brand || \"\"} ${d.device_type || \"\"} · ${d.device_id_masked || \"\"} · keyver=${d.keyver ?? \"-\"}`\n              : \"设备未初始化\",\n          };\n        },\n      },\n      {\n        id: \"search\",\n        method: \"GET\",\n        path: \"/api/search\",\n        name: \"关键词搜索\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/search?query=${encodeURIComponent(c.query)}&tab_type=1` };\n        },\n        check: (j) => {\n          const books = j?.data?.books || [];\n          if (books[0]?.book_id && !document.getElementById(\"cfgBookId\").value.trim()) {\n            suiteCtx.bookId = books[0].book_id;\n          }\n          if (books[0]?.cover_url && !suiteCtx.coverUrl) {\n            suiteCtx.coverUrl = books[0].cover_url;\n          }\n          return {\n            ok: j?.code === 0 && books.length > 0,\n            summary: books.length ? `命中 ${books.length} 本，首本《${books[0].title}》` : \"未返回书籍结果\",\n          };\n        },\n      },\n      {\n        id: \"landing\",\n        method: \"GET\",\n        path: \"/api/search/landing\",\n        name: \"热搜与推荐\",\n        build: () => ({ url: \"/api/search/landing\" }),\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : [];\n          return {\n            ok: j?.code === 0 && list.length > 0,\n            summary: `返回 ${list.length} 个推荐分组`,\n          };\n        },\n      },\n      {\n        id: \"book_info\",\n        method: \"GET\",\n        path: \"/api/book/info\",\n        name: \"书籍详情\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/book/info?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const d = j?.data;\n          if (d?.cover_url) suiteCtx.coverUrl = d.cover_url;\n          return {\n            ok: j?.code === 0 && Boolean(d?.book_id),\n            summary: d?.title ? `《${d.title}》 · ${d.author || \"-\"} · ${d.status || \"-\"}` : \"未获取到书籍详情\",\n          };\n        },\n      },\n      {\n        id: \"catalog\",\n        method: \"GET\",\n        path: \"/api/book/catalog\",\n        name: \"书籍目录\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/book/catalog?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const ids = j?.data?.all_item_ids || [];\n          if (ids.length > 0) suiteCtx.itemIds = ids.slice(0, 3);\n          return {\n            ok: j?.code === 0 && ids.length > 0,\n            summary: ids.length\n              ? `共 ${j.data.total_chapters || ids.length} 章，已提取 item_id=${ids[0]}`\n              : \"目录为空\",\n          };\n        },\n      },\n      {\n        id: \"chapter_info\",\n        method: \"GET\",\n        path: \"/api/chapter/info\",\n        name: \"章节元信息\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemIds.length) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\n          return { url: `/api/chapter/info?item_ids=${encodeURIComponent(c.itemIds.join(\",\"))}` };\n        },\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : j?.data ? [j.data] : [];\n          return {\n            ok: j?.code === 0 && list.length > 0,\n            summary: list.length ? `获取到 ${list.length} 章元信息（${list[0].title || list[0].item_id}）` : \"无元信息\",\n          };\n        },\n      },\n      {\n        id: \"chapter_content\",\n        method: \"GET\",\n        path: \"/api/chapter/content\",\n        name: \"单章解密正文\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\n          return { url: `/api/chapter/content?item_id=${encodeURIComponent(c.itemId)}&format=both` };\n        },\n        check: (j) => {\n          const d = j?.data;\n          if (d?.novel_data?.css_map) suiteCtx.cssMap = d.novel_data.css_map;\n          const textLen = typeof d?.text === \"string\" ? d.text.length : 0;\n          const htmlLen = typeof d?.content === \"string\" ? d.content.length : 0;\n          const comicCount = d?.comic?.images?.length || 0;\n          const ok = j?.code === 0 && (textLen > 0 || htmlLen > 0 || comicCount > 0);\n          return {\n            ok,\n            summary: comicCount\n              ? `漫画章节 · ${comicCount} 页`\n              : `小说解密成功 · 纯文本 ${textLen} 字 / HTML ${htmlLen} 字符`,\n          };\n        },\n      },\n      {\n        id: \"chapter_batch\",\n        method: \"POST\",\n        path: \"/api/chapter/batch\",\n        name: \"批量解密正文\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemIds.length) return { skip: \"缺少 item_ids（请先运行目录测试或手动填写章节 ID）\" };\n          return {\n            url: \"/api/chapter/batch\",\n            method: \"POST\",\n            body: JSON.stringify({ item_ids: c.itemIds, book_id: c.bookId, format: \"text\" }),\n            headers: { \"Content-Type\": \"application/json\" },\n          };\n        },\n        check: (j) => {\n          const entries = j?.data && typeof j.data === \"object\" ? Object.values(j.data) : [];\n          const okCount = entries.filter((x) => !x?.error && x?.content).length;\n          const firstErr = entries.find((x) => x?.error)?.error;\n          return {\n            ok: j?.code === 0 && okCount > 0,\n            summary:\n              okCount > 0\n                ? `批量解密成功 ${okCount}/${entries.length} 章`\n                : `批量解密失败 0/${entries.length} 章${firstErr ? ` · ${firstErr}` : \"\"}`,\n          };\n        },\n      },\n      {\n        id: \"audio_tones\",\n        method: \"GET\",\n        path: \"/api/audio/tones\",\n        name: \"听书音色列表\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/audio/tones?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const tones = Array.isArray(j?.data) ? j.data : [];\n          if (tones[0]?.id != null) suiteCtx.toneId = String(tones[0].id);\n          return {\n            ok: j?.code === 0 && tones.length > 0,\n            summary: tones.length ? `可用音色 ${tones.length} 个（首个：${tones[0].name} id=${tones[0].id}）` : \"无可用音色\",\n          };\n        },\n      },\n      {\n        id: \"audio_playinfo\",\n        method: \"GET\",\n        path: \"/api/audio/playinfo\",\n        name: \"听书播放地址\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\n          return {\n            url: `/api/audio/playinfo?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\n          };\n        },\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : [];\n          const first = list[0];\n          const urlCount = first?.urls?.length || 0;\n          return {\n            ok: j?.code === 0 && urlCount > 0,\n            summary: urlCount\n              ? `返回 ${urlCount} 条音频地址 · 加密=${first.is_encrypt ? \"是(已解密SpadeA)\" : \"否\"}`\n              : \"未返回音频地址\",\n          };\n        },\n      },\n      {\n        id: \"audio_timepoint\",\n        method: \"GET\",\n        path: \"/api/audio/timepoint\",\n        name: \"听书时间戳\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\n          return {\n            url: `/api/audio/timepoint?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\n          };\n        },\n        check: (j) => {\n          const pts = Array.isArray(j?.data) ? j.data : [];\n          return {\n            ok: j?.code === 0 && pts.length > 0,\n            summary: pts.length ? `返回 ${pts.length} 条段落时间点` : \"无时间点数据\",\n          };\n        },\n      },\n      {\n        id: \"font_decrypt\",\n        method: \"GET\",\n        path: \"/api/font/decrypt\",\n        name: \"网页字体解密\",\n        build: () => {\n          const c = getBaseCfg();\n          return {\n            url: `/api/font/decrypt?text=${encodeURIComponent(c.fontText)}&font_id=DNMrHsV173Pd4pgy`,\n          };\n        },\n        check: (j) => {\n          const dec = j?.data?.decrypted || \"\";\n          return {\n            ok: j?.code === 0 && dec.length > 0,\n            summary: `解密结果：“${dec}”`,\n          };\n        },\n      },\n      {\n        id: \"book_css\",\n        method: \"GET\",\n        path: \"/api/book/css\",\n        name: \"书籍样式表\",\n        build: () => {\n          if (suiteCtx.cssMap) {\n            return {\n              url: `/api/book/css?css_map=${encodeURIComponent(suiteCtx.cssMap)}&scope=%23reader&format=json`,\n            };\n          }\n          return { skip: \"当前测试章节不含 css_map（出版书/特殊排版书会返回样式表）\" };\n        },\n        check: (j) => ({\n          ok: j?.code === 0,\n          summary: `获取到 CSS 长度 ${j?.data?.css?.length ?? 0} 字符`,\n        }),\n      },\n      {\n        id: \"comic_image\",\n        method: \"GET\",\n        path: \"/api/comic/image\",\n        name: \"图片解密代理\",\n        isBinaryImage: true,\n        build: () => {\n          if (!suiteCtx.coverUrl) return { skip: \"暂无可测试官方 CDN 图片 URL（依赖书籍详情/搜索结果）\" };\n          return { url: `/api/comic/image?url=${encodeURIComponent(suiteCtx.coverUrl)}` };\n        },\n        checkBinary: (blob, res) => ({\n          ok: res.ok && blob.size > 0 && (res.headers.get(\"content-type\") || \"\").startsWith(\"image/\"),\n          summary: `代理返回 ${res.headers.get(\"content-type\")} · ${(blob.size / 1024).toFixed(1)} KB`,\n        }),\n      },\n      {\n        id: \"reading_proxy\",\n        method: \"GET\",\n        path: \"/reading/bookapi/bookmall/cell/change/v1/\",\n        name: \"原FQWeb透传\",\n        build: () => ({\n          url: \"/reading/bookapi/bookmall/cell/change/v1/?change_type=0&selected_items=&tab_type=8&cell_id=6952850996422770718&version_tag=video_first_v1\",\n        }),\n        check: (j) => ({\n          ok: j && typeof j === \"object\" && (j.code === 0 || j.data !== undefined),\n          summary: j?.code === 0 ? \"透传上游成功 (code=0)\" : `上游返回 code=${j?.code ?? \"unknown\"}`,\n        }),\n      },\n    ];\n\n    const suiteState = new Map();\n    const suiteListEl = document.getElementById(\"suiteList\");\n\n    function renderSuiteSkeleton() {\n      suiteListEl.innerHTML = \"\";\n      document.getElementById(\"statTotal\").textContent = String(SUITE_CASES.length);\n      for (const tc of SUITE_CASES) {\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\n        const row = document.createElement(\"div\");\n        row.className = \"suite-row\";\n        row.id = `row-${tc.id}`;\n        row.innerHTML = `\n          <div class=\"suite-head\">\n            <span class=\"pill\" data-role=\"badge\">待测</span>\n            <span class=\"method-tag ${tc.method === \"POST\" ? \"post\" : \"\"}\">${tc.method}</span>\n            <div>\n              <div class=\"suite-path\">${escapeHtml(tc.path)}</div>\n              <div class=\"suite-name\">${escapeHtml(tc.name)}</div>\n            </div>\n            <div class=\"suite-summary\" data-role=\"summary\">点击「一键测试全部接口」或右侧「单测」开始</div>\n            <div class=\"suite-actions\">\n              <span class=\"latency\" data-role=\"latency\">-</span>\n              <button class=\"btn btn-secondary btn-sm\" type=\"button\" data-role=\"runOne\">单测</button>\n            </div>\n          </div>\n          <div class=\"suite-detail\">\n            <div class=\"req-line\" data-role=\"reqLine\">尚未执行</div>\n            <div data-role=\"extraMedia\"></div>\n            <pre data-role=\"respPre\">暂无响应</pre>\n          </div>\n        `;\n        row.querySelector(\".suite-head\").addEventListener(\"click\", (e) => {\n          if (e.target.closest('[data-role=\"runOne\"]')) return;\n          row.classList.toggle(\"open\");\n        });\n        row.querySelector('[data-role=\"runOne\"]').addEventListener(\"click\", (e) => {\n          e.stopPropagation();\n          runSingleSuiteCase(tc);\n        });\n        suiteListEl.appendChild(row);\n      }\n    }\n\n    function updateSuiteSummary(stateText, totalMs) {\n      let pass = 0, fail = 0, skip = 0, done = 0;\n      for (const s of suiteState.values()) {\n        if (s.status === \"pass\") { pass++; done++; }\n        else if (s.status === \"fail\") { fail++; done++; }\n        else if (s.status === \"skip\") { skip++; done++; }\n      }\n      document.getElementById(\"statPass\").textContent = String(pass);\n      document.getElementById(\"statFail\").textContent = String(fail);\n      document.getElementById(\"statSkip\").textContent = String(skip);\n      if (stateText) document.getElementById(\"statState\").textContent = stateText;\n      if (totalMs !== undefined) document.getElementById(\"statElapsed\").textContent = `总耗时：${totalMs} ms`;\n      document.getElementById(\"progressFill\").style.width = `${Math.round((done / SUITE_CASES.length) * 100)}%`;\n    }\n\n    function setRowUI(tcId, { status, badgeText, summary, latencyText, reqText, respText, imageBlobUrl }) {\n      const row = document.getElementById(`row-${tcId}`);\n      if (!row) return;\n      row.classList.remove(\"pass\", \"fail\", \"running\");\n      if (status === \"pass\" || status === \"fail\" || status === \"running\") row.classList.add(status);\n\n      const badge = row.querySelector('[data-role=\"badge\"]');\n      badge.className = `pill ${status === \"pass\" ? \"ok\" : status === \"fail\" ? \"err\" : status === \"skip\" ? \"warn\" : status === \"running\" ? \"orange\" : \"\"}`;\n      badge.textContent = badgeText;\n\n      if (summary !== undefined) row.querySelector('[data-role=\"summary\"]').textContent = summary;\n      if (latencyText !== undefined) row.querySelector('[data-role=\"latency\"]').textContent = latencyText;\n      if (reqText !== undefined) row.querySelector('[data-role=\"reqLine\"]').textContent = reqText;\n      if (respText !== undefined) row.querySelector('[data-role=\"respPre\"]').textContent = respText;\n\n      const mediaEl = row.querySelector('[data-role=\"extraMedia\"]');\n      mediaEl.innerHTML = \"\";\n      if (imageBlobUrl) {\n        const img = document.createElement(\"img\");\n        img.src = imageBlobUrl;\n        img.className = \"img-preview\";\n        img.alt = \"代理图片预览\";\n        mediaEl.appendChild(img);\n      }\n    }\n\n    async function runSingleSuiteCase(tc, abortSignal) {\n      const built = tc.build();\n      if (built.skip) {\n        suiteState.set(tc.id, { status: \"skip\", latency: 0 });\n        setRowUI(tc.id, {\n          status: \"skip\",\n          badgeText: \"跳过\",\n          summary: built.skip,\n          latencyText: \"-\",\n          reqText: `${tc.method} ${tc.path}`,\n          respText: built.skip,\n        });\n        updateSuiteSummary();\n        return;\n      }\n\n      const method = built.method || tc.method;\n      const fullUrl = new URL(built.url, window.location.origin).toString();\n      suiteState.set(tc.id, { status: \"running\", latency: 0 });\n      setRowUI(tc.id, {\n        status: \"running\",\n        badgeText: \"测试中\",\n        summary: \"正在请求…\",\n        latencyText: \"…\",\n        reqText: `${method} ${fullUrl}`,\n        respText: \"请求中…\",\n      });\n\n      const t0 = performance.now();\n      try {\n        const res = await fetch(built.url, {\n          method,\n          headers: getAuthHeaders(built.headers || {}),\n          body: built.body,\n          signal: abortSignal,\n        });\n        const elapsed = Math.round(performance.now() - t0);\n\n        if (tc.isBinaryImage) {\n          const ct = res.headers.get(\"content-type\") || \"\";\n          if (ct.startsWith(\"image/\")) {\n            const blob = await res.blob();\n            const checkRes = tc.checkBinary(blob, res);\n            const blobUrl = URL.createObjectURL(blob);\n            suiteState.set(tc.id, { status: checkRes.ok ? \"pass\" : \"fail\", latency: elapsed });\n            setRowUI(tc.id, {\n              status: checkRes.ok ? \"pass\" : \"fail\",\n              badgeText: checkRes.ok ? `通过 ${res.status}` : `失败 ${res.status}`,\n              summary: checkRes.summary,\n              latencyText: `${elapsed} ms`,\n              reqText: `${method} ${fullUrl}`,\n              respText: `HTTP ${res.status} ${res.statusText}\\nContent-Type: ${ct}\\nSize: ${blob.size} bytes`,\n              imageBlobUrl: blobUrl,\n            });\n            updateSuiteSummary();\n            return;\n          }\n        }\n\n        const rawText = await res.text();\n        let parsed = null;\n        let prettyText = rawText;\n        try {\n          parsed = JSON.parse(rawText);\n          prettyText = JSON.stringify(parsed, null, 2);\n          if (prettyText.length > 18000) {\n            prettyText = prettyText.slice(0, 18000) + \"\\n\\n... (响应过长，已截断显示前 18000 字符)\";\n          }\n        } catch {\n          // non-JSON text\n        }\n\n        let ok = res.ok;\n        let summary = `HTTP ${res.status}`;\n        if (parsed && tc.check) {\n          const r = tc.check(parsed, res);\n          ok = res.ok && r.ok;\n          summary = r.ok\n            ? r.summary\n            : (parsed.code !== 0 && parsed.message ? parsed.message : (r.summary || parsed.message || `HTTP ${res.status}`));\n        } else if (!res.ok) {\n          summary = parsed?.message || `HTTP ${res.status} ${res.statusText}`;\n        }\n\n        suiteState.set(tc.id, { status: ok ? \"pass\" : \"fail\", latency: elapsed });\n        setRowUI(tc.id, {\n          status: ok ? \"pass\" : \"fail\",\n          badgeText: ok ? `通过 ${res.status}` : `失败 ${res.status}`,\n          summary,\n          latencyText: `${elapsed} ms`,\n          reqText: `${method} ${fullUrl}`,\n          respText: prettyText,\n        });\n      } catch (err) {\n        const elapsed = Math.round(performance.now() - t0);\n        const aborted = err?.name === \"AbortError\";\n        suiteState.set(tc.id, { status: aborted ? \"skip\" : \"fail\", latency: elapsed });\n        setRowUI(tc.id, {\n          status: aborted ? \"skip\" : \"fail\",\n          badgeText: aborted ? \"已中止\" : \"异常\",\n          summary: aborted ? \"用户中止测试\" : String(err?.message || err),\n          latencyText: `${elapsed} ms`,\n          reqText: `${method} ${fullUrl}`,\n          respText: String(err?.stack || err),\n        });\n      }\n      updateSuiteSummary();\n    }\n\n    let runAllAbort = null;\n    document.getElementById(\"btnRunAll\").addEventListener(\"click\", async () => {\n      const btnRun = document.getElementById(\"btnRunAll\");\n      const btnStop = document.getElementById(\"btnStopAll\");\n      btnRun.disabled = true;\n      btnStop.disabled = false;\n      runAllAbort = new AbortController();\n\n      // Reset dynamic context\n      suiteCtx.bookId = \"\";\n      suiteCtx.itemIds = [];\n      suiteCtx.toneId = \"\";\n      suiteCtx.coverUrl = \"\";\n      suiteCtx.cssMap = \"\";\n\n      for (const tc of SUITE_CASES) {\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\n        setRowUI(tc.id, { status: \"idle\", badgeText: \"排队中\", summary: \"等待执行…\", latencyText: \"-\" });\n      }\n      updateSuiteSummary(\"巡检进行中…\", 0);\n\n      const tStart = performance.now();\n      for (const tc of SUITE_CASES) {\n        if (runAllAbort.signal.aborted) break;\n        await runSingleSuiteCase(tc, runAllAbort.signal);\n      }\n      const totalMs = Math.round(performance.now() - tStart);\n      updateSuiteSummary(runAllAbort.signal.aborted ? \"已手动停止\" : \"全部检测完成\", totalMs);\n      btnRun.disabled = false;\n      btnStop.disabled = true;\n      showToast(`全接口检测结束，总耗时 ${totalMs} ms`);\n    });\n\n    document.getElementById(\"btnStopAll\").addEventListener(\"click\", () => {\n      if (runAllAbort) runAllAbort.abort();\n    });\n    document.getElementById(\"btnExpandAll\").addEventListener(\"click\", () => {\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.add(\"open\"));\n    });\n    document.getElementById(\"btnCollapseAll\").addEventListener(\"click\", () => {\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.remove(\"open\"));\n    });\n\n    // -------------------- Tab 2: Single Endpoint Debugger --------------------\n    const SINGLE_ENDPOINTS = [\n      { id: \"deviceInfo\", method: \"GET\", path: \"/api/device/info\", desc: \"设备指纹\", params: [{ name: \"init\", label: \"若未初始化则注册 (0/1)\", value: \"1\" }] },\n      { id: \"deviceRefresh\", method: \"POST\", path: \"/api/device/refresh\", desc: \"重置设备\", params: [] },\n      { id: \"health\", method: \"GET\", path: \"/api/health\", desc: \"健康检查\", params: [] },\n      { id: \"search\", method: \"GET\", path: \"/api/search\", desc: \"关键词搜索\", params: [\n        { name: \"query\", label: \"关键词 (query)\", value: \"十日终焉\" },\n        { name: \"passback\", label: \"分页游标 (passback)\", value: \"0\" },\n        { name: \"tab_type\", label: \"频道 (1书/2听/3漫/5短剧/8圈)\", value: \"1\" },\n        { name: \"raw\", label: \"原始响应 (0/1)\", value: \"0\" },\n      ]},\n      { id: \"landing\", method: \"GET\", path: \"/api/search/landing\", desc: \"热搜推荐\", params: [] },\n      { id: \"bookInfo\", method: \"GET\", path: \"/api/book/info\", desc: \"书籍详情\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n        { name: \"with_catalog\", label: \"附带目录 (0/1)\", value: \"0\" },\n      ]},\n      { id: \"catalog\", method: \"GET\", path: \"/api/book/catalog\", desc: \"书籍目录\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n      ]},\n      { id: \"content\", method: \"GET\", path: \"/api/chapter/content\", desc: \"单章正文\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"both\" },\n      ]},\n      { id: \"batch\", method: \"GET\", path: \"/api/chapter/batch\", desc: \"批量正文\", params: [\n        { name: \"item_ids\", label: \"章节 ID 列表 (逗号分隔, <=30)\", value: \"\" },\n        { name: \"book_id\", label: \"书籍 ID\", value: \"7143038691944959011\" },\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"text\" },\n      ]},\n      { id: \"chapterInfo\", method: \"GET\", path: \"/api/chapter/info\", desc: \"章节信息\", params: [\n        { name: \"item_ids\", label: \"章节 ID (逗号分隔, <=100)\", value: \"\" },\n      ]},\n      { id: \"tones\", method: \"GET\", path: \"/api/audio/tones\", desc: \"听书音色\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n      ]},\n      { id: \"playinfo\", method: \"GET\", path: \"/api/audio/playinfo\", desc: \"听书地址\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"tone_id\", label: \"音色 ID (tone_id)\", value: \"1\" },\n      ]},\n      { id: \"timepoint\", method: \"GET\", path: \"/api/audio/timepoint\", desc: \"听书时间点\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"tone_id\", label: \"音色 ID (tone_id)\", value: \"1\" },\n      ]},\n      { id: \"comicImg\", method: \"GET\", path: \"/api/comic/image\", desc: \"漫画图代理\", params: [\n        { name: \"url\", label: \"官方图片 URL\", value: \"\" },\n        { name: \"key\", label: \"AES-GCM 十六进制密钥 (可选)\", value: \"\" },\n      ]},\n      { id: \"font\", method: \"GET\", path: \"/api/font/decrypt\", desc: \"字体解密\", params: [\n        { name: \"text\", label: \"密文 (text)\", value: \"\\ue3e8\\ue3e9\\ue3ea\" },\n        { name: \"font_id\", label: \"码表 ID\", value: \"DNMrHsV173Pd4pgy\" },\n      ]},\n      { id: \"css\", method: \"GET\", path: \"/api/book/css\", desc: \"书籍样式表\", params: [\n        { name: \"uri\", label: \"CSS 路径 (uri)\", value: \"\" },\n        { name: \"css_map\", label: \"或 css_map JSON\", value: \"\" },\n        { name: \"scope\", label: \"作用域选择器 (可选)\", value: \"#reader\" },\n      ]},\n    ];\n\n    let activeSingle = SINGLE_ENDPOINTS[0];\n    const singleListEl = document.getElementById(\"singleEpList\");\n    const singleParamsEl = document.getElementById(\"singleParams\");\n\n    function buildSingleUrl() {\n      const u = new URL(activeSingle.path, window.location.origin);\n      if (activeSingle.method === \"GET\") {\n        singleParamsEl.querySelectorAll(\"input\").forEach((inp) => {\n          const val = inp.value.trim();\n          if (val !== \"\") u.searchParams.set(inp.dataset.name, val);\n        });\n      }\n      return u.toString();\n    }\n\n    function selectSingle(ep) {\n      activeSingle = ep;\n      document.getElementById(\"singleTitle\").textContent = `${ep.desc} (${ep.method} ${ep.path})`;\n      singleListEl.querySelectorAll(\".ep-item\").forEach((b) => b.classList.toggle(\"active\", b.dataset.id === ep.id));\n      singleParamsEl.innerHTML = \"\";\n      if (!ep.params.length) {\n        singleParamsEl.innerHTML = '<div class=\"sub\">该接口无需查询参数</div>';\n      } else {\n        for (const p of ep.params) {\n          const wrap = document.createElement(\"div\");\n          const defaultVal =\n            p.value ||\n            (p.name === \"item_id\" && suiteCtx.itemIds[0]) ||\n            (p.name === \"item_ids\" && suiteCtx.itemIds.slice(0, 2).join(\",\")) ||\n            (p.name === \"tone_id\" && suiteCtx.toneId) ||\n            (p.name === \"url\" && suiteCtx.coverUrl) ||\n            \"\";\n          wrap.innerHTML = `<label>${escapeHtml(p.label)}</label><input data-name=\"${escapeHtml(p.name)}\" value=\"${escapeHtml(defaultVal)}\" />`;\n          wrap.querySelector(\"input\").addEventListener(\"input\", () => {\n            document.getElementById(\"singlePreviewUrl\").textContent = `${activeSingle.method} ${buildSingleUrl()}`;\n          });\n          singleParamsEl.appendChild(wrap);\n        }\n      }\n      document.getElementById(\"singlePreviewUrl\").textContent = `${ep.method} ${buildSingleUrl()}`;\n    }\n\n    for (const ep of SINGLE_ENDPOINTS) {\n      const btn = document.createElement(\"button\");\n      btn.type = \"button\";\n      btn.className = \"ep-item\";\n      btn.dataset.id = ep.id;\n      btn.innerHTML = `<span class=\"method-tag ${ep.method === \"POST\" ? \"post\" : \"\"}\">${ep.method}</span><span>${escapeHtml(ep.path)}</span><span class=\"desc\">${escapeHtml(ep.desc)}</span>`;\n      btn.addEventListener(\"click\", () => selectSingle(ep));\n      singleListEl.appendChild(btn);\n    }\n\n    document.getElementById(\"btnSendSingle\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      btn.disabled = true;\n      const statusEl = document.getElementById(\"singleStatus\");\n      const latencyEl = document.getElementById(\"singleLatency\");\n      const outEl = document.getElementById(\"singleOutput\");\n      const imgWrap = document.getElementById(\"singleImageWrap\");\n      imgWrap.innerHTML = \"\";\n      statusEl.textContent = \"请求中…\";\n      latencyEl.textContent = \"\";\n      const t0 = performance.now();\n      try {\n        const res = await fetch(buildSingleUrl(), {\n          method: activeSingle.method,\n          headers: getAuthHeaders(),\n        });\n        const elapsed = Math.round(performance.now() - t0);\n        latencyEl.textContent = `${elapsed} ms`;\n        statusEl.textContent = `HTTP ${res.status} ${res.statusText}`;\n        statusEl.style.color = res.ok ? \"#4ade80\" : \"#f87171\";\n\n        const ct = res.headers.get(\"content-type\") || \"\";\n        if (ct.startsWith(\"image/\")) {\n          const blob = await res.blob();\n          const img = document.createElement(\"img\");\n          img.src = URL.createObjectURL(blob);\n          img.className = \"img-preview\";\n          imgWrap.appendChild(img);\n          outEl.textContent = `Content-Type: ${ct}\\nSize: ${blob.size} bytes`;\n        } else {\n          const txt = await res.text();\n          if (ct.includes(\"application/json\")) {\n            const parsed = JSON.parse(txt);\n            outEl.textContent = JSON.stringify(parsed, null, 2);\n            if ((activeSingle.path === \"/api/device/info\" || activeSingle.path === \"/api/device/refresh\") && parsed?.code === 0) {\n              renderDeviceStatus(parsed.data);\n            }\n          } else {\n            outEl.textContent = txt;\n          }\n        }\n      } catch (err) {\n        statusEl.textContent = \"请求异常\";\n        statusEl.style.color = \"#f87171\";\n        outEl.textContent = String(err);\n      } finally {\n        btn.disabled = false;\n      }\n    });\n\n    // -------------------- Bootstrap --------------------\n    renderSuiteSkeleton();\n    selectSingle(SINGLE_ENDPOINTS[0]);\n    loadDeviceInfo(false);\n  </script>\n</body>\n</html>\n";

// ==================== src/crypto.js ====================
// Web-API-only cryptographic primitives ported from 番茄小说助手.js
// Compatible with EdgeOne Edge Functions, EdgeOne Pages Functions, and Node 20+.
const SHARED_KEY = new Uint8Array([
  172, 37, 198, 125, 221, 143, 56, 193,
  179, 122, 35, 72, 130, 142, 34, 46,
]).buffer;

const HEX_LOW = "0123456789abcdef";

function getCrypto() {
  const c = globalThis.crypto;
  if (!c?.subtle) {
    throw new Error("Web Crypto API (crypto.subtle) is not available in this runtime");
  }
  return c;
}
function getSubtle() {
  return getCrypto().subtle;
}
function concatArrayBuffers(...buffers) {
  const totalLength = buffers.reduce((sum, buf) => sum + buf.byteLength, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const buf of buffers) {
    result.set(new Uint8Array(buf), offset);
    offset += buf.byteLength;
  }
  return result.buffer;
}
function b64decode(b64) {
  const binaryString = atob(b64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}
function b64encode(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const chunkSize = 32768;
  const chunks = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    chunks.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
  }
  return btoa(chunks.join(""));
}
function unhex(hexStr) {
  if (typeof hexStr !== "string" || hexStr.length % 2 !== 0) {
    throw new Error("Invalid hex string");
  }
  const bytes = new Uint8Array(hexStr.length / 2);
  for (let i = 0; i < hexStr.length; i += 2) {
    const byte = parseInt(hexStr.slice(i, i + 2), 16);
    if (Number.isNaN(byte)) {
      throw new Error("Invalid hex string");
    }
    bytes[i / 2] = byte;
  }
  return bytes.buffer;
}
function hex(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}
function reverseHex(value) {
  const be = BigInt(value).toString(16).padStart(32, "0");
  let result = "";
  for (let i = be.length; i > 0; i -= 2) {
    result += be.slice(i - 2, i);
  }
  return result;
}
function pkcs7Pad(data, blockSize = 16) {
  const padLength = blockSize - (data.length % blockSize);
  const padded = new Uint8Array(data.length + padLength);
  padded.set(data);
  padded.fill(padLength, data.length);
  return padded;
}
function randomBytes(length) {
  return getCrypto().getRandomValues(new Uint8Array(length));
}
function randomInt(max) {
  return getCrypto().getRandomValues(new Uint32Array(1))[0] % max;
}
function randomItem(list) {
  return list[randomInt(list.length)];
}
function randomHex(length) {
  if (length <= 0) return "";
  const bytes = randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    result += HEX_LOW[bytes[i] % 16];
  }
  return result;
}
function randomString(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(bytes[i] % chars.length);
  }
  return result;
}
function uuid() {
  const c = getCrypto();
  if (typeof c.randomUUID === "function") {
    return c.randomUUID();
  }
  const b = randomBytes(16);
  b[6] = (b[6] & 15) | 64;
  b[8] = (b[8] & 63) | 128;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

function toBytes(input) {
  if (typeof input === "string") {
    return new TextEncoder().encode(input);
  }
  if (input instanceof Uint8Array) {
    return new Uint8Array(input);
  }
  return new Uint8Array(input);
}

// ----------------------------- MD5 -----------------------------

function rotateLeft32(value, shiftBits) {
  return (value << shiftBits) | (value >>> (32 - shiftBits));
}

function addUnsigned(left, right) {
  return (left + right) >>> 0;
}

function md5F(x, y, z) {
  return (x & y) | (~x & z);
}
function md5G(x, y, z) {
  return (x & z) | (y & ~z);
}
function md5H(x, y, z) {
  return x ^ y ^ z;
}
function md5I(x, y, z) {
  return y ^ (x | ~z);
}
function md5FF(a, b, c, d, x, s, ac) {
  return addUnsigned(rotateLeft32(addUnsigned(a, addUnsigned(addUnsigned(md5F(b, c, d), x), ac)), s), b);
}
function md5GG(a, b, c, d, x, s, ac) {
  return addUnsigned(rotateLeft32(addUnsigned(a, addUnsigned(addUnsigned(md5G(b, c, d), x), ac)), s), b);
}
function md5HH(a, b, c, d, x, s, ac) {
  return addUnsigned(rotateLeft32(addUnsigned(a, addUnsigned(addUnsigned(md5H(b, c, d), x), ac)), s), b);
}
function md5II(a, b, c, d, x, s, ac) {
  return addUnsigned(rotateLeft32(addUnsigned(a, addUnsigned(addUnsigned(md5I(b, c, d), x), ac)), s), b);
}

function convertToWordArray(bytes) {
  const wordCount = Math.ceil((bytes.length + 9) / 64) * 16;
  const words = new Array(wordCount).fill(0);
  for (let byteIndex = 0; byteIndex < bytes.length; byteIndex++) {
    const wordIndex = Math.floor(byteIndex / 4);
    const bytePosition = (byteIndex % 4) * 8;
    words[wordIndex] = words[wordIndex] | (bytes[byteIndex] << bytePosition);
  }
  const paddingWordIndex = Math.floor(bytes.length / 4);
  const paddingBytePosition = (bytes.length % 4) * 8;
  words[paddingWordIndex] = words[paddingWordIndex] | (128 << paddingBytePosition);
  words[wordCount - 2] = bytes.length << 3;
  words[wordCount - 1] = bytes.length >>> 29;
  return words;
}

function wordToHex(value) {
  let out = "";
  for (let byteIndex = 0; byteIndex < 4; byteIndex++) {
    const byte = (value >>> (byteIndex * 8)) & 255;
    out += byte.toString(16).padStart(2, "0");
  }
  return out;
}
function md5(input) {
  const bytes = toBytes(input);
  const words = convertToWordArray(bytes);
  let a = 1732584193;
  let b = 4023233417;
  let c = 2562383102;
  let d = 271733878;

  for (let k = 0; k < words.length; k += 16) {
    const aa = a;
    const bb = b;
    const cc = c;
    const dd = d;

    a = md5FF(a, b, c, d, words[k], 7, 3614090360);
    d = md5FF(d, a, b, c, words[k + 1], 12, 3905402710);
    c = md5FF(c, d, a, b, words[k + 2], 17, 606105819);
    b = md5FF(b, c, d, a, words[k + 3], 22, 3250441966);
    a = md5FF(a, b, c, d, words[k + 4], 7, 4118548399);
    d = md5FF(d, a, b, c, words[k + 5], 12, 1200080426);
    c = md5FF(c, d, a, b, words[k + 6], 17, 2821735955);
    b = md5FF(b, c, d, a, words[k + 7], 22, 4249261313);
    a = md5FF(a, b, c, d, words[k + 8], 7, 1770035416);
    d = md5FF(d, a, b, c, words[k + 9], 12, 2336552879);
    c = md5FF(c, d, a, b, words[k + 10], 17, 4294925233);
    b = md5FF(b, c, d, a, words[k + 11], 22, 2304563134);
    a = md5FF(a, b, c, d, words[k + 12], 7, 1804603682);
    d = md5FF(d, a, b, c, words[k + 13], 12, 4254626195);
    c = md5FF(c, d, a, b, words[k + 14], 17, 2792965006);
    b = md5FF(b, c, d, a, words[k + 15], 22, 1236535329);

    a = md5GG(a, b, c, d, words[k + 1], 5, 4129170786);
    d = md5GG(d, a, b, c, words[k + 6], 9, 3225465664);
    c = md5GG(c, d, a, b, words[k + 11], 14, 643717713);
    b = md5GG(b, c, d, a, words[k], 20, 3921069994);
    a = md5GG(a, b, c, d, words[k + 5], 5, 3593408605);
    d = md5GG(d, a, b, c, words[k + 10], 9, 38016083);
    c = md5GG(c, d, a, b, words[k + 15], 14, 3634488961);
    b = md5GG(b, c, d, a, words[k + 4], 20, 3889429448);
    a = md5GG(a, b, c, d, words[k + 9], 5, 568446438);
    d = md5GG(d, a, b, c, words[k + 14], 9, 3275163606);
    c = md5GG(c, d, a, b, words[k + 3], 14, 4107603335);
    b = md5GG(b, c, d, a, words[k + 8], 20, 1163531501);
    a = md5GG(a, b, c, d, words[k + 13], 5, 2850285829);
    d = md5GG(d, a, b, c, words[k + 2], 9, 4243563512);
    c = md5GG(c, d, a, b, words[k + 7], 14, 1735328473);
    b = md5GG(b, c, d, a, words[k + 12], 20, 2368359562);

    a = md5HH(a, b, c, d, words[k + 5], 4, 4294588738);
    d = md5HH(d, a, b, c, words[k + 8], 11, 2272392833);
    c = md5HH(c, d, a, b, words[k + 11], 16, 1839030562);
    b = md5HH(b, c, d, a, words[k + 14], 23, 4259657740);
    a = md5HH(a, b, c, d, words[k + 1], 4, 2763975236);
    d = md5HH(d, a, b, c, words[k + 4], 11, 1272893353);
    c = md5HH(c, d, a, b, words[k + 7], 16, 4139469664);
    b = md5HH(b, c, d, a, words[k + 10], 23, 3200236656);
    a = md5HH(a, b, c, d, words[k + 13], 4, 681279174);
    d = md5HH(d, a, b, c, words[k], 11, 3936430074);
    c = md5HH(c, d, a, b, words[k + 3], 16, 3572445317);
    b = md5HH(b, c, d, a, words[k + 6], 23, 76029189);
    a = md5HH(a, b, c, d, words[k + 9], 4, 3654602809);
    d = md5HH(d, a, b, c, words[k + 12], 11, 3873151461);
    c = md5HH(c, d, a, b, words[k + 15], 16, 530742520);
    b = md5HH(b, c, d, a, words[k + 2], 23, 3299628645);

    a = md5II(a, b, c, d, words[k], 6, 4096336452);
    d = md5II(d, a, b, c, words[k + 7], 10, 1126891415);
    c = md5II(c, d, a, b, words[k + 14], 15, 2878612391);
    b = md5II(b, c, d, a, words[k + 5], 21, 4237533241);
    a = md5II(a, b, c, d, words[k + 12], 6, 1700485571);
    d = md5II(d, a, b, c, words[k + 3], 10, 2399980690);
    c = md5II(c, d, a, b, words[k + 10], 15, 4293915773);
    b = md5II(b, c, d, a, words[k + 1], 21, 2240044497);
    a = md5II(a, b, c, d, words[k + 8], 6, 1873313359);
    d = md5II(d, a, b, c, words[k + 15], 10, 4264355552);
    c = md5II(c, d, a, b, words[k + 6], 15, 2734768916);
    b = md5II(b, c, d, a, words[k + 13], 21, 1309151649);
    a = md5II(a, b, c, d, words[k + 4], 6, 4149444226);
    d = md5II(d, a, b, c, words[k + 11], 10, 3174756917);
    c = md5II(c, d, a, b, words[k + 2], 15, 718787259);
    b = md5II(b, c, d, a, words[k + 9], 21, 3951481745);

    a = addUnsigned(a, aa);
    b = addUnsigned(b, bb);
    c = addUnsigned(c, cc);
    d = addUnsigned(d, dd);
  }

  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
}

// ----------------------------- SM3 -----------------------------

function rotl(value, shift) {
  const normalizedShift = shift & 31;
  return (value << normalizedShift) | (value >>> (32 - normalizedShift));
}

function p0(value) {
  return value ^ rotl(value, 9) ^ rotl(value, 17);
}

function p1(value) {
  return value ^ rotl(value, 15) ^ rotl(value, 23);
}
function sm3(input) {
  const bytes = toBytes(input);
  const inputLength = bytes.length;
  const paddedLength = Math.ceil((inputLength + 9) / 64) * 64;
  const message = new Uint8Array(paddedLength);
  message.set(bytes);
  message[inputLength] = 128;

  const bitLength = BigInt(inputLength) * 8n;
  for (let i = 0; i < 8; i++) {
    message[paddedLength - 1 - i] = Number((bitLength >> BigInt(i * 8)) & 0xffn);
  }

  const dataView = new DataView(message.buffer);
  const state = new Uint32Array([
    1937774191, 1226093241, 388252375, 3666478592,
    2842636476, 372324522, 3817729613, 2969243214,
  ]);
  const words = new Uint32Array(68);
  const expandedWords = new Uint32Array(64);

  for (let block = 0; block < message.length / 64; block++) {
    const start = block * 64;
    for (let i = 0; i < 16; i++) {
      words[i] = dataView.getUint32(start + i * 4, false);
    }
    for (let i = 16; i < 68; i++) {
      words[i] = p1(words[i - 16] ^ words[i - 9] ^ rotl(words[i - 3], 15)) ^ rotl(words[i - 13], 7) ^ words[i - 6];
    }
    for (let i = 0; i < 64; i++) {
      expandedWords[i] = words[i] ^ words[i + 4];
    }

    let [a, b, c, d, e, f, g, h] = state;
    for (let i = 0; i < 64; i++) {
      const t = i <= 15 ? 2043430169 : 2055708042;
      const ss1 = rotl(rotl(a, 12) + e + rotl(t, i), 7);
      const ss2 = ss1 ^ rotl(a, 12);
      const tt1 = (i <= 15 ? a ^ b ^ c : (a & b) | (a & c) | (b & c)) + d + ss2 + expandedWords[i];
      const tt2 = (i <= 15 ? e ^ f ^ g : (e & f) | (~e & g)) + h + ss1 + words[i];
      d = c;
      c = rotl(b, 9);
      b = a;
      a = tt1;
      h = g;
      g = rotl(f, 19);
      f = e;
      e = p0(tt2);
    }

    state[0] ^= a;
    state[1] ^= b;
    state[2] ^= c;
    state[3] ^= d;
    state[4] ^= e;
    state[5] ^= f;
    state[6] ^= g;
    state[7] ^= h;
  }

  const result = new Uint8Array(32);
  for (let i = 0; i < state.length; i++) {
    const word = state[i];
    result[i * 4] = word >>> 24;
    result[i * 4 + 1] = word >>> 16;
    result[i * 4 + 2] = word >>> 8;
    result[i * 4 + 3] = word;
  }
  return result;
}

// ----------------------------- Hash Helpers -----------------------------
const hash = {
  sha256: async (input) => hex(await getSubtle().digest("SHA-256", toBytes(input))),
  sha256bytes: async (input) => getSubtle().digest("SHA-256", toBytes(input)),
  sha512: async (input) => hex(await getSubtle().digest("SHA-512", toBytes(input))),
  sha512bytes: async (input) => getSubtle().digest("SHA-512", toBytes(input)),
  md5: async (input) => md5(input),
  md5bytes: async (input) => unhex(md5(input)),
  sm3: async (input) => hex(sm3(input)),
  sm3bytes: async (input) => sm3(input).buffer,
};

// ----------------------------- Pure-JS Gzip (RFC 1951 / 1952) -----------------------------
// Avoids `new ReadableStream({ start })` + `CompressionStream`/`DecompressionStream`,
// which throws `Param's Type Invalid` on Tencent Cloud EdgeOne V8 runtimes.

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const DEFLATE_LEN_BASE = [
  3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31,
  35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258,
];
const DEFLATE_LEN_EXTRA = [
  0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2,
  3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0,
];
const DEFLATE_DIST_BASE = [
  1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193,
  257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
];
const DEFLATE_DIST_EXTRA = [
  0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6,
  7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
];
const DEFLATE_CL_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

function buildHuffmanTree(lengths) {
  const counts = new Int32Array(16);
  let maxLen = 0;
  for (let i = 0; i < lengths.length; i++) {
    const l = lengths[i];
    if (l > 0) {
      counts[l]++;
      if (l > maxLen) maxLen = l;
    }
  }
  const offsets = new Int32Array(16);
  let total = 0;
  for (let l = 1; l <= 15; l++) {
    offsets[l] = total;
    total += counts[l];
  }
  const symbols = new Int32Array(total);
  for (let sym = 0; sym < lengths.length; sym++) {
    const l = lengths[sym];
    if (l > 0) {
      symbols[offsets[l]++] = sym;
    }
  }
  return { counts, symbols, maxLen };
}

const FIXED_LIT_TREE = (() => {
  const lens = new Uint8Array(288);
  for (let i = 0; i <= 143; i++) lens[i] = 8;
  for (let i = 144; i <= 255; i++) lens[i] = 9;
  for (let i = 256; i <= 279; i++) lens[i] = 7;
  for (let i = 280; i <= 287; i++) lens[i] = 8;
  return buildHuffmanTree(lens);
})();

const FIXED_DIST_TREE = (() => {
  const lens = new Uint8Array(32);
  lens.fill(5);
  return buildHuffmanTree(lens);
})();

function inflateRaw(input, startPos) {
  let pos = startPos;
  let bitBuf = 0;
  let bitLen = 0;

  function readBits(n) {
    while (bitLen < n) {
      if (pos >= input.length) {
        throw new Error("Unexpected end of deflate stream");
      }
      bitBuf |= input[pos++] << bitLen;
      bitLen += 8;
    }
    const val = bitBuf & ((1 << n) - 1);
    bitBuf >>>= n;
    bitLen -= n;
    return val;
  }

  function decodeSymbol(tree) {
    let code = 0;
    let first = 0;
    let index = 0;
    for (let len = 1; len <= tree.maxLen; len++) {
      code |= readBits(1);
      const count = tree.counts[len];
      if (code - count < first) {
        return tree.symbols[index + (code - first)];
      }
      index += count;
      first = (first + count) << 1;
      code <<= 1;
    }
    throw new Error("Invalid Huffman code in deflate stream");
  }

  let out = new Uint8Array(Math.max(input.length * 3, 4096));
  let outPos = 0;

  function ensureCap(extra) {
    const needed = outPos + extra;
    if (needed <= out.length) return;
    let nextLen = out.length * 2;
    while (nextLen < needed) nextLen *= 2;
    const grown = new Uint8Array(nextLen);
    grown.set(out.subarray(0, outPos));
    out = grown;
  }

  let bfinal = 0;
  while (!bfinal) {
    bfinal = readBits(1);
    const btype = readBits(2);

    if (btype === 0) {
      // Stored (uncompressed) block
      bitBuf = 0;
      bitLen = 0;
      if (pos + 4 > input.length) {
        throw new Error("Truncated stored deflate block");
      }
      const len = input[pos] | (input[pos + 1] << 8);
      const nlen = input[pos + 2] | (input[pos + 3] << 8);
      pos += 4;
      if ((len ^ 0xffff) !== nlen) {
        throw new Error("Corrupted stored deflate block length");
      }
      if (pos + len > input.length) {
        throw new Error("Truncated stored deflate block payload");
      }
      ensureCap(len);
      out.set(input.subarray(pos, pos + len), outPos);
      pos += len;
      outPos += len;
      continue;
    }

    let litTree;
    let distTree;
    if (btype === 1) {
      litTree = FIXED_LIT_TREE;
      distTree = FIXED_DIST_TREE;
    } else if (btype === 2) {
      const hlit = readBits(5) + 257;
      const hdist = readBits(5) + 1;
      const hclen = readBits(4) + 4;
      const clLens = new Uint8Array(19);
      for (let i = 0; i < hclen; i++) {
        clLens[DEFLATE_CL_ORDER[i]] = readBits(3);
      }
      const clTree = buildHuffmanTree(clLens);
      const totalCodes = hlit + hdist;
      const allLens = new Uint8Array(totalCodes);
      let idx = 0;
      while (idx < totalCodes) {
        const sym = decodeSymbol(clTree);
        if (sym < 16) {
          allLens[idx++] = sym;
        } else if (sym === 16) {
          if (idx === 0) throw new Error("Invalid repeat code in deflate header");
          const rep = readBits(2) + 3;
          const prev = allLens[idx - 1];
          for (let r = 0; r < rep && idx < totalCodes; r++) allLens[idx++] = prev;
        } else if (sym === 17) {
          const rep = readBits(3) + 3;
          idx += rep;
        } else if (sym === 18) {
          const rep = readBits(7) + 11;
          idx += rep;
        } else {
          throw new Error("Invalid code length symbol");
        }
      }
      litTree = buildHuffmanTree(allLens.subarray(0, hlit));
      distTree = buildHuffmanTree(allLens.subarray(hlit, totalCodes));
    } else {
      throw new Error(`Invalid deflate block type: ${btype}`);
    }

    for (;;) {
      const sym = decodeSymbol(litTree);
      if (sym < 256) {
        ensureCap(1);
        out[outPos++] = sym;
      } else if (sym === 256) {
        break;
      } else {
        const lenIdx = sym - 257;
        if (lenIdx < 0 || lenIdx >= DEFLATE_LEN_BASE.length) {
          throw new Error(`Invalid deflate length symbol: ${sym}`);
        }
        const length = DEFLATE_LEN_BASE[lenIdx] + (DEFLATE_LEN_EXTRA[lenIdx] ? readBits(DEFLATE_LEN_EXTRA[lenIdx]) : 0);
        const distSym = decodeSymbol(distTree);
        if (distSym < 0 || distSym >= DEFLATE_DIST_BASE.length) {
          throw new Error(`Invalid deflate distance symbol: ${distSym}`);
        }
        const dist = DEFLATE_DIST_BASE[distSym] + (DEFLATE_DIST_EXTRA[distSym] ? readBits(DEFLATE_DIST_EXTRA[distSym]) : 0);
        if (dist > outPos) {
          throw new Error("Deflate distance out of range");
        }
        ensureCap(length);
        for (let k = 0; k < length; k++) {
          out[outPos] = out[outPos - dist];
          outPos++;
        }
      }
    }
  }

  return out.subarray(0, outPos);
}
async function gzip(data) {
  const bytes = toBytes(data);
  const blockCount = Math.max(1, Math.ceil(bytes.length / 65535));
  const out = new Uint8Array(10 + bytes.length + blockCount * 5 + 8);

  // RFC 1952 Gzip header
  out[0] = 0x1f;
  out[1] = 0x8b;
  out[2] = 0x08;
  out[3] = 0x00;
  out[9] = 0xff;

  let outPos = 10;
  let inPos = 0;
  for (let b = 0; b < blockCount; b++) {
    const len = Math.min(65535, bytes.length - inPos);
    const isFinal = b === blockCount - 1 ? 1 : 0;
    const nlen = (~len) & 0xffff;
    out[outPos++] = isFinal;
    out[outPos++] = len & 0xff;
    out[outPos++] = (len >>> 8) & 0xff;
    out[outPos++] = nlen & 0xff;
    out[outPos++] = (nlen >>> 8) & 0xff;
    if (len > 0) {
      out.set(bytes.subarray(inPos, inPos + len), outPos);
      outPos += len;
      inPos += len;
    }
  }

  const checksum = crc32(bytes);
  const isize = bytes.length >>> 0;
  out[outPos++] = checksum & 0xff;
  out[outPos++] = (checksum >>> 8) & 0xff;
  out[outPos++] = (checksum >>> 16) & 0xff;
  out[outPos++] = (checksum >>> 24) & 0xff;
  out[outPos++] = isize & 0xff;
  out[outPos++] = (isize >>> 8) & 0xff;
  out[outPos++] = (isize >>> 16) & 0xff;
  out[outPos++] = (isize >>> 24) & 0xff;

  return out.buffer;
}
async function gunzip(data) {
  const bytes = toBytes(data);
  if (bytes.length < 18 || bytes[0] !== 0x1f || bytes[1] !== 0x8b || bytes[2] !== 0x08) {
    throw new Error("Invalid gzip header");
  }
  const flg = bytes[3];
  let pos = 10;
  if (flg & 0x04) {
    const xlen = bytes[pos] | (bytes[pos + 1] << 8);
    pos += 2 + xlen;
  }
  if (flg & 0x08) {
    while (pos < bytes.length && bytes[pos++] !== 0) {
      // skip FNAME
    }
  }
  if (flg & 0x10) {
    while (pos < bytes.length && bytes[pos++] !== 0) {
      // skip FCOMMENT
    }
  }
  if (flg & 0x02) {
    pos += 2; // skip FHCRC
  }
  const inflated = inflateRaw(bytes, pos);
  return inflated.slice().buffer;
}

// ----------------------------- Device Register Encryption -----------------------------

const FIXED_STRING = b64decode(
  "TdTC5rgxYgkOUrPHpnM7pByyRiuCmrWKGWs521cXdST0m69/COjWjSanLjfBqVovHwWlGJKu8pSXMrYqOKrdWA=="
);
async function encryptDeviceRegister(data) {
  const subtle = getSubtle();
  const rnd = randomBytes(32);
  const hashValue = await hash.sha512bytes(
    concatArrayBuffers(await hash.sha512bytes(rnd), FIXED_STRING)
  );
  const hashBytes = new Uint8Array(hashValue);
  const k = hashBytes.slice(0, 16);
  const iv = hashBytes.slice(16, 32);
  const compressedData = await gzip(data);
  const hashedData = new Uint8Array(
    concatArrayBuffers(
      await hash.sha512bytes(compressedData),
      compressedData
    )
  );
  const key = await subtle.importKey("raw", k, { name: "AES-CBC", length: 128 }, false, ["encrypt"]);
  const encryptedData = await subtle.encrypt({ name: "AES-CBC", iv }, key, hashedData);
  return concatArrayBuffers(
    new Uint8Array([116, 99, 5, 16, 0, 0]).buffer,
    rnd.buffer,
    encryptedData
  );
}

// ----------------------------- Chapter & Key Crypto -----------------------------
async function decryptChapter(encrypted, rawData, keyBuffer) {
  if (!encrypted) {
    throw new Error("Invalid encrypted chapter");
  }
  if (!keyBuffer) {
    throw new Error("Missing decrypt key");
  }
  const buf = new Uint8Array(b64decode(encrypted));
  const iv = buf.slice(0, 16);
  const data = buf.slice(16);
  const keyBytes = keyBuffer instanceof Uint8Array ? keyBuffer : new Uint8Array(keyBuffer);
  const subtle = getSubtle();
  const cryptoKey = await subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, ["decrypt"]);
  let decrypted = await subtle.decrypt({ name: "AES-CBC", iv }, cryptoKey, data);
  if (rawData && rawData.compress_status === 1) {
    decrypted = await gunzip(decrypted);
  }
  const plain = new TextDecoder().decode(new Uint8Array(decrypted));
  if (plain.trim().startsWith("<")) {
    return plain;
  }
  try {
    return JSON.parse(plain);
  } catch {
    return plain;
  }
}
async function decryptComicImage(imageBuffer, hexKey) {
  const subtle = getSubtle();
  const cryptoKey = await subtle.importKey("raw", new Uint8Array(unhex(hexKey)), { name: "AES-GCM" }, false, ["decrypt"]);
  const bytes = imageBuffer instanceof Uint8Array ? imageBuffer : new Uint8Array(imageBuffer);
  const iv = bytes.slice(0, 12);
  const data = bytes.slice(12);
  return subtle.decrypt({ name: "AES-GCM", iv }, cryptoKey, data);
}
function sniffImageMime(buffer) {
  const b = new Uint8Array(buffer);
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b.length >= 6 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return "image/gif";
  return "image/jpeg";
}

// ----------------------------- Audiobook Spade Decryption -----------------------------

function decodeBase36(c) {
  if (c >= 48 && c <= 57) return c - 48;
  if (c >= 97 && c <= 122) return c - 97 + 10;
  return 255;
}

function bitCount(n) {
  n = n - ((n >> 1) & 1431655765);
  n = (n & 858993459) + ((n >> 2) & 858993459);
  return (((n + (n >> 4)) & 252645135) * 16843009) >> 24;
}

function decryptSpadeInner(spadeKey) {
  const result = new Uint8Array(spadeKey);
  const buff = new Uint8Array(2 + spadeKey.length);
  buff.set([250, 85], 0);
  buff.set(spadeKey, 2);
  for (let i = 0; i < result.length; i++) {
    let v = (spadeKey[i] ^ buff[i]) - bitCount(i) - 21;
    while (v < 0) {
      v += 255;
    }
    result[i] = v;
  }
  return result;
}
function decryptSpade(spadeKeyBytes) {
  const spadeKeyLen = spadeKeyBytes.length;
  if (spadeKeyLen < 3) return "";
  const paddingLen = (spadeKeyBytes[0] ^ spadeKeyBytes[1] ^ spadeKeyBytes[2]) - 48;
  if (spadeKeyLen < paddingLen + 2) return "";
  const innerInput = spadeKeyBytes.slice(1, spadeKeyLen - paddingLen);
  const tmpBuff = decryptSpadeInner(innerInput);
  if (tmpBuff.length === 0) return "";
  const skipBytes = decodeBase36(tmpBuff[0]);
  const decodedMessageLen = spadeKeyLen - paddingLen - 2;
  const endIndex = 1 + decodedMessageLen - skipBytes;
  if (endIndex > tmpBuff.length) return "";
  const finalBytes = tmpBuff.slice(1, endIndex);
  return new TextDecoder("utf-8").decode(finalBytes);
}
function decryptSpadeA(spadeAStr) {
  if (!spadeAStr) return "";
  try {
    const bytes = new Uint8Array(b64decode(spadeAStr));
    return decryptSpade(bytes);
  } catch {
    return "";
  }
}

// ==================== src/sign.js ====================
// Request signing (x-argus, x-ladon, x-khronos, x-ss-req-ticket, X-SS-STUB)
// Ported from 番茄小说助手.js using pure Web Crypto & BigInt.

const WIRE_VARINT = 0;
const WIRE_BYTES = 2;
const WIRE_FIXED32 = 5;

class ProtobufWriter {
  constructor() {
    this.buf = [];
  }
  writeVarint(value) {
    let v = value >>> 0;
    while (v >= 128) {
      this.buf.push((v & 127) | 128);
      v >>>= 7;
    }
    this.buf.push(v & 127);
    return this;
  }
  writeKey(fieldNumber, wireType) {
    return this.writeVarint((fieldNumber << 3) | wireType);
  }
  varint(fieldNumber, value) {
    return this.writeKey(fieldNumber, WIRE_VARINT).writeVarint(value);
  }
  fixed32(fieldNumber, value) {
    this.writeKey(fieldNumber, WIRE_FIXED32);
    const v = value >>> 0;
    this.buf.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255);
    return this;
  }
  bytes(fieldNumber, data) {
    this.writeKey(fieldNumber, WIRE_BYTES).writeVarint(data.length);
    for (let i = 0; i < data.length; i++) {
      this.buf.push(data[i] & 255);
    }
    return this;
  }
  string(fieldNumber, value) {
    return this.bytes(fieldNumber, new TextEncoder().encode(value));
  }
  message(fieldNumber, build) {
    const sub = new ProtobufWriter();
    build(sub);
    return this.bytes(fieldNumber, sub.toBytes());
  }
  toBytes() {
    return Uint8Array.from(this.buf);
  }
}

// ----------------------------- Simon (for x-argus) -----------------------------

const SIMON_ROUNDS = 72;
const MASK64 = 0xffffffffffffffffn;
const Z4 = 0x3dc94c3a046d678bn;

function getBit(value, position) {
  return (value >> BigInt(position)) & 1n;
}

function rotateLeft64(v, n) {
  return ((v << n) | (v >> (64n - n))) & MASK64;
}

function rotateRight64(v, n) {
  return ((v << (64n - n)) | (v >> n)) & MASK64;
}

function simonKeyExpansion(key) {
  const k = [key[0] & MASK64, key[1] & MASK64, key[2] & MASK64, key[3] & MASK64];
  for (let i = 4; i < SIMON_ROUNDS; i++) {
    let tmp = rotateRight64(k[i - 1], 3n);
    tmp ^= k[i - 3];
    tmp ^= rotateRight64(tmp, 1n);
    k.push((~k[i - 4] ^ tmp ^ getBit(Z4, (i - 4) % 62) ^ 3n) & MASK64);
  }
  return k;
}

function simonEncrypt(plaintext, key) {
  const k = simonKeyExpansion(key);
  let x = plaintext[0] & MASK64;
  let y = plaintext[1] & MASK64;
  for (let i = 0; i < SIMON_ROUNDS; i++) {
    const tmp = y;
    const f = rotateLeft64(y, 1n) & rotateLeft64(y, 8n);
    y = (x ^ f ^ rotateLeft64(y, 2n) ^ k[i]) & MASK64;
    x = tmp;
  }
  return [x, y];
}

const LOW_RAND = new Uint8Array([242, 129]);
const HIGH_RAND = new Uint8Array([97, 111]);
const XOR_PREFIX = new Uint8Array([242, 247, 252, 255, 242, 247, 252, 255]);

function sm3Prefix6(data) {
  return sm3(data).slice(0, 6);
}

function decodeStub(xssStub) {
  const bytes = new Uint8Array(16);
  if (xssStub.length >= 32) {
    for (let i = 0; i < 16; i++) {
      bytes[i] = parseInt(xssStub.slice(i * 2, i * 2 + 2), 16) & 255;
    }
  }
  return bytes;
}

function buildArgusProtobuf(query, xssStub, timestamp, config) {
  const params = new URLSearchParams(query);
  const deviceId = params.get("device_id") ?? "";
  const versionName = params.get("version_name") ?? "";
  const bodyHash = sm3Prefix6(xssStub === "" ? new Uint8Array(16) : decodeStub(xssStub));
  const queryHash = sm3Prefix6(query === "" ? new Uint8Array(16) : new TextEncoder().encode(query));
  const rand = globalThis.crypto.getRandomValues(new Uint32Array(1))[0] % 2147483647;

  return new ProtobufWriter()
    .varint(1, 538970409 * 2)
    .varint(2, 2)
    .varint(3, rand)
    .string(4, config.aid)
    .string(5, deviceId)
    .string(6, config.licenseId)
    .string(7, versionName)
    .string(8, config.sdkVersion)
    .varint(9, config.sdkVersionInt)
    .bytes(10, new Uint8Array(8))
    .varint(11, 0)
    .varint(12, timestamp * 2)
    .bytes(13, bodyHash)
    .bytes(14, queryHash)
    .message(15, (sub) => {
      sub.varint(1, 1).varint(2, 1).varint(3, 1).varint(7, 3348294860);
    })
    .string(16, "")
    .string(20, "none")
    .varint(21, config.callType)
    .message(23, (sub) => {
      sub.string(1, "NX551J").varint(2, 8196).varint(4, 2162219008);
    })
    .varint(25, 2)
    .toBytes();
}
async function getArgus(query, xssStub, timestamp, config = defaultSignConfig) {
  const { signKey } = config;
  if (signKey.length !== 32) {
    throw new Error(`Sign key must be 32 bytes, got ${signKey.length}`);
  }
  const protobuf = pkcs7Pad(buildArgusProtobuf(query, xssStub, timestamp, config), 16);
  const sm3Input = new Uint8Array(signKey.length * 2 + LOW_RAND.length + HIGH_RAND.length);
  sm3Input.set(signKey, 0);
  sm3Input.set(LOW_RAND, signKey.length);
  sm3Input.set(HIGH_RAND, signKey.length + LOW_RAND.length);
  sm3Input.set(signKey, signKey.length + LOW_RAND.length + HIGH_RAND.length);

  const sm3Output = sm3(sm3Input);
  const keyView = new DataView(sm3Output.buffer, sm3Output.byteOffset, sm3Output.byteLength);
  const simonKey = [
    keyView.getBigUint64(0, true),
    keyView.getBigUint64(8, true),
    keyView.getBigUint64(16, true),
    keyView.getBigUint64(24, true),
  ];

  const encrypted = new Uint8Array(protobuf.length);
  const pbView = new DataView(protobuf.buffer, protobuf.byteOffset, protobuf.byteLength);
  const encView = new DataView(encrypted.buffer);
  for (let offset = 0; offset < protobuf.length; offset += 16) {
    const [low, high] = simonEncrypt(
      [pbView.getBigUint64(offset, true), pbView.getBigUint64(offset + 8, true)],
      simonKey
    );
    encView.setBigUint64(offset, low, true);
    encView.setBigUint64(offset + 8, high, true);
  }

  const data = new Uint8Array(XOR_PREFIX.length + encrypted.length);
  data.set(XOR_PREFIX);
  data.set(encrypted, XOR_PREFIX.length);
  for (let i = XOR_PREFIX.length; i < data.length; i++) {
    data[i] ^= data[i % 8];
  }
  data.reverse();

  const header = new Uint8Array([166, 110, 173, 159, 119, 1, 208, 12, 24]);
  const plaintext = new Uint8Array(header.length + data.length + HIGH_RAND.length);
  plaintext.set(header);
  plaintext.set(data, header.length);
  plaintext.set(HIGH_RAND, header.length + data.length);

  const subtle = getSubtle();
  const aesKey = await subtle.importKey(
    "raw",
    await hash.md5bytes(signKey.slice(0, 16)),
    { name: "AES-CBC" },
    false,
    ["encrypt"]
  );
  const iv = await hash.md5bytes(signKey.slice(16));
  const ciphertext = new Uint8Array(
    await subtle.encrypt({ name: "AES-CBC", iv }, aesKey, plaintext)
  );

  const result = new Uint8Array(LOW_RAND.length + ciphertext.length);
  result.set(LOW_RAND);
  result.set(ciphertext, LOW_RAND.length);
  return b64encode(result.buffer);
}

// ----------------------------- Speck (for x-ladon) -----------------------------

const SPECK_ROUNDS = 34;
const WORD_SIZE = 64n;
const ALPHA = 8n;
const BETA = 3n;

function readUint64LE(view, offset) {
  return view.getBigUint64(offset, true);
}

function speckKeySchedule(key) {
  const view = new DataView(key.buffer, key.byteOffset, key.byteLength);
  const ks = [readUint64LE(view, 0) & MASK64];
  const numWords = (key.length * 8) / Number(WORD_SIZE);
  const ls = [];
  for (let i = 1; i < numWords; i++) {
    ls.push(readUint64LE(view, i * 8) & MASK64);
  }
  for (let x = 0; x < SPECK_ROUNDS - 1; x++) {
    const rsX = ((ls[x] << (WORD_SIZE - ALPHA)) + (ls[x] >> ALPHA)) & MASK64;
    const addSxy = (rsX + ks[x]) & MASK64;
    const newX = BigInt(x) ^ addSxy;
    const lsY = ((ks[x] >> (WORD_SIZE - BETA)) + (ks[x] << BETA)) & MASK64;
    ls.push(newX);
    ks.push(newX ^ lsY);
  }
  return ks;
}

function speckEncryptBlock(ks, block, out, outOffset) {
  const view = new DataView(block.buffer, block.byteOffset, block.byteLength);
  let y = readUint64LE(view, 0);
  let x = readUint64LE(view, 8);
  for (const k of ks) {
    const rsX = ((x << (WORD_SIZE - ALPHA)) + (x >> ALPHA)) & MASK64;
    const addSxy = (rsX + y) & MASK64;
    x = k ^ addSxy;
    const lsY = ((y >> (WORD_SIZE - BETA)) + (y << BETA)) & MASK64;
    y = x ^ lsY;
  }
  const outView = new DataView(out.buffer, out.byteOffset, out.byteLength);
  outView.setBigUint64(outOffset, y & MASK64, true);
  outView.setBigUint64(outOffset + 8, x & MASK64, true);
}

function speckEncrypt(key, plaintext) {
  if (key.length !== 32) {
    throw new Error(`Speck key must be 32 bytes, got ${key.length}`);
  }
  const padded = pkcs7Pad(plaintext, 16);
  const ks = speckKeySchedule(key);
  const out = new Uint8Array(padded.length);
  for (let i = 0; i < padded.length; i += 16) {
    speckEncryptBlock(ks, padded.subarray(i, i + 16), out, i);
  }
  return out;
}

async function generateLadonKey(rndBytes, aid) {
  const aidBytes = new TextEncoder().encode(aid);
  const input = new Uint8Array(rndBytes.length + aidBytes.length);
  input.set(rndBytes);
  input.set(aidBytes, rndBytes.length);
  const hexStr = await hash.md5(input);
  return new TextEncoder().encode(hexStr);
}
async function getLadon(timestamp, config = defaultSignConfig) {
  const rnd = randomBytes(4);
  const plaintext = new TextEncoder().encode(`${timestamp}-${config.licenseId}-${config.aid}`);
  const key = await generateLadonKey(rnd, config.aid);
  const encrypted = speckEncrypt(key, plaintext);
  const result = new Uint8Array(rnd.length + encrypted.length);
  result.set(rnd);
  result.set(encrypted, rnd.length);
  return b64encode(result.buffer);
}
const defaultSignConfig = {
  signKey: new Uint8Array(
    unhex("ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c")
  ),
  aid: "1967",
  licenseId: "1611921764",
  sdkVersion: "v04.04.05-ov-android",
  sdkVersionInt: 134744640,
  callType: 738,
};
async function generateHeaders(
  rawQuery,
  xssStub = "",
  timestamp = Math.floor(Date.now() / 1000),
  config = defaultSignConfig
) {
  const [argus, ladon] = await Promise.all([
    getArgus(rawQuery, xssStub, timestamp, config),
    getLadon(timestamp, config),
  ]);
  return {
    "x-argus": argus,
    "x-ladon": ladon,
    "x-khronos": String(timestamp),
  };
}
async function signRequest(url, body, config = defaultSignConfig) {
  const rawQuery = new URL(url).search.replace(/^\?/, "");
  const hasBody = typeof body === "string" ? body.length > 0 : (body?.byteLength ?? 0) > 0;
  const xssStub = hasBody ? await hash.md5(body) : "";
  const now = Date.now();
  const headers = await generateHeaders(rawQuery, xssStub, Math.floor(now / 1000), config);
  headers["x-ss-req-ticket"] = String(now);
  if (hasBody) {
    headers["X-SS-STUB"] = xssStub;
  }
  return headers;
}

// ==================== src/font.js ====================
// Fanqie Web custom font obfuscation decoder ported from 番茄小说助手.js

const CODE_START = 58344;
const CODE_END = 58715;
const NO_GLYPH = "?";

const FONT_MAPPINGS = {
  DNMrHsV173Pd4pgy: [
    "D在主特家军然表场4要只v和?6别还g现儿岁??此象月3出战工相",
    "o男直失世F都平文什VO将真T那当?会立些u是十张学气大爱两命全",
    "后东性通被1它乐接而感车山公了常以何可话先pi叫轻M士w着变尔快",
    "l个说少色里安花远7难师放t报认面道S?克地度I好机U民写把万同",
    "水新没书电吃像斯5为y白几日教看但第加候作上拉住有法r事应位利你",
    "声身国问马女他Y比父xAHNsX边美对所金活回意到z从j知又内因",
    "点Q三定8Rb正或夫向德听更?得告并本q过记L让打f人就者去原满",
    "体做经K走如孩cG给使物?最笑部?员等受k行一条果动光门头见往自",
    "解成处天能于名其发总母的死手入路进心来h时力多开已许d至由很界n",
    "小与Z想代么分生口再妈望次西风种带J?实情才这?E我神格长觉间年",
    "眼无不亲关结0友信下却重己老2音字m呢明之前高PB目太e9起稜她",
    "也W用方子英每理便四数期中C外样a海们任",
  ],
  fKts9tCXDjS49UhH: [
    "体y十现快使话却月物水的放知爱方?表风理O老也p常克平几最主她s",
    "将法情o光a我呢J员太每望受教w利军已U人如变得要少斯门电m男没",
    "AK国时中走么何口小向问轻Td神下间车fG度D又大面远就写j给通",
    "起实E?它去S到道数吃们加P是无把事西多界?发新外活解孩只作前Y",
    "尔经?u心告父等Q民全这9果安?i母8r说任先和地C张战场g像c",
    "q你使?样总目x性处音头?应乐关能花I当名手4重字声力友然生代内",
    "里本回真入师象?0点R亲V种动英命ZhX做特边高有B为期自年马认",
    "出接至H正方感所明者棱F住学还分意更其n但比觉以由死家让失士L2",
    "I金叫身报听W再原山海白很见5直位第工个开岁好用都于可同3次四?",
    "日信与女笑满并部什不从或机此?了记三e些bN夫会才几眼两美被一公",
    "来立z长对己看k许因相色后往打结格过世气7子条在书之定v拉成进带",
    "着东上想天他妈1文而路那别德6Mt行候难",
  ],
  _search: [
    "?s?作口在他能并B士4U克才正们字声高全尔活者动其主报多望放h",
    "w次年?中3特于十入要男同G面分方K什再教本己结1等世N?说gu",
    "期Z外美M行给9文将两许张友0英应向像此白安少何打气常定间花见孩",
    "它直风数使道第水已女山解dP的通关性叫几L妈问回神来S?四里前国",
    "些OvIA心平自无车光代是好却c得种就意先立z子过Yj表?么所接",
    "了名金受J满眼没部那m每车度可R斯经现门明V如走命y6E战很上f",
    "月西7长夫想话变海机x到W一成生信笑但父开内东马日小而后带以三几",
    "为认X死员目位之学远入音呢我q乐象重对个被别F也书棱D写还因家发",
    "时i或住德当oI比觉然吃去公a老亲情体太b方C电理?失力更拉物着",
    "原她工实色感记看出相路大你候2和?与p样新只便最不进Tr做格母总",
    "爱身师轻知往加从?天eH?听场由快边让把任8条头事至起点真手这难",
    "都界用法n处下文Q告地5kt岁有会果利民",
  ],
};

const flatCache = new Map();

function tableOf(fontId) {
  if (flatCache.has(fontId)) return flatCache.get(fontId);
  const rows = FONT_MAPPINGS[fontId];
  if (!rows) return null;
  const flat = [...rows.join("")];
  const expected = CODE_END - CODE_START + 1;
  if (flat.length !== expected) {
    flatCache.set(fontId, []);
    return [];
  }
  flatCache.set(fontId, flat);
  return flat;
}
function listSupportedFonts() {
  return Object.keys(FONT_MAPPINGS);
}
function decryptFontText(text, fontId = "DNMrHsV173Pd4pgy") {
  if (typeof text !== "string" || !text) return "";
  const table = tableOf(fontId);
  if (!table || table.length === 0) return text;

  let result = "";
  let changed = false;
  for (const char of text) {
    const codePoint = char.codePointAt(0);
    if (typeof codePoint !== "number" || codePoint < CODE_START || codePoint > CODE_END) {
      result += char;
      continue;
    }
    const mapped = table[codePoint - CODE_START];
    if (mapped && mapped !== NO_GLYPH) {
      result += mapped;
      changed = true;
    } else {
      result += char;
    }
  }
  return changed ? result : text;
}

// ==================== src/text.js ====================
// Text formatting, HTML-to-plaintext extraction, CSS scoping, and metadata helpers.
// Zero external dependencies (replaces moment.js & DOMParser for Edge runtime).

const FEEDBACK_HINT = /，如有任何疑问，请通过[“"]?我的-意见反馈[”"]?告知我们/;
function formatDateTime(epochMs) {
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
function mappingCreationStatus(status) {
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
function parseJsonField(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw !== "string") return raw ?? fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed == null ? fallback : parsed;
  } catch {
    return fallback;
  }
}
function hdCover(url) {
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
function extractBookMeta(raw) {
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
function decodeHtmlEntities(str) {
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
function htmlToPlainText(html, title = "") {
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
function scopeCss(css, scope) {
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
function parseCssMap(cssMap) {
  if (!cssMap) return {};
  if (typeof cssMap === "object") return cssMap;
  try {
    const parsed = JSON.parse(cssMap);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

// ==================== src/device.js ====================
// Device registration, VIP privilege activation, decrypt key management,
// and EdgeOne KV + in-memory isolate caching.
const READING_BASE = "https://reading.snssdk.com";
const APP_BASE_URL = "https://reading.snssdk.com/reading";
const WEB_BASE_URL = "https://fanqienovel.com/reading";
const REGISTER_URL = "https://i.snssdk.com/service/2/device_register/?tt_data=a";
const APP_USER_AGENT = "com.dragon.read";
const DEFAULT_DEVICE = {
  install_id: "2187355326270644",
  device_id: "2187355326004404",
  device_type: "P30",
  device_brand: "realme",
};

const ANDROID_VERSIONS = [
  { version: "9", api: 29 },
  { version: "10", api: 30 },
  { version: "11", api: 31 },
  { version: "12", api: 32 },
  { version: "13", api: 33 },
  { version: "14", api: 34 },
];

const DEVICE_MODELS = [
  "RMX1931", "MI8", "Honor10", "P30", "V1921A", "Redmi Note 7",
  "Redmi K20 Pro", "MI 9", "Mi 10 Pro", "SM-G9750", "Pixel 6",
  "HD1910", "M2011K2C", "LIO-AN00", "VOG-TL00", "PCLM10",
  "GM1900", "Pixel 7 Pro", "Pixel 6a", "SM-N9760", "POCO F1",
];

const DEVICE_BRANDS = [
  "realme", "Xiaomi", "Huawei", "OPPO", "vivo", "samsung",
  "OnePlus", "google", "Redmi", "HONOR", "motorola", "POCO",
];

const DEVICE_VALUE = {
  aid: "1967",
  appName: "novelapp",
  channel: "0",
  platform: "android",
  osVersion: "0",
  versionCode: {
    str: "6.3.9.32",
    val: "63932",
  },
};

const KV_DEVICE_KEY = "fq:device:v1";
const KV_KEYINFO_KEY = "fq:keyinfo:v1";
function getEnvVar(env, key) {
  if (env && typeof env[key] === "string" && env[key].trim()) {
    return env[key].trim();
  }
  if (typeof globalThis[key] === "string" && globalThis[key].trim()) {
    return globalThis[key].trim();
  }
  const procEnv = globalThis.process?.env;
  if (procEnv && typeof procEnv[key] === "string" && procEnv[key].trim()) {
    return procEnv[key].trim();
  }
  return "";
}
function resolveKV(env) {
  const candidate = env?.FQ_KV || globalThis.FQ_KV || null;
  if (candidate && typeof candidate.get === "function" && typeof candidate.put === "function") {
    return candidate;
  }
  return null;
}

function ipv6UniqueLocal() {
  const hexChars = "0123456789abcdef";
  const x = randomInt(1 << 8);
  let result = `fd${hexChars[x >> 4]}${hexChars[x & 15]}`;
  for (let i = 0; i < 7; i++) {
    const v = randomInt(1 << 16);
    result +=
      ":" +
      hexChars[(v >> 12) & 15] +
      hexChars[(v >> 8) & 15] +
      hexChars[(v >> 4) & 15] +
      hexChars[v & 15];
  }
  return result;
}

function generateDeviceRegisterBody() {
  const osInfo = randomItem(ANDROID_VERSIONS);
  const deviceBrand = randomItem(DEVICE_BRANDS);
  const genTime = Date.now();
  const romVersion =
    "coloros__" +
    randomHex(4).toUpperCase() +
    "." +
    String(randomInt(1e6)).padStart(6, "0") +
    "." +
    String(randomInt(1e8)).padStart(8, "0") +
    " release-keys";

  return {
    magic_tag: "ss_app_log",
    header: {
      display_name: "番茄免费小说",
      aid: 1967,
      channel: "43536163a",
      package: "com.dragon.read",
      sdk_version: "3.7.0-rc.25-fanqie-xiaoshuo",
      sdk_target_version: 29,
      git_hash: "711d1a7",
      density_dpi: 240,
      display_density: "hdpi",
      resolution: "720x1280",
      language: "zh",
      timezone: 8,
      access: "wifi",
      not_request_sender: 0,
      carrier: "CHINA MOBILE",
      mcc_mnc: "46000",
      region: "CN",
      tz_name: "Asia/Shanghai",
      tz_offset: 28800,
      sim_region: "cn",
      sim_serial_number: [],
      oaid_may_support: false,
      device_platform: "android",
      custom: { host_bit: 32, dragon_device_type: 0 },
      pre_installed_channel: "",
      is_system_app: 0,
      sdk_flavor: "china",
      guest_mode: 0,
      os: "Android",
      os_version: osInfo.version,
      os_api: osInfo.api,
      device_model: randomItem(DEVICE_MODELS),
      device_brand: deviceBrand,
      device_manufacturer: deviceBrand,
      cpu_abi: "arm64-v8a",
      release_build: randomHex(7),
      cdid: uuid(),
      sig_hash: "a4a27c2633195374c15651ffc3c4a497",
      openudid: randomHex(20),
      clientudid: uuid(),
      req_id: uuid(),
      rom: randomHex(14).toUpperCase(),
      rom_version: romVersion,
      apk_first_install_time: genTime - randomInt(365) * 864e5,
      ipv6_list: [
        { type: "client_anpi", value: "::1" },
        { type: "client_anpi", value: ipv6UniqueLocal() },
        { type: "client_anpi", value: ipv6UniqueLocal() },
      ],
    },
    _gen_time: genTime,
  };
}

function buildProvisionQuery(device, versionCode, extra = {}) {
  return new URLSearchParams({
    device_id: device.device_id,
    iid: device.install_id,
    device_type: device.device_type || "P30",
    aid: DEVICE_VALUE.aid,
    app_name: DEVICE_VALUE.appName,
    channel: DEVICE_VALUE.channel,
    device_platform: DEVICE_VALUE.platform,
    os_version: DEVICE_VALUE.osVersion,
    version_code: versionCode,
    ...extra,
  });
}
function buildAppQuery(device, extra = {}) {
  return new URLSearchParams({
    iid: device.install_id,
    device_id: device.device_id,
    ac: "wifi",
    channel: "43536163a",
    aid: "1967",
    app_name: "novelapp",
    version_code: "70132",
    version_name: "7.0.1.32",
    device_platform: "android",
    os: "android",
    ssmix: "a",
    os_version: "10",
    device_type: device.device_type || "P30",
    device_brand: device.device_brand || "realme",
    update_version_code: "70132",
    manifest_version_code: "70132",
    pv_player: "70132",
    ...extra,
  });
}

async function encryptKeyinfoBody(device) {
  const iv = new TextEncoder().encode(randomString(16));
  const data = new Uint8Array(unhex(reverseHex(device.device_id))).slice(0, 8);
  const subtle = getSubtle();
  const k = await subtle.importKey("raw", SHARED_KEY, { name: "AES-CBC" }, false, ["encrypt"]);
  const encrypted = await subtle.encrypt({ name: "AES-CBC", iv }, k, data);
  const final = new Uint8Array(iv.length + encrypted.byteLength);
  final.set(iv, 0);
  final.set(new Uint8Array(encrypted), iv.length);
  return JSON.stringify({ content: b64encode(final.buffer) });
}

async function decryptKeyinfoResponse(encryptedB64) {
  const buf = b64decode(encryptedB64);
  const iv = buf.slice(0, 16);
  const data = buf.slice(16);
  const subtle = getSubtle();
  const k = await subtle.importKey("raw", SHARED_KEY, { name: "AES-CBC" }, false, ["decrypt"]);
  return subtle.decrypt({ name: "AES-CBC", iv }, k, data);
}
class DeviceManager {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis)) {
    this.env = env;
    this.fetch = fetchImpl;
    this.currentDevice = null;
    this.keyInfo = null; // { key: ArrayBuffer, keyver: number }
    this.vipExpireTime = "";
    this.unverified = false;
    this._ensureInflight = null;
    this._replaceInflight = null;
    this._refreshKeyInflight = null;
  }

  updateEnv(env = {}) {
    this.env = env;
  }

  getKV() {
    return resolveKV(this.env);
  }

  async kvReadJson(key) {
    const kv = this.getKV();
    if (!kv) return null;
    try {
      const val = await kv.get(key);
      if (!val) return null;
      return typeof val === "string" ? JSON.parse(val) : val;
    } catch {
      return null;
    }
  }

  async kvWriteJson(key, value) {
    const kv = this.getKV();
    if (!kv) return;
    try {
      await kv.put(key, JSON.stringify(value));
    } catch {
      // Ignore KV write failures in degraded mode
    }
  }

  async kvDelete(key) {
    const kv = this.getKV();
    if (!kv || typeof kv.delete !== "function") return;
    try {
      await kv.delete(key);
    } catch {
      // Ignore KV delete failures
    }
  }

  getManualDevice() {
    const device_id = getEnvVar(this.env, "FQ_DEVICE_ID");
    const install_id = getEnvVar(this.env, "FQ_INSTALL_ID");
    if (!device_id || !install_id) return null;
    return {
      device_id,
      install_id,
      device_type: getEnvVar(this.env, "FQ_DEVICE_TYPE") || "P30",
      device_brand: getEnvVar(this.env, "FQ_DEVICE_BRAND") || "realme",
      manual: true,
    };
  }

  markHealthy() {
    this.unverified = false;
  }

  getStatus({ includeDetails = false } = {}) {
    const dev = this.currentDevice;
    const maskId = (id) => (id ? `${String(id).slice(0, 4)}****${String(id).slice(-4)}` : null);
    const base = {
      initialized: Boolean(dev),
      source: dev?.manual ? "env" : dev?.fallback ? "default_fallback" : dev ? "auto_registered" : "none",
      device_id_masked: maskId(dev?.device_id),
      install_id_masked: maskId(dev?.install_id),
      device_type: dev?.device_type || null,
      device_brand: dev?.device_brand || null,
      has_key: Boolean(this.keyInfo?.key),
      keyver: this.keyInfo?.keyver ?? null,
      vip_expire_time: this.vipExpireTime || null,
      registered_at: dev?.registered_at || null,
      kv_enabled: Boolean(this.getKV()),
      fingerprint: dev?.fingerprint || null,
    };
    if (includeDetails) {
      base.device_id = dev?.device_id || null;
      base.install_id = dev?.install_id || null;
    }
    return base;
  }

  async hydrateFromCache() {
    const manual = this.getManualDevice();
    if (manual) {
      if (!this.currentDevice || this.currentDevice.device_id !== manual.device_id) {
        this.currentDevice = manual;
      }
    } else if (!this.currentDevice) {
      const cached = await this.kvReadJson(KV_DEVICE_KEY);
      if (cached?.device_id && cached?.install_id) {
        this.currentDevice = {
          device_id: String(cached.device_id),
          install_id: String(cached.install_id),
          device_type: cached.device_type || "P30",
          device_brand: cached.device_brand || "realme",
          fingerprint: cached.fingerprint || null,
          registered_at: cached.registered_at || null,
        };
        this.vipExpireTime = cached.vip_expire_time || "";
      }
    }
    if (!this.keyInfo?.key) {
      const cachedKey = await this.kvReadJson(KV_KEYINFO_KEY);
      if (cachedKey?.key) {
        try {
          this.keyInfo = {
            key: b64decode(cachedKey.key),
            keyver: cachedKey.keyver,
          };
        } catch {
          // ignore invalid cached key
        }
      }
    }
  }

  async registerDevice() {
    const body = generateDeviceRegisterBody();
    const encrypted = await encryptDeviceRegister(new TextEncoder().encode(JSON.stringify(body)).buffer);
    const res = await this.fetch(REGISTER_URL, {
      method: "POST",
      headers: {
        "User-Agent": "okhttp/4.10.0",
        "Content-Type": "application/octet-stream; tt-data=a",
      },
      body: encrypted,
    });
    const text = await res.text();
    if (res.status !== 200) {
      throw new Error(`设备注册失败: HTTP ${res.status} ${res.statusText}`);
    }
    const json = JSON.parse(text);
    if (!json?.device_id || !json.device_id_str || !json.install_id_str) {
      throw new Error(`设备注册失败: device_id 无效, 响应=${text.slice(0, 200)}`);
    }
    return {
      device_id: json.device_id_str,
      install_id: json.install_id_str,
      device_type: body.header.device_model,
      device_brand: body.header.device_brand,
      registered_at: body._gen_time,
      fingerprint: {
        os: body.header.os,
        os_version: body.header.os_version,
        os_api: body.header.os_api,
        device_model: body.header.device_model,
        device_brand: body.header.device_brand,
        device_manufacturer: body.header.device_manufacturer,
        cpu_abi: body.header.cpu_abi,
        resolution: body.header.resolution,
        density_dpi: body.header.density_dpi,
        rom: body.header.rom,
        rom_version: body.header.rom_version,
        release_build: body.header.release_build,
        cdid: body.header.cdid,
        openudid: body.header.openudid,
        clientudid: body.header.clientudid,
        req_id: body.header.req_id,
        sig_hash: body.header.sig_hash,
        ipv6_list: body.header.ipv6_list.map((it) => it.value),
        apk_first_install_time: body.header.apk_first_install_time,
      },
    };
  }

  async activatePremium(device) {
    const url =
      `${READING_BASE}/reading/user/privilege/add/v?` +
      buildProvisionQuery(device, DEVICE_VALUE.versionCode.val, {
        manifest_version_code: DEVICE_VALUE.versionCode.val,
        update_version_code: DEVICE_VALUE.versionCode.val,
      }).toString();
    const body = `{"add_count_daily":0,"amount":2592000,"privilege_id":7210376203117531962,"from":8,"unique_key":"${Date.now()}"}`;
    try {
      const signed = await signRequest(url, body);
      const res = await this.fetch(url, {
        method: "POST",
        headers: {
          ...signed,
          "User-Agent": APP_USER_AGENT,
          "Content-Type": "application/json; charset=utf-8",
        },
        body,
      });
      const text = await res.text();
      if (!text) return "";
      const json = JSON.parse(text);
      if (json?.code !== 0) return "";
      return String(json?.data?.expire_time ?? "");
    } catch {
      return "";
    }
  }

  async registerKey(device) {
    const url =
      `${READING_BASE}/reading/crypt/registerkey?` +
      buildProvisionQuery(device, DEVICE_VALUE.versionCode.str).toString();
    const idBytes = new Uint8Array(16);
    let id = BigInt(device.device_id);
    for (let i = 15; i >= 0; i--) {
      idBytes[i] = Number(id & 0xffn);
      id >>= 8n;
    }
    idBytes.reverse();

    const subtle = getSubtle();
    const iv = randomBytes(16);
    const key = await subtle.importKey("raw", SHARED_KEY, { name: "AES-CBC" }, false, ["encrypt"]);
    const encrypted = new Uint8Array(await subtle.encrypt({ name: "AES-CBC", iv }, key, idBytes));
    const content = new Uint8Array(iv.length + encrypted.length);
    content.set(iv);
    content.set(encrypted, iv.length);

    const plainBody = JSON.stringify({ content: b64encode(content.buffer) });
    const gzipped = await gzip(plainBody);
    const signed = await signRequest(url, gzipped);

    const res = await this.fetch(url, {
      method: "POST",
      headers: {
        ...signed,
        "User-Agent": APP_USER_AGENT,
        "Content-Type": "application/json; charset=utf-8",
        "Content-Encoding": "gzip",
      },
      body: gzipped,
    });
    const text = await res.text();
    if (res.status !== 200) {
      throw new Error(`密钥注册失败: HTTP ${res.status} ${res.statusText}`);
    }
    const json = JSON.parse(text);
    const encryptedKey = json?.data?.key;
    if (!encryptedKey) {
      throw new Error(`密钥注册失败: 响应缺少 key, 响应=${text.slice(0, 200)}`);
    }
    const finalKey = await decryptKeyinfoResponse(encryptedKey);
    return { key: finalKey, keyver: json.data.keyver };
  }

  async provisionDevice() {
    const dev = await this.registerDevice();
    const vipExpireTime = await this.activatePremium(dev);
    const keyInfo = await this.registerKey(dev);

    this.currentDevice = dev;
    this.keyInfo = keyInfo;
    this.vipExpireTime = vipExpireTime;

    await Promise.all([
      this.kvWriteJson(KV_DEVICE_KEY, { ...dev, vip_expire_time: vipExpireTime }),
      this.kvWriteJson(KV_KEYINFO_KEY, { key: b64encode(keyInfo.key), keyver: keyInfo.keyver }),
    ]);
    return dev;
  }

  async ensureDevice() {
    const manual = this.getManualDevice();
    if (manual) {
      if (!this.currentDevice || this.currentDevice.device_id !== manual.device_id) {
        this.currentDevice = manual;
        this.keyInfo = null;
      }
      return this.currentDevice;
    }

    if (this.currentDevice) {
      return this.currentDevice;
    }

    if (this._ensureInflight) {
      return this._ensureInflight;
    }

    this._ensureInflight = (async () => {
      const cached = await this.kvReadJson(KV_DEVICE_KEY);
      if (cached?.device_id && cached?.install_id) {
        this.currentDevice = {
          device_id: String(cached.device_id),
          install_id: String(cached.install_id),
          device_type: cached.device_type || "P30",
          device_brand: cached.device_brand || "realme",
          fingerprint: cached.fingerprint || null,
          registered_at: cached.registered_at || null,
        };
        this.vipExpireTime = cached.vip_expire_time || "";
        return this.currentDevice;
      }

      try {
        return await this.provisionDevice();
      } catch {
        this.currentDevice = { ...DEFAULT_DEVICE, fallback: true };
        return this.currentDevice;
      }
    })().finally(() => {
      this._ensureInflight = null;
    });

    return this._ensureInflight;
  }

  async replaceDevice(force = false) {
    if (this._replaceInflight) return this._replaceInflight;

    this._replaceInflight = (async () => {
      if (!force && this.unverified) {
        return null;
      }
      if (!force && this.getManualDevice()) {
        return null;
      }
      this.unverified = !force;
      this.keyInfo = null;
      await this.kvDelete(KV_KEYINFO_KEY);
      try {
        return await this.provisionDevice();
      } catch (err) {
        if (force) throw err;
        return null;
      }
    })().finally(() => {
      this._replaceInflight = null;
    });

    return this._replaceInflight;
  }

  async refreshKey() {
    if (this._refreshKeyInflight) return this._refreshKeyInflight;

    this._refreshKeyInflight = (async () => {
      const device = await this.ensureDevice();
      const body = await encryptKeyinfoBody(device);
      const url = `${APP_BASE_URL}/crypt/registerkey?${buildAppQuery(device).toString()}`;
      const signed = await signRequest(url, body);
      const res = await this.fetch(url, {
        method: "POST",
        headers: {
          ...signed,
          "User-Agent": APP_USER_AGENT,
          "Content-Type": "application/json; charset=utf-8",
        },
        body,
      });
      const text = await res.text();
      if (!text) {
        throw new Error(`Failed to refresh key info: empty response (HTTP ${res.status})`);
      }
      const json = JSON.parse(text);
      const ek = json?.data?.key;
      if (!ek) {
        throw new Error(`Failed to get key info: ${text.slice(0, 200)}`);
      }
      const key = await decryptKeyinfoResponse(ek);
      const keyver = json.data.keyver;
      this.keyInfo = { key, keyver };
      await this.kvWriteJson(KV_KEYINFO_KEY, { key: b64encode(key), keyver });
      return this.keyInfo;
    })().finally(() => {
      this._refreshKeyInflight = null;
    });

    return this._refreshKeyInflight;
  }

  async ensureKeyinfo(expectedKeyVersion) {
    if (
      this.keyInfo?.key &&
      (expectedKeyVersion === undefined || Number(this.keyInfo.keyver) === Number(expectedKeyVersion))
    ) {
      return this.keyInfo;
    }

    const cached = await this.kvReadJson(KV_KEYINFO_KEY);
    if (cached?.key) {
      const cki = {
        key: b64decode(cached.key),
        keyver: cached.keyver,
      };
      if (expectedKeyVersion === undefined || Number(cki.keyver) === Number(expectedKeyVersion)) {
        this.keyInfo = cki;
        return this.keyInfo;
      }
    }

    return this.refreshKey();
  }
}
function getSharedDeviceManager(env = {}, fetchImpl) {
  if (!globalThis.__fqDeviceManager) {
    globalThis.__fqDeviceManager = new DeviceManager(env, fetchImpl);
  } else {
    globalThis.__fqDeviceManager.updateEnv(env);
    if (fetchImpl) globalThis.__fqDeviceManager.fetch = fetchImpl;
  }
  return globalThis.__fqDeviceManager;
}

// ==================== src/client.js ====================
// Fanqie Novel upstream API client ported from 番茄小说助手.js
// Runs purely on Web Fetch + Web Crypto APIs (EdgeOne compatible).




const BOOK_TAB_TYPE = 1;
const RESULT_SHOW_TYPE = 110;
const RENDERABLE_TABS = new Set([1, 2, 3, 5, 8]);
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
  };
  const results = cells.filter((c) => Number(c?.show_type) === RESULT_SHOW_TYPE);
  if (results.length) {
    results.forEach(take);
    return books;
  }
  cells.filter((c) => Array.isArray(c?.book_data) && c.book_data.length).forEach(take);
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
function isAllowedImageUrl(urlStr) {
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
class FanqieClient {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis), deviceManager) {
    this.env = env;
    this.fetch = fetchImpl;
    this.deviceManager = deviceManager || getSharedDeviceManager(env, fetchImpl);
  }

  async _appRequestOnce(path, query, extraHeaders = {}) {
    const device = await this.deviceManager.ensureDevice();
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

  async appGetJson(path, query = {}, extraHeaders = {}) {
    let res = await this._appRequestOnce(path, query, extraHeaders);
    if (!res.text) {
      const replaced = await this.deviceManager.replaceDevice(false);
      if (replaced) {
        res = await this._appRequestOnce(path, query, extraHeaders);
      }
    }
    if (!res.text) {
      throw new Error(`上游接口 ${path} 返回空响应 (HTTP ${res.status})`);
    }
    this.deviceManager.markHealthy();
    try {
      return JSON.parse(res.text);
    } catch {
      throw new Error(`上游接口 ${path} 返回非 JSON 内容 (HTTP ${res.status})`);
    }
  }

  async webGetJson(path, query = {}) {
    const device = await this.deviceManager.ensureDevice();
    const qs = buildAppQuery(device, query).toString();
    const webUrl = `${WEB_BASE_URL}${path}?${qs}`;
    const signed = await signRequest(webUrl);

    let res = await this.fetch(webUrl, {
      method: "GET",
      headers: {
        ...signed,
        "User-Agent": WEB_USER_AGENT,
        Referer: "https://fanqienovel.com/",
      },
    });
    let text = await res.text();

    // Fallback to reading.snssdk.com if fanqienovel.com fails or returns empty/non-JSON
    if (!res.ok || !text || !text.trim().startsWith("{")) {
      return this.appGetJson(path, query);
    }
    try {
      return JSON.parse(text);
    } catch {
      return this.appGetJson(path, query);
    }
  }

  // ----------------------------- Search -----------------------------

  async search({ query, passback = 0, selectedItems = [], tabType = BOOK_TAB_TYPE, raw = false }) {
    const selected =
      Number(tabType) === BOOK_TAB_TYPE
        ? (Array.isArray(selectedItems) ? selectedItems : String(selectedItems).split(","))
            .map((s) => s.trim())
            .filter(Boolean)
            .join(",")
        : "";
    const j = await this.webGetJson("/bookapi/search/tab/v", {
      query,
      passback: String(passback),
      selected_items: selected,
      tab_type: String(tabType),
    });
    if (raw) return j;
    if (j?.code !== undefined && j.code !== 0) {
      throw new Error(j.message || `搜索失败(code=${j.code})`);
    }
    const tabs = Array.isArray(j?.search_tabs) ? j.search_tabs : [];
    const current = tabs.find((t) => num(t?.tab_type) === Number(tabType)) || tabs[0];
    const cells = Array.isArray(current?.data) ? current.data : [];
    const books = collectBooks(cells);
    return {
      query,
      tab_type: Number(tabType),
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

  async getChapter(itemId, { format = "raw", origin = "" } = {}, _retry = 0) {
    if (_retry > 4) {
      throw new Error(`获取章节正文失败(重试超限): ${itemId}`);
    }
    const keyInfo = await this.deviceManager.ensureKeyinfo();
    const resJson = await this.appGetJson("/reader/full/v", {
      item_id: String(itemId),
      req_type: "1",
    });
    const data = resJson?.data;
    if (!data) {
      return this.getChapter(itemId, { format, origin }, _retry + 1);
    }

    if (
      data.content === "Invalid" ||
      (data.key_version !== undefined && Number(data.key_version) !== Number(keyInfo?.keyver))
    ) {
      if (data.content === "Invalid") {
        await this.deviceManager.refreshKey();
      } else {
        await this.deviceManager.ensureKeyinfo(parseInt(data.key_version, 10));
      }
      return this.getChapter(itemId, { format, origin }, _retry + 1);
    }

    const activeKey = this.deviceManager.keyInfo?.key;
    const decrypted = await decryptChapter(data.content, data, activeKey);
    return this._formatChapterResult(data, decrypted, format, origin);
  }

  async getChapters(itemIds, { bookId = "0", format = "raw", origin = "" } = {}, _retry = 0) {
    const ids = (Array.isArray(itemIds) ? itemIds : String(itemIds).split(","))
      .map((s) => s.trim())
      .filter(Boolean);
    if (ids.length === 0) return {};
    if (ids.length > 30) {
      throw new Error("单次批量请求最多支持 30 个 item_id");
    }

    const keyInfo = await this.deviceManager.ensureKeyinfo();
    const resJson = await this.appGetJson("/reader/batch_full/v", {
      item_ids: ids.join(","),
      book_id: String(bookId),
      novel_text_type: "1",
      req_type: "1",
    });

    const raw = resJson?.data;
    const entries =
      raw && typeof raw === "object"
        ? Array.isArray(raw)
          ? raw.map((it) => [String(it?.item_id ?? it?.novel_data?.item_id ?? ""), it])
          : Object.entries(raw)
        : [];

    if (entries.length === 0) {
      throw new Error(`批量获取章节失败: ${JSON.stringify(resJson).slice(0, 200)}`);
    }

    const localKeyver = Number(keyInfo?.keyver);
    const expired = entries.filter(([, item]) =>
      item?.code === 0 || item?.code === undefined
        ? item?.content === "Invalid" ||
          (item?.key_version !== undefined && Number(item.key_version) !== localKeyver)
        : false
    );

    if (expired.length > 0 && _retry < 2) {
      await this.deviceManager.refreshKey();
      await sleep(500);
      return this.getChapters(ids, { bookId, format, origin }, _retry + 1);
    }

    const activeKey = this.deviceManager.keyInfo?.key;
    const results = {};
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
      } catch (e) {
        results[id] = { ...item, item_id: id, error: String(e?.message || e) };
      }
    }
    return results;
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

  async getPlayInfo(itemIds, toneId) {
    const ids = (Array.isArray(itemIds) ? itemIds : String(itemIds).split(","))
      .map((s) => s.trim())
      .filter(Boolean)
      .join(",");
    const j = await this.appGetJson("/reader/audio/playinfo/", {
      item_ids: ids,
      tone_id: String(toneId),
    });
    const list = Array.isArray(j?.data) ? j.data : [];
    return list.map((item) => ({
      item_id: String(item.item_id ?? ""),
      vid: item.vid || "",
      urls: [item.main_url, item.backup_url].filter(Boolean),
      is_encrypt: Boolean(item.is_encrypt),
      key: item.is_encrypt ? decryptSpadeA(item.encryption_key) : "",
    }));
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

  // ----------------------------- Generic Signed Reading Proxy -----------------------------

  async proxyReadingGet(subPath, searchParams) {
    const cleanPath = subPath.startsWith("/") ? subPath : `/${subPath}`;
    if (cleanPath.includes("..") || cleanPath.includes("://")) {
      throw new Error("非法路径");
    }
    const query = {};
    for (const [k, v] of searchParams.entries()) {
      query[k] = v;
    }
    return this.appGetJson(cleanPath, query);
  }
}

// ==================== src/router.js ====================
// Unified Web API Router for EdgeOne Pages Functions, EdgeOne Edge Functions, and Node dev server.



const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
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
function getApiManifest() {
  return {
    name: "FQWeb EdgeOne API",
    version: "1.0.0",
    source: "番茄小说助手.js -> EdgeOne Web API",
    endpoints: [
      { method: "GET", path: "/api/health", description: "健康检查与设备状态" },
      { method: "GET", path: "/api/device/info", params: "init=0|1", description: "当前注册设备与完整硬件指纹信息" },
      { method: "POST", path: "/api/device/refresh", description: "强制重新注册匿名设备与密钥" },
      { method: "GET", path: "/api/search", aliases: ["/search"], params: "query, passback|page, tab_type, selected_items, raw" },
      { method: "GET", path: "/api/search/landing", params: "raw", description: "热搜词与搜索推荐" },
      { method: "GET", path: "/api/book/info", aliases: ["/info"], params: "book_id, with_catalog, raw", description: "书籍详情" },
      { method: "GET", path: "/api/book/catalog", aliases: ["/catalog"], params: "book_id, raw", description: "书籍目录与分卷" },
      { method: "GET", path: "/api/chapter/content", aliases: ["/content"], params: "item_id, format=raw|text|both", description: "单章解密正文（小说/漫画）" },
      { method: "GET/POST", path: "/api/chapter/batch", params: "item_ids(<=30), book_id, format=raw|text|both", description: "批量解密章节正文" },
      { method: "GET", path: "/api/chapter/info", params: "item_id | item_ids(<=100)", description: "章节元信息" },
      { method: "GET", path: "/api/audio/tones", params: "book_id", description: "听书可用音色列表" },
      { method: "GET", path: "/api/audio/playinfo", params: "item_id|item_ids, tone_id", description: "听书播放地址与解密密钥" },
      { method: "GET", path: "/api/audio/timepoint", params: "item_id, tone_id", description: "听书段落时间戳" },
      { method: "GET", path: "/api/comic/image", params: "url, key", description: "漫画加密图片代理与 AES-GCM 解密" },
      { method: "GET/POST", path: "/api/font/decrypt", params: "text, font_id", description: "网页版自定义字体解密" },
      { method: "GET", path: "/api/book/css", params: "uri | css_map, scope", description: "获取书籍样式表" },
      { method: "GET", path: "/reading/*", description: "兼容原版 FQWeb 的签名透传代理" },
    ],
  };
}
async function handleRequest(request, env = {}, options = {}) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  // Public info/health check
  if (path === "/api" || path === "/api/index") {
    return ok(getApiManifest());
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
      const selectedItems = q("selected_items");

      const data = await client.search({ query, passback, selectedItems, tabType, raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=60" });
    }

    // 2. Search Landing (Hotwords & Recommendations)
    if (path === "/api/search/landing") {
      const data = await client.getSearchLanding({ raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=300" });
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

    // 9. Audiobook Play Info (with SpadeA decrypted key)
    if (path === "/api/audio/playinfo") {
      const itemIds = q("item_ids") || q("item_id") || q("itemId");
      const toneId = q("tone_id") || q("toneId");
      if (!itemIds || !toneId) return fail("缺少必填参数 item_id(s) 或 tone_id", 400);
      const data = await client.getPlayInfo(itemIds, toneId);
      return ok(data);
    }

    // 10. Audiobook Timepoints
    if (path === "/api/audio/timepoint") {
      const itemId = q("item_id") || q("itemId");
      const toneId = q("tone_id") || q("toneId");
      if (!itemId || !toneId) return fail("缺少必填参数 item_id 或 tone_id", 400);
      const data = await client.getChapterParagraphTimeTag(itemId, toneId);
      return ok(data, { "Cache-Control": "public, max-age=600" });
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

    // 14. Current Device & Fingerprint Info
    if (path === "/api/device/info") {
      const shouldInit = q("init") === "1" || q("init") === "true";
      if (shouldInit) {
        await deviceManager.ensureDevice();
        if (!deviceManager.keyInfo?.key) {
          try {
            await deviceManager.ensureKeyinfo();
          } catch {
            // Keep device info visible even if key registration fails temporarily
          }
        }
      } else {
        await deviceManager.hydrateFromCache();
      }
      return ok(deviceManager.getStatus({ includeDetails: true }));
    }

    // 15. Force Refresh Device & Key
    if (path === "/api/device/refresh") {
      if (request.method !== "POST") {
        return fail("请使用 POST 方法刷新设备", 405);
      }
      await deviceManager.replaceDevice(true);
      return ok(deviceManager.getStatus({ includeDetails: true }));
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

  addEventListener("fetch", (event) => {
    event.respondWith(handleRequest(event.request, globalThis, { homepageHtml: __FQ_HOMEPAGE_HTML__ }));
  });
})();

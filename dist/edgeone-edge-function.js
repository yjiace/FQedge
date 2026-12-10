// FQWeb EdgeOne Console Edge Function (Standalone Single-File Bundle)
// Auto-generated from src/*.js and public/index.html by scripts/build-standalone.mjs
// Deploy directly in Tencent Cloud EdgeOne -> Edge Functions (边缘函数)
// Optional bindings/globals:
//   - FQ_KV: EdgeOne KV Namespace (recommended for device & key caching)
//   - FQ_API_KEY: Optional API key for request authentication
//   - FQ_DEVICE_ID / FQ_INSTALL_ID / FQ_DEVICE_TYPE: Optional manual device config

(() => {
  "use strict";

  const __FQ_HOMEPAGE_HTML__ = "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>FQWeb EdgeOne 控制台 · 设备指纹监控与全接口测试</title>\n  <style>\n    :root {\n      --bg: #0b1120;\n      --surface: #111827;\n      --card: #1e293b;\n      --card-soft: #162032;\n      --border: #334155;\n      --border-soft: rgba(148, 163, 184, 0.16);\n      --text: #f1f5f9;\n      --muted: #94a3b8;\n      --accent: #ff5f00;\n      --accent-hover: #ff7a29;\n      --blue: #3b82f6;\n      --ok: #22c55e;\n      --ok-bg: rgba(34, 197, 94, 0.14);\n      --err: #ef4444;\n      --err-bg: rgba(239, 68, 68, 0.14);\n      --warn: #f59e0b;\n      --warn-bg: rgba(245, 158, 11, 0.14);\n      --code-bg: #090e1a;\n      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n    }\n    * { box-sizing: border-box; }\n    body {\n      margin: 0;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n      background: radial-gradient(circle at top right, rgba(255, 95, 0, 0.08), transparent 36%), var(--bg);\n      color: var(--text);\n      line-height: 1.55;\n    }\n    .wrap {\n      max-width: 1200px;\n      margin: 0 auto;\n      padding: 24px 20px 64px;\n    }\n\n    /* Header */\n    header {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      margin-bottom: 22px;\n      padding-bottom: 18px;\n      border-bottom: 1px solid var(--border);\n    }\n    .brand {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n    }\n    h1 {\n      margin: 0;\n      font-size: 22px;\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 10px;\n    }\n    .pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      font-size: 12px;\n      font-weight: 600;\n      padding: 2px 10px;\n      border-radius: 999px;\n      border: 1px solid var(--border);\n      background: var(--card);\n      color: var(--muted);\n    }\n    .pill.orange {\n      background: rgba(255, 95, 0, 0.16);\n      color: #ff944d;\n      border-color: rgba(255, 95, 0, 0.35);\n    }\n    .pill.ok {\n      background: var(--ok-bg);\n      color: #4ade80;\n      border-color: rgba(34, 197, 94, 0.35);\n    }\n    .pill.err {\n      background: var(--err-bg);\n      color: #f87171;\n      border-color: rgba(239, 68, 68, 0.35);\n    }\n    .pill.warn {\n      background: var(--warn-bg);\n      color: #fbbf24;\n      border-color: rgba(245, 158, 11, 0.35);\n    }\n    .dot {\n      width: 7px;\n      height: 7px;\n      border-radius: 50%;\n      background: currentColor;\n      display: inline-block;\n    }\n    .sub { color: var(--muted); font-size: 13px; }\n    .header-right {\n      display: flex;\n      align-items: flex-end;\n      gap: 10px;\n      flex-wrap: wrap;\n    }\n\n    /* Buttons & Inputs */\n    label {\n      display: block;\n      font-size: 12px;\n      color: var(--muted);\n      margin-bottom: 4px;\n    }\n    input, select, textarea {\n      width: 100%;\n      padding: 8px 11px;\n      border-radius: 8px;\n      border: 1px solid var(--border);\n      background: var(--code-bg);\n      color: var(--text);\n      font-size: 13px;\n      outline: none;\n      transition: border-color 0.15s;\n    }\n    input:focus, select:focus, textarea:focus {\n      border-color: var(--accent);\n    }\n    .btn {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      padding: 8px 14px;\n      border-radius: 8px;\n      border: 1px solid transparent;\n      font-size: 13px;\n      font-weight: 600;\n      cursor: pointer;\n      white-space: nowrap;\n      transition: background 0.15s, border-color 0.15s, opacity 0.15s;\n    }\n    .btn:disabled { opacity: 0.55; cursor: not-allowed; }\n    .btn-primary {\n      background: var(--accent);\n      color: #fff;\n    }\n    .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }\n    .btn-secondary {\n      background: var(--card-soft);\n      border-color: var(--border);\n      color: var(--text);\n    }\n    .btn-secondary:hover:not(:disabled) { border-color: #64748b; background: #1e293b; }\n    .btn-danger {\n      background: rgba(239, 68, 68, 0.16);\n      border-color: rgba(239, 68, 68, 0.45);\n      color: #fca5a5;\n    }\n    .btn-danger:hover:not(:disabled) {\n      background: rgba(239, 68, 68, 0.28);\n      color: #fff;\n    }\n    .btn-sm {\n      padding: 5px 10px;\n      font-size: 12px;\n      border-radius: 6px;\n    }\n\n    /* Cards */\n    .card {\n      background: var(--card);\n      border: 1px solid var(--border);\n      border-radius: 14px;\n      padding: 18px 20px;\n      margin-bottom: 20px;\n    }\n    .card-head {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      margin-bottom: 16px;\n    }\n    .card-title {\n      margin: 0;\n      font-size: 16px;\n      font-weight: 700;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n    .btn-group {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 8px;\n    }\n\n    /* Device Summary Grid */\n    .kpi-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));\n      gap: 10px;\n      margin-bottom: 14px;\n    }\n    .kpi {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 10px 12px;\n    }\n    .kpi-label {\n      font-size: 11px;\n      color: var(--muted);\n      margin-bottom: 3px;\n    }\n    .kpi-val {\n      font-size: 13px;\n      font-weight: 600;\n      font-family: var(--mono);\n      word-break: break-all;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 6px;\n    }\n    .copy-mini {\n      background: transparent;\n      border: 1px solid var(--border);\n      color: var(--muted);\n      border-radius: 4px;\n      padding: 1px 5px;\n      font-size: 11px;\n      cursor: pointer;\n    }\n    .copy-mini:hover { color: var(--text); border-color: var(--accent); }\n\n    /* Fingerprint Box */\n    .fp-section {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 12px 14px;\n    }\n    .fp-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      margin-bottom: 10px;\n      font-size: 13px;\n      font-weight: 600;\n      color: #cbd5e1;\n    }\n    .fp-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\n      gap: 8px 14px;\n    }\n    .fp-item {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      padding: 6px 8px;\n      border-radius: 6px;\n      background: rgba(30, 41, 59, 0.45);\n    }\n    .fp-k {\n      font-size: 11px;\n      color: var(--muted);\n    }\n    .fp-v {\n      font-size: 12px;\n      font-family: var(--mono);\n      color: #e2e8f0;\n      word-break: break-all;\n    }\n\n    /* Tabs */\n    .tabs {\n      display: flex;\n      gap: 8px;\n      margin-bottom: 16px;\n      border-bottom: 1px solid var(--border);\n      padding-bottom: 10px;\n    }\n    .tab-btn {\n      background: transparent;\n      border: 1px solid transparent;\n      color: var(--muted);\n      padding: 8px 16px;\n      border-radius: 8px;\n      font-size: 14px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n    .tab-btn:hover { color: var(--text); background: rgba(148, 163, 184, 0.08); }\n    .tab-btn.active {\n      background: rgba(255, 95, 0, 0.14);\n      border-color: rgba(255, 95, 0, 0.4);\n      color: #ff944d;\n    }\n    .tab-pane { display: none; }\n    .tab-pane.active { display: block; }\n\n    /* Test Config Bar */\n    .config-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\n      gap: 10px;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      padding: 12px;\n      margin-bottom: 14px;\n    }\n\n    /* Progress & Summary */\n    .summary-bar {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 10px 14px;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      margin-bottom: 12px;\n      font-size: 13px;\n    }\n    .stats {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 14px;\n      align-items: center;\n    }\n    .stat-ok { color: #4ade80; font-weight: 700; }\n    .stat-err { color: #f87171; font-weight: 700; }\n    .stat-skip { color: #fbbf24; font-weight: 700; }\n    .progress-track {\n      width: 100%;\n      height: 6px;\n      background: rgba(148, 163, 184, 0.14);\n      border-radius: 999px;\n      overflow: hidden;\n      margin-bottom: 14px;\n    }\n    .progress-fill {\n      height: 100%;\n      width: 0%;\n      background: linear-gradient(90deg, var(--accent), #22c55e);\n      transition: width 0.25s ease;\n    }\n\n    /* Suite Rows */\n    .suite-list {\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n    }\n    .suite-row {\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 10px;\n      overflow: hidden;\n      transition: border-color 0.15s;\n    }\n    .suite-row.pass { border-color: rgba(34, 197, 94, 0.35); }\n    .suite-row.fail { border-color: rgba(239, 68, 68, 0.45); }\n    .suite-row.running { border-color: rgba(255, 95, 0, 0.55); }\n    .suite-head {\n      display: grid;\n      grid-template-columns: 78px 60px minmax(180px, 240px) 1fr auto;\n      align-items: center;\n      gap: 10px;\n      padding: 10px 12px;\n      cursor: pointer;\n    }\n    @media (max-width: 860px) {\n      .suite-head {\n        grid-template-columns: auto auto 1fr;\n      }\n      .suite-summary, .suite-actions {\n        grid-column: 1 / -1;\n      }\n    }\n    .suite-head:hover { background: rgba(255, 255, 255, 0.02); }\n    .method-tag {\n      font-size: 11px;\n      font-weight: 700;\n      font-family: var(--mono);\n      text-align: center;\n      padding: 2px 6px;\n      border-radius: 5px;\n      background: rgba(34, 197, 94, 0.16);\n      color: #4ade80;\n    }\n    .method-tag.post {\n      background: rgba(59, 130, 246, 0.2);\n      color: #60a5fa;\n    }\n    .suite-path {\n      font-family: var(--mono);\n      font-size: 12px;\n      color: #e2e8f0;\n      font-weight: 600;\n      word-break: break-all;\n    }\n    .suite-name {\n      font-size: 12px;\n      color: var(--muted);\n    }\n    .suite-summary {\n      font-size: 12px;\n      color: #cbd5e1;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n    .suite-actions {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      justify-content: flex-end;\n    }\n    .latency {\n      font-family: var(--mono);\n      font-size: 11px;\n      color: var(--muted);\n      min-width: 54px;\n      text-align: right;\n    }\n    .suite-detail {\n      display: none;\n      border-top: 1px solid var(--border-soft);\n      padding: 12px;\n      background: rgba(15, 23, 42, 0.7);\n    }\n    .suite-row.open .suite-detail { display: block; }\n    .req-line {\n      font-family: var(--mono);\n      font-size: 12px;\n      color: #93c5fd;\n      word-break: break-all;\n      margin-bottom: 8px;\n    }\n    pre {\n      margin: 0;\n      padding: 12px;\n      background: #060a13;\n      border: 1px solid var(--border-soft);\n      border-radius: 8px;\n      overflow: auto;\n      max-height: 360px;\n      font-size: 12px;\n      font-family: var(--mono);\n      white-space: pre-wrap;\n      word-break: break-word;\n      color: #e2e8f0;\n    }\n    .img-preview {\n      max-width: 240px;\n      max-height: 240px;\n      border-radius: 8px;\n      border: 1px solid var(--border);\n      display: block;\n      margin-top: 8px;\n    }\n\n    /* Single Debugger */\n    .debug-grid {\n      display: grid;\n      grid-template-columns: 320px 1fr;\n      gap: 16px;\n      align-items: start;\n    }\n    @media (max-width: 860px) {\n      .debug-grid { grid-template-columns: 1fr; }\n    }\n    .ep-list {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      max-height: 560px;\n      overflow-y: auto;\n    }\n    .ep-item {\n      width: 100%;\n      text-align: left;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      padding: 8px 10px;\n      border-radius: 8px;\n      color: var(--text);\n      font-size: 12px;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n    .ep-item:hover, .ep-item.active {\n      border-color: var(--accent);\n      background: rgba(255, 95, 0, 0.1);\n    }\n    .ep-item .desc {\n      margin-left: auto;\n      color: var(--muted);\n      font-size: 11px;\n    }\n\n    /* Client Integration Card */\n    .client-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\n      gap: 16px;\n    }\n    .client-box {\n      background: var(--card-soft);\n      border: 1px solid var(--border-soft);\n      border-radius: 12px;\n      padding: 16px;\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n    }\n    .client-box-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      flex-wrap: wrap;\n    }\n    .client-box-title {\n      font-size: 15px;\n      font-weight: 700;\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n    .legado-layout {\n      display: flex;\n      gap: 16px;\n      align-items: center;\n      flex-wrap: wrap;\n    }\n    .qr-panel {\n      flex: 0 0 auto;\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      gap: 8px;\n    }\n    .qr-box {\n      width: 156px;\n      height: 156px;\n      background: #ffffff;\n      border-radius: 10px;\n      padding: 8px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);\n    }\n    .qr-box svg {\n      width: 100%;\n      height: 100%;\n      display: block;\n    }\n    .qr-mode-tabs {\n      display: inline-flex;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 8px;\n      padding: 2px;\n      gap: 2px;\n    }\n    .qr-mode-btn {\n      border: none;\n      background: transparent;\n      color: var(--muted);\n      font-size: 11px;\n      padding: 4px 8px;\n      border-radius: 6px;\n      cursor: pointer;\n    }\n    .qr-mode-btn.active {\n      background: rgba(255, 95, 0, 0.18);\n      color: #ff944d;\n      font-weight: 600;\n    }\n    .client-info {\n      flex: 1 1 200px;\n      min-width: 0;\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n    }\n    .url-box {\n      font-family: var(--mono);\n      font-size: 12px;\n      background: var(--code-bg);\n      border: 1px solid var(--border-soft);\n      border-radius: 8px;\n      padding: 8px 10px;\n      color: #cbd5e1;\n      word-break: break-all;\n      line-height: 1.45;\n    }\n    .feature-tags {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 6px;\n    }\n    .feature-tag {\n      font-size: 11px;\n      padding: 2px 8px;\n      border-radius: 999px;\n      background: rgba(59, 130, 246, 0.12);\n      color: #93c5fd;\n      border: 1px solid rgba(59, 130, 246, 0.25);\n    }\n    .btn-link {\n      text-decoration: none;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n    }\n    .inline-check {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      font-size: 12px;\n      color: var(--muted);\n      cursor: pointer;\n      user-select: none;\n    }\n\n    /* Toast */\n    .toast {\n      position: fixed;\n      left: 50%;\n      bottom: 28px;\n      transform: translateX(-50%) translateY(20px);\n      background: rgba(15, 23, 42, 0.96);\n      border: 1px solid var(--border);\n      color: #fff;\n      padding: 10px 18px;\n      border-radius: 10px;\n      font-size: 13px;\n      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);\n      opacity: 0;\n      pointer-events: none;\n      transition: all 0.2s ease;\n      z-index: 9999;\n    }\n    .toast.show {\n      opacity: 1;\n      transform: translateX(-50%) translateY(0);\n    }\n  </style>\n</head>\n<body>\n  <div class=\"wrap\">\n    <header>\n      <div class=\"brand\">\n        <h1>\n          FQWeb EdgeOne 控制台\n          <span class=\"pill orange\">EdgeOne Serverless</span>\n          <span class=\"pill\" id=\"serviceBadge\"><span class=\"dot\"></span>检测中…</span>\n        </h1>\n        <div class=\"sub\">实时查看当前注册设备与硬件指纹、一键巡检全部接口可用性、支持手动重置虚拟硬件与单接口调试</div>\n      </div>\n      <div class=\"header-right\">\n        <div style=\"min-width: 240px;\">\n          <label for=\"apiKeyInput\">可选 API Key（若已配置 FQ_API_KEY）</label>\n          <input id=\"apiKeyInput\" type=\"password\" placeholder=\"留空则不携带 X-API-Key\" />\n        </div>\n      </div>\n    </header>\n\n    <!-- Device & Fingerprint Panel -->\n    <section class=\"card\" id=\"deviceCard\">\n      <div class=\"card-head\">\n        <h2 class=\"card-title\">\n          当前注册设备与硬件指纹\n          <span class=\"pill\" id=\"deviceSourceBadge\">未加载</span>\n          <span class=\"pill\" id=\"kvBadge\">KV: -</span>\n        </h2>\n        <div class=\"btn-group\">\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnRefreshInfo\">刷新状态</button>\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnInitDevice\">初始化 / 注册设备</button>\n          <button class=\"btn btn-danger btn-sm\" id=\"btnResetDevice\">手动重置设备</button>\n        </div>\n      </div>\n\n      <div class=\"kpi-grid\" id=\"deviceKpis\">\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">Device ID</div>\n          <div class=\"kpi-val\" id=\"kpiDeviceId\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">Install ID</div>\n          <div class=\"kpi-val\" id=\"kpiInstallId\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">解密密钥状态 / keyver</div>\n          <div class=\"kpi-val\" id=\"kpiKey\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">特权过期时间</div>\n          <div class=\"kpi-val\" id=\"kpiVip\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">品牌 / 机型</div>\n          <div class=\"kpi-val\" id=\"kpiModel\">-</div>\n        </div>\n        <div class=\"kpi\">\n          <div class=\"kpi-label\">注册时间</div>\n          <div class=\"kpi-val\" id=\"kpiRegTime\">-</div>\n        </div>\n      </div>\n\n      <div class=\"fp-section\">\n        <div class=\"fp-head\">\n          <span>硬件指纹详情（用于设备注册与协议签名）</span>\n          <span class=\"sub\" id=\"fpHint\">点击“初始化 / 注册设备”或“手动重置设备”可生成全新随机指纹</span>\n        </div>\n        <div class=\"fp-grid\" id=\"fingerprintGrid\">\n          <div class=\"sub\">正在加载设备与指纹信息…</div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Client Integration Panel (Legado Book Source & Tampermonkey Userscript) -->\n    <section class=\"card\" id=\"clientCard\">\n      <div class=\"card-head\">\n        <h2 class=\"card-title\">\n          客户端一键接入\n          <span class=\"pill ok\">自动适配当前域名</span>\n        </h2>\n        <label class=\"inline-check\" title=\"勾选后若顶部填写了 API Key，会自动写入书源与油猴脚本配置\">\n          <input type=\"checkbox\" id=\"chkEmbedApiKey\" />\n          <span>链接附带当前 API Key</span>\n        </label>\n      </div>\n\n      <div class=\"client-grid\">\n        <!-- Legado Book Source -->\n        <div class=\"client-box\">\n          <div class=\"client-box-head\">\n            <div class=\"client-box-title\">\n              📖 Legado（阅读 App）书源\n              <span class=\"pill orange\">JSON 接口</span>\n            </div>\n            <div class=\"qr-mode-tabs\" id=\"qrModeTabs\">\n              <button type=\"button\" class=\"qr-mode-btn active\" data-mode=\"scheme\">扫码一键导入</button>\n              <button type=\"button\" class=\"qr-mode-btn\" data-mode=\"raw\">纯链接二维码</button>\n            </div>\n          </div>\n\n          <div class=\"legado-layout\">\n            <div class=\"qr-panel\">\n              <div class=\"qr-box\" id=\"legadoQrBox\" title=\"使用阅读 App 扫码导入书源\"></div>\n              <div class=\"sub\" id=\"qrModeHint\" style=\"text-align:center;\">阅读 App「扫码导入」直达</div>\n            </div>\n            <div class=\"client-info\">\n              <div class=\"sub\">\n                支持阅读 App <strong>网络导入</strong>、<strong>扫码导入</strong> 或手机端点击下方按钮直接唤起导入，内置搜索、分类筛选、高清封面、分卷目录与小说/漫画正文解密。\n              </div>\n              <div class=\"url-box\" id=\"legadoUrlText\">-</div>\n              <div class=\"btn-group\">\n                <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnLegadoImport\" href=\"#\">📱 一键导入阅读</a>\n                <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyLegado\">复制书源链接</button>\n                <a class=\"btn btn-secondary btn-sm btn-link\" id=\"btnDownloadLegado\" href=\"/api/legado.json?download=1\">下载 JSON</a>\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <!-- Tampermonkey Userscript -->\n        <div class=\"client-box\">\n          <div class=\"client-box-head\">\n            <div class=\"client-box-title\">\n              🐒 番茄小说助手（油猴脚本）\n              <span class=\"pill ok\">点击直装 .user.js</span>\n            </div>\n          </div>\n\n          <div class=\"client-info\">\n            <div class=\"sub\">\n              适配桌面/手机浏览器（Tampermonkey / Violentmonkey / ScriptCat）。点击下方按钮后油猴扩展会自动拦截 <code>.user.js</code> 并弹出安装确认界面，支持自动更新。\n            </div>\n            <div class=\"feature-tags\">\n              <span class=\"feature-tag\">阅读页解锁小说/漫画</span>\n              <span class=\"feature-tag\">网页字体反混淆</span>\n              <span class=\"feature-tag\">详情页下载 TXT/EPUB</span>\n              <span class=\"feature-tag\">AI 听书段落高亮</span>\n              <span class=\"feature-tag\">零外部 CDN 依赖</span>\n            </div>\n            <div class=\"url-box\" id=\"userscriptUrlText\">-</div>\n            <div class=\"btn-group\" style=\"margin-top: auto;\">\n              <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnInstallUserscript\" href=\"/api/fqweb-edge-helper.user.js\" target=\"_blank\" rel=\"noopener\">⚡ 一键安装到油猴</a>\n              <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyUserscript\">复制脚本链接</button>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Main Workbench Card -->\n    <section class=\"card\">\n      <div class=\"tabs\">\n        <button class=\"tab-btn active\" data-tab=\"suite\">一键全接口测试（批量巡检）</button>\n        <button class=\"tab-btn\" data-tab=\"single\">单接口自定义调试</button>\n      </div>\n\n      <!-- Tab 1: Full API Batch Suite -->\n      <div class=\"tab-pane active\" id=\"tab-suite\">\n        <div class=\"card-head\" style=\"margin-bottom: 12px;\">\n          <div>\n            <div style=\"font-size: 14px; font-weight: 600;\">默认测试参数（留空项将在执行过程中自动从上游结果联动提取）</div>\n            <div class=\"sub\">按依赖顺序自动检测全部 19 个只读/功能接口，并将所有接口状态、耗时与响应结果完整罗列</div>\n          </div>\n          <div class=\"btn-group\">\n            <button class=\"btn btn-primary\" id=\"btnRunAll\">▶ 一键测试全部接口</button>\n            <button class=\"btn btn-secondary\" id=\"btnStopAll\" disabled>停止</button>\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnExpandAll\">展开全部</button>\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnCollapseAll\">折叠全部</button>\n          </div>\n        </div>\n\n        <div class=\"config-grid\">\n          <div>\n            <label for=\"cfgQuery\">搜索关键词 (query)</label>\n            <input id=\"cfgQuery\" value=\"十日终焉\" />\n          </div>\n          <div>\n            <label for=\"cfgBookId\">测试书籍 ID (book_id)</label>\n            <input id=\"cfgBookId\" value=\"7143038691944959011\" />\n          </div>\n          <div>\n            <label for=\"cfgItemId\">章节 ID (可选，留空自动提取)</label>\n            <input id=\"cfgItemId\" placeholder=\"自动从目录结果获取首章\" />\n          </div>\n          <div>\n            <label for=\"cfgToneId\">听书音色 ID (可选，留空自动提取)</label>\n            <input id=\"cfgToneId\" placeholder=\"自动从音色列表获取\" />\n          </div>\n          <div>\n            <label for=\"cfgFontText\">字体解密测试密文</label>\n            <input id=\"cfgFontText\" value=\"&#xe3e8;&#xe3e9;&#xe3ea;\" />\n          </div>\n        </div>\n\n        <div class=\"summary-bar\">\n          <div class=\"stats\">\n            <span>总计：<strong id=\"statTotal\">17</strong></span>\n            <span>通过：<span class=\"stat-ok\" id=\"statPass\">0</span></span>\n            <span>失败：<span class=\"stat-err\" id=\"statFail\">0</span></span>\n            <span>跳过：<span class=\"stat-skip\" id=\"statSkip\">0</span></span>\n            <span>状态：<strong id=\"statState\">待测试</strong></span>\n          </div>\n          <div class=\"sub\" id=\"statElapsed\">总耗时：-</div>\n        </div>\n        <div class=\"progress-track\"><div class=\"progress-fill\" id=\"progressFill\"></div></div>\n\n        <div class=\"suite-list\" id=\"suiteList\"></div>\n      </div>\n\n      <!-- Tab 2: Single Endpoint Debugger -->\n      <div class=\"tab-pane\" id=\"tab-single\">\n        <div class=\"debug-grid\">\n          <div class=\"ep-list\" id=\"singleEpList\"></div>\n          <div>\n            <div class=\"card-head\" style=\"margin-bottom: 10px;\">\n              <h3 style=\"margin:0;font-size:15px;\" id=\"singleTitle\">接口调试</h3>\n              <button class=\"btn btn-primary btn-sm\" id=\"btnSendSingle\">发送请求</button>\n            </div>\n            <div class=\"req-line\" id=\"singlePreviewUrl\"></div>\n            <div id=\"singleParams\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px;\"></div>\n            <div style=\"display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:6px;\">\n              <span id=\"singleStatus\">等待请求…</span>\n              <span id=\"singleLatency\"></span>\n            </div>\n            <div id=\"singleImageWrap\"></div>\n            <pre id=\"singleOutput\">{}</pre>\n          </div>\n        </div>\n      </div>\n    </section>\n  </div>\n\n  <div class=\"toast\" id=\"toast\"></div>\n\n  <script>\n    // -------------------- Shared Helpers --------------------\n    const apiKeyInput = document.getElementById(\"apiKeyInput\");\n    apiKeyInput.value = sessionStorage.getItem(\"fq_api_key\") || \"\";\n    apiKeyInput.addEventListener(\"input\", () => {\n      sessionStorage.setItem(\"fq_api_key\", apiKeyInput.value.trim());\n    });\n\n    function getAuthHeaders(extra = {}) {\n      const headers = { ...extra };\n      const key = apiKeyInput.value.trim();\n      if (key) headers[\"X-API-Key\"] = key;\n      return headers;\n    }\n\n    let toastTimer = null;\n    function showToast(msg) {\n      const el = document.getElementById(\"toast\");\n      el.textContent = msg;\n      el.classList.add(\"show\");\n      clearTimeout(toastTimer);\n      toastTimer = setTimeout(() => el.classList.remove(\"show\"), 2800);\n    }\n\n    function escapeHtml(str) {\n      return String(str ?? \"\")\n        .replace(/&/g, \"&amp;\")\n        .replace(/</g, \"&lt;\")\n        .replace(/>/g, \"&gt;\")\n        .replace(/\"/g, \"&quot;\");\n    }\n\n    function fmtTime(ts) {\n      if (!ts) return \"-\";\n      const d = new Date(Number(ts));\n      if (Number.isNaN(d.getTime())) return String(ts);\n      const p = (n) => String(n).padStart(2, \"0\");\n      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;\n    }\n\n    async function copyText(text) {\n      try {\n        await navigator.clipboard.writeText(text);\n        showToast(\"已复制到剪贴板\");\n      } catch {\n        showToast(\"复制失败，请手动选中复制\");\n      }\n    }\n\n    // -------------------- Device & Fingerprint Panel --------------------\n    const SOURCE_LABELS = {\n      auto_registered: { text: \"自动注册\", cls: \"ok\" },\n      env: { text: \"环境变量固定\", cls: \"orange\" },\n      default_fallback: { text: \"内置兜底设备\", cls: \"warn\" },\n      none: { text: \"尚未初始化\", cls: \"\" },\n    };\n\n    function renderCopyable(el, value, fallback = \"-\") {\n      if (!value) {\n        el.textContent = fallback;\n        return;\n      }\n      el.innerHTML = `<span>${escapeHtml(value)}</span><button class=\"copy-mini\" type=\"button\">复制</button>`;\n      el.querySelector(\"button\").addEventListener(\"click\", () => copyText(value));\n    }\n\n    function renderDeviceStatus(dev) {\n      const badge = document.getElementById(\"deviceSourceBadge\");\n      const kvBadge = document.getElementById(\"kvBadge\");\n      const src = SOURCE_LABELS[dev?.source] || SOURCE_LABELS.none;\n      badge.className = `pill ${src.cls}`;\n      badge.innerHTML = `<span class=\"dot\"></span>${src.text}`;\n\n      kvBadge.className = `pill ${dev?.kv_enabled ? \"ok\" : \"warn\"}`;\n      kvBadge.textContent = dev?.kv_enabled ? \"KV: 已绑定 (FQ_KV)\" : \"KV: 未绑定 (内存模式)\";\n\n      renderCopyable(document.getElementById(\"kpiDeviceId\"), dev?.device_id || dev?.device_id_masked, \"未初始化\");\n      renderCopyable(document.getElementById(\"kpiInstallId\"), dev?.install_id || dev?.install_id_masked, \"未初始化\");\n\n      const keyEl = document.getElementById(\"kpiKey\");\n      if (dev?.has_key) {\n        keyEl.innerHTML = `<span style=\"color:#4ade80\">已就绪</span><span style=\"color:var(--muted)\">v${escapeHtml(dev.keyver ?? \"?\")}</span>`;\n      } else {\n        keyEl.innerHTML = `<span style=\"color:#fbbf24\">未加载 / 按需获取</span>`;\n      }\n\n      document.getElementById(\"kpiVip\").textContent = dev?.vip_expire_time || \"-\";\n      document.getElementById(\"kpiModel\").textContent =\n        dev?.device_brand || dev?.device_type\n          ? `${dev.device_brand || \"-\"} / ${dev.device_type || \"-\"}`\n          : \"-\";\n      document.getElementById(\"kpiRegTime\").textContent = fmtTime(dev?.registered_at);\n\n      const fpGrid = document.getElementById(\"fingerprintGrid\");\n      const fpHint = document.getElementById(\"fpHint\");\n      const fp = dev?.fingerprint;\n\n      if (!dev?.initialized) {\n        fpHint.textContent = \"当前尚未注册设备，点击上方“初始化 / 注册设备”或运行接口测试将自动注册\";\n        fpGrid.innerHTML = `<div class=\"sub\">暂无已注册设备。首次调用上游接口或点击“初始化 / 注册设备”后将在此展示完整虚拟硬件指纹。</div>`;\n        return;\n      }\n\n      if (!fp) {\n        fpHint.textContent =\n          dev.source === \"env\"\n            ? \"当前使用环境变量手动固定设备（不含随机注册指纹）\"\n            : dev.source === \"default_fallback\"\n              ? \"当前处于内置默认兜底设备，可点击“手动重置设备”尝试重新注册\"\n              : \"缓存设备未记录完整指纹，点击“手动重置设备”可生成完整硬件指纹\";\n        fpGrid.innerHTML = `\n          <div class=\"fp-item\"><span class=\"fp-k\">设备型号 (device_type)</span><span class=\"fp-v\">${escapeHtml(dev.device_type || \"-\")}</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">设备品牌 (device_brand)</span><span class=\"fp-v\">${escapeHtml(dev.device_brand || \"-\")}</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">客户端版本</span><span class=\"fp-v\">com.dragon.read / 7.0.1.32 (70132)</span></div>\n          <div class=\"fp-item\"><span class=\"fp-k\">应用 ID / 渠道</span><span class=\"fp-v\">aid=1967 / channel=43536163a</span></div>\n        `;\n        return;\n      }\n\n      fpHint.textContent = `注册于 ${fmtTime(dev.registered_at)} · 每次手动重置都会重新生成全新随机硬件指纹`;\n      const fields = [\n        [\"品牌 / 制造商\", `${fp.device_brand || \"-\"} / ${fp.device_manufacturer || \"-\"}`],\n        [\"设备型号 (device_model)\", fp.device_model || \"-\"],\n        [\"操作系统 (OS / API)\", `${fp.os || \"Android\"} ${fp.os_version || \"-\"} (API ${fp.os_api || \"-\"})`],\n        [\"CPU 架构 / 分辨率 / DPI\", `${fp.cpu_abi || \"-\"} · ${fp.resolution || \"-\"} · ${fp.density_dpi || \"-\"}dpi`],\n        [\"ROM 标识 / Build\", `${fp.rom || \"-\"} / ${fp.release_build || \"-\"}`],\n        [\"ROM 版本 (rom_version)\", fp.rom_version || \"-\"],\n        [\"CDID\", fp.cdid || \"-\"],\n        [\"OpenUDID\", fp.openudid || \"-\"],\n        [\"ClientUDID\", fp.clientudid || \"-\"],\n        [\"Request ID (req_id)\", fp.req_id || \"-\"],\n        [\"签名哈希 (sig_hash)\", fp.sig_hash || \"-\"],\n        [\"IPv6 列表\", Array.isArray(fp.ipv6_list) ? fp.ipv6_list.join(\" , \") : \"-\"],\n        [\"模拟首次安装时间\", fmtTime(fp.apk_first_install_time)],\n        [\"客户端标识\", \"com.dragon.read · aid=1967 · 7.0.1.32\"],\n      ];\n\n      fpGrid.innerHTML = fields\n        .map(\n          ([k, v]) =>\n            `<div class=\"fp-item\"><span class=\"fp-k\">${escapeHtml(k)}</span><span class=\"fp-v\">${escapeHtml(v)}</span></div>`\n        )\n        .join(\"\");\n    }\n\n    async function loadDeviceInfo(init = false) {\n      const serviceBadge = document.getElementById(\"serviceBadge\");\n      try {\n        const healthRes = await fetch(\"/api/health\");\n        const healthJson = await healthRes.json();\n        if (healthRes.ok && healthJson.code === 0) {\n          serviceBadge.className = \"pill ok\";\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务正常`;\n        } else {\n          serviceBadge.className = \"pill err\";\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务异常`;\n        }\n\n        const url = init ? \"/api/device/info?init=1\" : \"/api/device/info\";\n        const res = await fetch(url, { headers: getAuthHeaders() });\n        const json = await res.json();\n        if (res.status === 401) {\n          renderDeviceStatus(healthJson?.data?.device || {});\n          showToast(\"已开启 API Key 鉴权，请在右上角填写 FQ_API_KEY 查看完整设备信息\");\n          return;\n        }\n        if (res.ok && json.code === 0) {\n          renderDeviceStatus(json.data);\n          if (init) showToast(\"设备信息已加载 / 初始化完成\");\n        } else {\n          renderDeviceStatus(healthJson?.data?.device || {});\n          showToast(`获取设备状态失败：${json.message || res.status}`);\n        }\n      } catch (err) {\n        serviceBadge.className = \"pill err\";\n        serviceBadge.innerHTML = `<span class=\"dot\"></span>连接失败`;\n        showToast(`请求失败：${err.message || err}`);\n      }\n    }\n\n    document.getElementById(\"btnRefreshInfo\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      btn.disabled = true;\n      await loadDeviceInfo(false);\n      btn.disabled = false;\n      showToast(\"状态已刷新\");\n    });\n\n    document.getElementById(\"btnInitDevice\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      const old = btn.textContent;\n      btn.disabled = true;\n      btn.textContent = \"初始化中…\";\n      await loadDeviceInfo(true);\n      btn.textContent = old;\n      btn.disabled = false;\n    });\n\n    document.getElementById(\"btnResetDevice\").addEventListener(\"click\", async (e) => {\n      if (!confirm(\"确认手动重置当前设备？将丢弃旧设备与密钥缓存，并向番茄上游重新注册一套全新虚拟硬件指纹。\")) {\n        return;\n      }\n      const btn = e.currentTarget;\n      const old = btn.textContent;\n      btn.disabled = true;\n      btn.textContent = \"正在重置注册…\";\n      try {\n        const res = await fetch(\"/api/device/refresh\", {\n          method: \"POST\",\n          headers: getAuthHeaders(),\n        });\n        const json = await res.json();\n        if (res.ok && json.code === 0) {\n          renderDeviceStatus(json.data);\n          showToast(`重置成功！新设备：${json.data.device_brand || \"\"} ${json.data.device_type || \"\"} (${json.data.device_id_masked || \"\"})`);\n        } else {\n          showToast(`重置失败：${json.message || \"HTTP \" + res.status}`);\n        }\n      } catch (err) {\n        showToast(`重置异常：${err.message || err}`);\n      } finally {\n        btn.textContent = old;\n        btn.disabled = false;\n      }\n    });\n\n    // -------------------- Tabs --------------------\n    document.querySelectorAll(\".tab-btn\").forEach((btn) => {\n      btn.addEventListener(\"click\", () => {\n        const target = btn.dataset.tab;\n        document.querySelectorAll(\".tab-btn\").forEach((b) => b.classList.toggle(\"active\", b === btn));\n        document.querySelectorAll(\".tab-pane\").forEach((p) => p.classList.toggle(\"active\", p.id === `tab-${target}`));\n      });\n    });\n\n    // -------------------- Full API Test Suite --------------------\n    const suiteCtx = {\n      bookId: \"\",\n      itemIds: [],\n      toneId: \"\",\n      coverUrl: \"\",\n      cssMap: \"\",\n    };\n\n    function getBaseCfg() {\n      return {\n        query: document.getElementById(\"cfgQuery\").value.trim() || \"十日终焉\",\n        bookId: document.getElementById(\"cfgBookId\").value.trim() || suiteCtx.bookId || \"7143038691944959011\",\n        itemId: document.getElementById(\"cfgItemId\").value.trim() || suiteCtx.itemIds[0] || \"\",\n        itemIds: document.getElementById(\"cfgItemId\").value.trim()\n          ? document.getElementById(\"cfgItemId\").value.trim().split(\",\").map((s) => s.trim()).filter(Boolean)\n          : suiteCtx.itemIds.slice(0, 2),\n        toneId: document.getElementById(\"cfgToneId\").value.trim() || suiteCtx.toneId || \"\",\n        fontText: document.getElementById(\"cfgFontText\").value || \"\\ue3e8\\ue3e9\\ue3ea\",\n      };\n    }\n\n    const SUITE_CASES = [\n      {\n        id: \"manifest\",\n        method: \"GET\",\n        path: \"/api\",\n        name: \"接口清单\",\n        build: () => ({ url: \"/api\" }),\n        check: (j) => {\n          const count = j?.data?.endpoints?.length || 0;\n          return { ok: j?.code === 0 && count > 0, summary: `返回 ${count} 个接口定义` };\n        },\n      },\n      {\n        id: \"health\",\n        method: \"GET\",\n        path: \"/api/health\",\n        name: \"健康检查\",\n        build: () => ({ url: \"/api/health\" }),\n        check: (j) => ({\n          ok: j?.code === 0 && j?.data?.status === \"healthy\",\n          summary: `状态 healthy · KV=${j?.data?.device?.kv_enabled ? \"已绑定\" : \"内存\"}`,\n        }),\n      },\n      {\n        id: \"device_info\",\n        method: \"GET\",\n        path: \"/api/device/info\",\n        name: \"设备与指纹\",\n        build: () => ({ url: \"/api/device/info?init=1\" }),\n        check: (j) => {\n          if (j?.code === 0 && j?.data) renderDeviceStatus(j.data);\n          const d = j?.data;\n          return {\n            ok: j?.code === 0 && Boolean(d?.initialized),\n            summary: d?.initialized\n              ? `${d.device_brand || \"\"} ${d.device_type || \"\"} · ${d.device_id_masked || \"\"} · keyver=${d.keyver ?? \"-\"}`\n              : \"设备未初始化\",\n          };\n        },\n      },\n      {\n        id: \"search\",\n        method: \"GET\",\n        path: \"/api/search\",\n        name: \"关键词搜索\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/search?query=${encodeURIComponent(c.query)}&tab_type=1` };\n        },\n        check: (j) => {\n          const books = j?.data?.books || [];\n          if (books[0]?.book_id && !document.getElementById(\"cfgBookId\").value.trim()) {\n            suiteCtx.bookId = books[0].book_id;\n          }\n          if (books[0]?.cover_url && !suiteCtx.coverUrl) {\n            suiteCtx.coverUrl = books[0].cover_url;\n          }\n          return {\n            ok: j?.code === 0 && books.length > 0,\n            summary: books.length ? `命中 ${books.length} 本，首本《${books[0].title}》` : \"未返回书籍结果\",\n          };\n        },\n      },\n      {\n        id: \"landing\",\n        method: \"GET\",\n        path: \"/api/search/landing\",\n        name: \"热搜与推荐\",\n        build: () => ({ url: \"/api/search/landing\" }),\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : [];\n          return {\n            ok: j?.code === 0 && list.length > 0,\n            summary: `返回 ${list.length} 个推荐分组`,\n          };\n        },\n      },\n      {\n        id: \"category_list\",\n        method: \"GET\",\n        path: \"/api/category/list\",\n        name: \"分类列表(App)\",\n        build: () => ({ url: \"/api/category/list?gender=1&source=app\" }),\n        check: (j) => {\n          const cats = Array.isArray(j?.data?.categories) ? j.data.categories : [];\n          return {\n            ok: j?.code === 0 && cats.length > 0,\n            summary: cats.length ? `source=${j.data.source} · 共 ${cats.length} 个分类（首项：${cats[0].name}）` : \"未返回分类\",\n          };\n        },\n      },\n      {\n        id: \"category_books\",\n        method: \"GET\",\n        path: \"/api/category/books\",\n        name: \"分类书单(App)\",\n        build: () => ({ url: \"/api/category/books?category_id=7&gender=1&source=app&status=0&word_count=gt200&sort=score&limit=10\" }),\n        check: (j) => {\n          const books = Array.isArray(j?.data?.books) ? j.data.books : [];\n          return {\n            ok: j?.code === 0 && books.length > 0,\n            summary: books.length\n              ? `source=${j.data.source} · 返回 ${books.length} 本（首本《${books[0].title}》${books[0].score ? books[0].score + \"分\" : \"\"}）`\n              : \"未返回书籍\",\n          };\n        },\n      },\n      {\n        id: \"book_info\",\n        method: \"GET\",\n        path: \"/api/book/info\",\n        name: \"书籍详情\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/book/info?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const d = j?.data;\n          if (d?.cover_url) suiteCtx.coverUrl = d.cover_url;\n          return {\n            ok: j?.code === 0 && Boolean(d?.book_id),\n            summary: d?.title ? `《${d.title}》 · ${d.author || \"-\"} · ${d.status || \"-\"}` : \"未获取到书籍详情\",\n          };\n        },\n      },\n      {\n        id: \"catalog\",\n        method: \"GET\",\n        path: \"/api/book/catalog\",\n        name: \"书籍目录\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/book/catalog?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const ids = j?.data?.all_item_ids || [];\n          if (ids.length > 0) suiteCtx.itemIds = ids.slice(0, 3);\n          return {\n            ok: j?.code === 0 && ids.length > 0,\n            summary: ids.length\n              ? `共 ${j.data.total_chapters || ids.length} 章，已提取 item_id=${ids[0]}`\n              : \"目录为空\",\n          };\n        },\n      },\n      {\n        id: \"chapter_info\",\n        method: \"GET\",\n        path: \"/api/chapter/info\",\n        name: \"章节元信息\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemIds.length) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\n          return { url: `/api/chapter/info?item_ids=${encodeURIComponent(c.itemIds.join(\",\"))}` };\n        },\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : j?.data ? [j.data] : [];\n          return {\n            ok: j?.code === 0 && list.length > 0,\n            summary: list.length ? `获取到 ${list.length} 章元信息（${list[0].title || list[0].item_id}）` : \"无元信息\",\n          };\n        },\n      },\n      {\n        id: \"chapter_content\",\n        method: \"GET\",\n        path: \"/api/chapter/content\",\n        name: \"单章解密正文\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\n          return { url: `/api/chapter/content?item_id=${encodeURIComponent(c.itemId)}&format=both` };\n        },\n        check: (j) => {\n          const d = j?.data;\n          if (d?.novel_data?.css_map) suiteCtx.cssMap = d.novel_data.css_map;\n          const textLen = typeof d?.text === \"string\" ? d.text.length : 0;\n          const htmlLen = typeof d?.content === \"string\" ? d.content.length : 0;\n          const comicCount = d?.comic?.images?.length || 0;\n          const ok = j?.code === 0 && (textLen > 0 || htmlLen > 0 || comicCount > 0);\n          return {\n            ok,\n            summary: comicCount\n              ? `漫画章节 · ${comicCount} 页`\n              : `小说解密成功 · 纯文本 ${textLen} 字 / HTML ${htmlLen} 字符`,\n          };\n        },\n      },\n      {\n        id: \"chapter_batch\",\n        method: \"POST\",\n        path: \"/api/chapter/batch\",\n        name: \"批量解密正文\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemIds.length) return { skip: \"缺少 item_ids（请先运行目录测试或手动填写章节 ID）\" };\n          return {\n            url: \"/api/chapter/batch\",\n            method: \"POST\",\n            body: JSON.stringify({ item_ids: c.itemIds, book_id: c.bookId, format: \"text\" }),\n            headers: { \"Content-Type\": \"application/json\" },\n          };\n        },\n        check: (j) => {\n          const entries = j?.data && typeof j.data === \"object\" ? Object.values(j.data) : [];\n          const okCount = entries.filter((x) => !x?.error && x?.content).length;\n          const firstErr = entries.find((x) => x?.error)?.error;\n          return {\n            ok: j?.code === 0 && okCount > 0,\n            summary:\n              okCount > 0\n                ? `批量解密成功 ${okCount}/${entries.length} 章`\n                : `批量解密失败 0/${entries.length} 章${firstErr ? ` · ${firstErr}` : \"\"}`,\n          };\n        },\n      },\n      {\n        id: \"audio_tones\",\n        method: \"GET\",\n        path: \"/api/audio/tones\",\n        name: \"听书音色列表\",\n        build: () => {\n          const c = getBaseCfg();\n          return { url: `/api/audio/tones?book_id=${encodeURIComponent(c.bookId)}` };\n        },\n        check: (j) => {\n          const tones = Array.isArray(j?.data) ? j.data : [];\n          if (tones[0]?.id != null) suiteCtx.toneId = String(tones[0].id);\n          return {\n            ok: j?.code === 0 && tones.length > 0,\n            summary: tones.length ? `可用音色 ${tones.length} 个（首个：${tones[0].name} id=${tones[0].id}）` : \"无可用音色\",\n          };\n        },\n      },\n      {\n        id: \"audio_playinfo\",\n        method: \"GET\",\n        path: \"/api/audio/playinfo\",\n        name: \"听书播放地址\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\n          return {\n            url: `/api/audio/playinfo?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\n          };\n        },\n        check: (j) => {\n          const list = Array.isArray(j?.data) ? j.data : [];\n          const first = list[0];\n          const urlCount = first?.urls?.length || 0;\n          return {\n            ok: j?.code === 0 && urlCount > 0,\n            summary: urlCount\n              ? `返回 ${urlCount} 条音频地址 · 加密=${first.is_encrypt ? \"是(已解密SpadeA)\" : \"否\"}`\n              : \"未返回音频地址\",\n          };\n        },\n      },\n      {\n        id: \"audio_timepoint\",\n        method: \"GET\",\n        path: \"/api/audio/timepoint\",\n        name: \"听书时间戳\",\n        build: () => {\n          const c = getBaseCfg();\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\n          return {\n            url: `/api/audio/timepoint?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\n          };\n        },\n        check: (j) => {\n          const pts = Array.isArray(j?.data) ? j.data : [];\n          return {\n            ok: j?.code === 0 && pts.length > 0,\n            summary: pts.length ? `返回 ${pts.length} 条段落时间点` : \"无时间点数据\",\n          };\n        },\n      },\n      {\n        id: \"font_decrypt\",\n        method: \"GET\",\n        path: \"/api/font/decrypt\",\n        name: \"网页字体解密\",\n        build: () => {\n          const c = getBaseCfg();\n          return {\n            url: `/api/font/decrypt?text=${encodeURIComponent(c.fontText)}&font_id=DNMrHsV173Pd4pgy`,\n          };\n        },\n        check: (j) => {\n          const dec = j?.data?.decrypted || \"\";\n          return {\n            ok: j?.code === 0 && dec.length > 0,\n            summary: `解密结果：“${dec}”`,\n          };\n        },\n      },\n      {\n        id: \"book_css\",\n        method: \"GET\",\n        path: \"/api/book/css\",\n        name: \"书籍样式表\",\n        build: () => {\n          if (suiteCtx.cssMap) {\n            return {\n              url: `/api/book/css?css_map=${encodeURIComponent(suiteCtx.cssMap)}&scope=%23reader&format=json`,\n            };\n          }\n          return { skip: \"当前测试章节不含 css_map（出版书/特殊排版书会返回样式表）\" };\n        },\n        check: (j) => ({\n          ok: j?.code === 0,\n          summary: `获取到 CSS 长度 ${j?.data?.css?.length ?? 0} 字符`,\n        }),\n      },\n      {\n        id: \"comic_image\",\n        method: \"GET\",\n        path: \"/api/comic/image\",\n        name: \"图片解密代理\",\n        isBinaryImage: true,\n        build: () => {\n          if (!suiteCtx.coverUrl) return { skip: \"暂无可测试官方 CDN 图片 URL（依赖书籍详情/搜索结果）\" };\n          return { url: `/api/comic/image?url=${encodeURIComponent(suiteCtx.coverUrl)}` };\n        },\n        checkBinary: (blob, res) => ({\n          ok: res.ok && blob.size > 0 && (res.headers.get(\"content-type\") || \"\").startsWith(\"image/\"),\n          summary: `代理返回 ${res.headers.get(\"content-type\")} · ${(blob.size / 1024).toFixed(1)} KB`,\n        }),\n      },\n      {\n        id: \"reading_proxy\",\n        method: \"GET\",\n        path: \"/reading/bookapi/bookmall/cell/change/v1/\",\n        name: \"原FQWeb透传\",\n        build: () => ({\n          url: \"/reading/bookapi/bookmall/cell/change/v1/?change_type=0&selected_items=&tab_type=8&cell_id=6952850996422770718&version_tag=video_first_v1\",\n        }),\n        check: (j) => ({\n          ok: j && typeof j === \"object\" && (j.code === 0 || j.data !== undefined),\n          summary: j?.code === 0 ? \"透传上游成功 (code=0)\" : `上游返回 code=${j?.code ?? \"unknown\"}`,\n        }),\n      },\n    ];\n\n    const suiteState = new Map();\n    const suiteListEl = document.getElementById(\"suiteList\");\n\n    function renderSuiteSkeleton() {\n      suiteListEl.innerHTML = \"\";\n      document.getElementById(\"statTotal\").textContent = String(SUITE_CASES.length);\n      for (const tc of SUITE_CASES) {\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\n        const row = document.createElement(\"div\");\n        row.className = \"suite-row\";\n        row.id = `row-${tc.id}`;\n        row.innerHTML = `\n          <div class=\"suite-head\">\n            <span class=\"pill\" data-role=\"badge\">待测</span>\n            <span class=\"method-tag ${tc.method === \"POST\" ? \"post\" : \"\"}\">${tc.method}</span>\n            <div>\n              <div class=\"suite-path\">${escapeHtml(tc.path)}</div>\n              <div class=\"suite-name\">${escapeHtml(tc.name)}</div>\n            </div>\n            <div class=\"suite-summary\" data-role=\"summary\">点击「一键测试全部接口」或右侧「单测」开始</div>\n            <div class=\"suite-actions\">\n              <span class=\"latency\" data-role=\"latency\">-</span>\n              <button class=\"btn btn-secondary btn-sm\" type=\"button\" data-role=\"runOne\">单测</button>\n            </div>\n          </div>\n          <div class=\"suite-detail\">\n            <div class=\"req-line\" data-role=\"reqLine\">尚未执行</div>\n            <div data-role=\"extraMedia\"></div>\n            <pre data-role=\"respPre\">暂无响应</pre>\n          </div>\n        `;\n        row.querySelector(\".suite-head\").addEventListener(\"click\", (e) => {\n          if (e.target.closest('[data-role=\"runOne\"]')) return;\n          row.classList.toggle(\"open\");\n        });\n        row.querySelector('[data-role=\"runOne\"]').addEventListener(\"click\", (e) => {\n          e.stopPropagation();\n          runSingleSuiteCase(tc);\n        });\n        suiteListEl.appendChild(row);\n      }\n    }\n\n    function updateSuiteSummary(stateText, totalMs) {\n      let pass = 0, fail = 0, skip = 0, done = 0;\n      for (const s of suiteState.values()) {\n        if (s.status === \"pass\") { pass++; done++; }\n        else if (s.status === \"fail\") { fail++; done++; }\n        else if (s.status === \"skip\") { skip++; done++; }\n      }\n      document.getElementById(\"statPass\").textContent = String(pass);\n      document.getElementById(\"statFail\").textContent = String(fail);\n      document.getElementById(\"statSkip\").textContent = String(skip);\n      if (stateText) document.getElementById(\"statState\").textContent = stateText;\n      if (totalMs !== undefined) document.getElementById(\"statElapsed\").textContent = `总耗时：${totalMs} ms`;\n      document.getElementById(\"progressFill\").style.width = `${Math.round((done / SUITE_CASES.length) * 100)}%`;\n    }\n\n    function setRowUI(tcId, { status, badgeText, summary, latencyText, reqText, respText, imageBlobUrl }) {\n      const row = document.getElementById(`row-${tcId}`);\n      if (!row) return;\n      row.classList.remove(\"pass\", \"fail\", \"running\");\n      if (status === \"pass\" || status === \"fail\" || status === \"running\") row.classList.add(status);\n\n      const badge = row.querySelector('[data-role=\"badge\"]');\n      badge.className = `pill ${status === \"pass\" ? \"ok\" : status === \"fail\" ? \"err\" : status === \"skip\" ? \"warn\" : status === \"running\" ? \"orange\" : \"\"}`;\n      badge.textContent = badgeText;\n\n      if (summary !== undefined) row.querySelector('[data-role=\"summary\"]').textContent = summary;\n      if (latencyText !== undefined) row.querySelector('[data-role=\"latency\"]').textContent = latencyText;\n      if (reqText !== undefined) row.querySelector('[data-role=\"reqLine\"]').textContent = reqText;\n      if (respText !== undefined) row.querySelector('[data-role=\"respPre\"]').textContent = respText;\n\n      const mediaEl = row.querySelector('[data-role=\"extraMedia\"]');\n      mediaEl.innerHTML = \"\";\n      if (imageBlobUrl) {\n        const img = document.createElement(\"img\");\n        img.src = imageBlobUrl;\n        img.className = \"img-preview\";\n        img.alt = \"代理图片预览\";\n        mediaEl.appendChild(img);\n      }\n    }\n\n    async function runSingleSuiteCase(tc, abortSignal) {\n      const built = tc.build();\n      if (built.skip) {\n        suiteState.set(tc.id, { status: \"skip\", latency: 0 });\n        setRowUI(tc.id, {\n          status: \"skip\",\n          badgeText: \"跳过\",\n          summary: built.skip,\n          latencyText: \"-\",\n          reqText: `${tc.method} ${tc.path}`,\n          respText: built.skip,\n        });\n        updateSuiteSummary();\n        return;\n      }\n\n      const method = built.method || tc.method;\n      const fullUrl = new URL(built.url, window.location.origin).toString();\n      suiteState.set(tc.id, { status: \"running\", latency: 0 });\n      setRowUI(tc.id, {\n        status: \"running\",\n        badgeText: \"测试中\",\n        summary: \"正在请求…\",\n        latencyText: \"…\",\n        reqText: `${method} ${fullUrl}`,\n        respText: \"请求中…\",\n      });\n\n      const t0 = performance.now();\n      try {\n        const res = await fetch(built.url, {\n          method,\n          headers: getAuthHeaders(built.headers || {}),\n          body: built.body,\n          signal: abortSignal,\n        });\n        const elapsed = Math.round(performance.now() - t0);\n\n        if (tc.isBinaryImage) {\n          const ct = res.headers.get(\"content-type\") || \"\";\n          if (ct.startsWith(\"image/\")) {\n            const blob = await res.blob();\n            const checkRes = tc.checkBinary(blob, res);\n            const blobUrl = URL.createObjectURL(blob);\n            suiteState.set(tc.id, { status: checkRes.ok ? \"pass\" : \"fail\", latency: elapsed });\n            setRowUI(tc.id, {\n              status: checkRes.ok ? \"pass\" : \"fail\",\n              badgeText: checkRes.ok ? `通过 ${res.status}` : `失败 ${res.status}`,\n              summary: checkRes.summary,\n              latencyText: `${elapsed} ms`,\n              reqText: `${method} ${fullUrl}`,\n              respText: `HTTP ${res.status} ${res.statusText}\\nContent-Type: ${ct}\\nSize: ${blob.size} bytes`,\n              imageBlobUrl: blobUrl,\n            });\n            updateSuiteSummary();\n            return;\n          }\n        }\n\n        const rawText = await res.text();\n        let parsed = null;\n        let prettyText = rawText;\n        try {\n          parsed = JSON.parse(rawText);\n          prettyText = JSON.stringify(parsed, null, 2);\n          if (prettyText.length > 18000) {\n            prettyText = prettyText.slice(0, 18000) + \"\\n\\n... (响应过长，已截断显示前 18000 字符)\";\n          }\n        } catch {\n          // non-JSON text\n        }\n\n        let ok = res.ok;\n        let summary = `HTTP ${res.status}`;\n        if (parsed && tc.check) {\n          const r = tc.check(parsed, res);\n          ok = res.ok && r.ok;\n          summary = r.ok\n            ? r.summary\n            : (parsed.code !== 0 && parsed.message ? parsed.message : (r.summary || parsed.message || `HTTP ${res.status}`));\n        } else if (!res.ok) {\n          summary = parsed?.message || `HTTP ${res.status} ${res.statusText}`;\n        }\n\n        suiteState.set(tc.id, { status: ok ? \"pass\" : \"fail\", latency: elapsed });\n        setRowUI(tc.id, {\n          status: ok ? \"pass\" : \"fail\",\n          badgeText: ok ? `通过 ${res.status}` : `失败 ${res.status}`,\n          summary,\n          latencyText: `${elapsed} ms`,\n          reqText: `${method} ${fullUrl}`,\n          respText: prettyText,\n        });\n      } catch (err) {\n        const elapsed = Math.round(performance.now() - t0);\n        const aborted = err?.name === \"AbortError\";\n        suiteState.set(tc.id, { status: aborted ? \"skip\" : \"fail\", latency: elapsed });\n        setRowUI(tc.id, {\n          status: aborted ? \"skip\" : \"fail\",\n          badgeText: aborted ? \"已中止\" : \"异常\",\n          summary: aborted ? \"用户中止测试\" : String(err?.message || err),\n          latencyText: `${elapsed} ms`,\n          reqText: `${method} ${fullUrl}`,\n          respText: String(err?.stack || err),\n        });\n      }\n      updateSuiteSummary();\n    }\n\n    let runAllAbort = null;\n    document.getElementById(\"btnRunAll\").addEventListener(\"click\", async () => {\n      const btnRun = document.getElementById(\"btnRunAll\");\n      const btnStop = document.getElementById(\"btnStopAll\");\n      btnRun.disabled = true;\n      btnStop.disabled = false;\n      runAllAbort = new AbortController();\n\n      // Reset dynamic context\n      suiteCtx.bookId = \"\";\n      suiteCtx.itemIds = [];\n      suiteCtx.toneId = \"\";\n      suiteCtx.coverUrl = \"\";\n      suiteCtx.cssMap = \"\";\n\n      for (const tc of SUITE_CASES) {\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\n        setRowUI(tc.id, { status: \"idle\", badgeText: \"排队中\", summary: \"等待执行…\", latencyText: \"-\" });\n      }\n      updateSuiteSummary(\"巡检进行中…\", 0);\n\n      const tStart = performance.now();\n      for (const tc of SUITE_CASES) {\n        if (runAllAbort.signal.aborted) break;\n        await runSingleSuiteCase(tc, runAllAbort.signal);\n      }\n      const totalMs = Math.round(performance.now() - tStart);\n      updateSuiteSummary(runAllAbort.signal.aborted ? \"已手动停止\" : \"全部检测完成\", totalMs);\n      btnRun.disabled = false;\n      btnStop.disabled = true;\n      showToast(`全接口检测结束，总耗时 ${totalMs} ms`);\n    });\n\n    document.getElementById(\"btnStopAll\").addEventListener(\"click\", () => {\n      if (runAllAbort) runAllAbort.abort();\n    });\n    document.getElementById(\"btnExpandAll\").addEventListener(\"click\", () => {\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.add(\"open\"));\n    });\n    document.getElementById(\"btnCollapseAll\").addEventListener(\"click\", () => {\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.remove(\"open\"));\n    });\n\n    // -------------------- Tab 2: Single Endpoint Debugger --------------------\n    const SINGLE_ENDPOINTS = [\n      { id: \"deviceInfo\", method: \"GET\", path: \"/api/device/info\", desc: \"设备指纹\", params: [{ name: \"init\", label: \"若未初始化则注册 (0/1)\", value: \"1\" }] },\n      { id: \"deviceRefresh\", method: \"POST\", path: \"/api/device/refresh\", desc: \"重置设备\", params: [] },\n      { id: \"health\", method: \"GET\", path: \"/api/health\", desc: \"健康检查\", params: [] },\n      { id: \"search\", method: \"GET\", path: \"/api/search\", desc: \"关键词搜索\", params: [\n        { name: \"query\", label: \"关键词 (query)\", value: \"十日终焉\" },\n        { name: \"passback\", label: \"分页游标 (passback)\", value: \"0\" },\n        { name: \"tab_type\", label: \"频道 (1书/2听/3漫/5短剧/8圈)\", value: \"1\" },\n        { name: \"raw\", label: \"原始响应 (0/1)\", value: \"0\" },\n      ]},\n      { id: \"landing\", method: \"GET\", path: \"/api/search/landing\", desc: \"热搜推荐\", params: [] },\n      { id: \"bookInfo\", method: \"GET\", path: \"/api/book/info\", desc: \"书籍详情\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n        { name: \"with_catalog\", label: \"附带目录 (0/1)\", value: \"0\" },\n      ]},\n      { id: \"catalog\", method: \"GET\", path: \"/api/book/catalog\", desc: \"书籍目录\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n      ]},\n      { id: \"content\", method: \"GET\", path: \"/api/chapter/content\", desc: \"单章正文\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"both\" },\n      ]},\n      { id: \"batch\", method: \"GET\", path: \"/api/chapter/batch\", desc: \"批量正文\", params: [\n        { name: \"item_ids\", label: \"章节 ID 列表 (逗号分隔, <=30)\", value: \"\" },\n        { name: \"book_id\", label: \"书籍 ID\", value: \"7143038691944959011\" },\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"text\" },\n      ]},\n      { id: \"chapterInfo\", method: \"GET\", path: \"/api/chapter/info\", desc: \"章节信息\", params: [\n        { name: \"item_ids\", label: \"章节 ID (逗号分隔, <=100)\", value: \"\" },\n      ]},\n      { id: \"tones\", method: \"GET\", path: \"/api/audio/tones\", desc: \"听书音色\", params: [\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\n      ]},\n      { id: \"playinfo\", method: \"GET\", path: \"/api/audio/playinfo\", desc: \"听书地址\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"tone_id\", label: \"音色 ID (tone_id)\", value: \"1\" },\n      ]},\n      { id: \"timepoint\", method: \"GET\", path: \"/api/audio/timepoint\", desc: \"听书时间点\", params: [\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\n        { name: \"tone_id\", label: \"音色 ID (tone_id)\", value: \"1\" },\n      ]},\n      { id: \"comicImg\", method: \"GET\", path: \"/api/comic/image\", desc: \"漫画图代理\", params: [\n        { name: \"url\", label: \"官方图片 URL\", value: \"\" },\n        { name: \"key\", label: \"AES-GCM 十六进制密钥 (可选)\", value: \"\" },\n      ]},\n      { id: \"font\", method: \"GET\", path: \"/api/font/decrypt\", desc: \"字体解密\", params: [\n        { name: \"text\", label: \"密文 (text)\", value: \"\\ue3e8\\ue3e9\\ue3ea\" },\n        { name: \"font_id\", label: \"码表 ID\", value: \"DNMrHsV173Pd4pgy\" },\n      ]},\n      { id: \"css\", method: \"GET\", path: \"/api/book/css\", desc: \"书籍样式表\", params: [\n        { name: \"uri\", label: \"CSS 路径 (uri)\", value: \"\" },\n        { name: \"css_map\", label: \"或 css_map JSON\", value: \"\" },\n        { name: \"scope\", label: \"作用域选择器 (可选)\", value: \"#reader\" },\n      ]},\n      { id: \"legadoSource\", method: \"GET\", path: \"/api/legado.json\", desc: \"Legado 书源\", params: [] },\n      { id: \"userscript\", method: \"GET\", path: \"/api/fqweb-edge-helper.user.js\", desc: \"油猴脚本\", params: [] },\n      { id: \"catList\", method: \"GET\", path: \"/api/category/list\", desc: \"分类列表\", params: [\n        { name: \"gender\", label: \"频道 (1男/0女/2出版/all)\", value: \"1\" },\n        { name: \"source\", label: \"来源 (app/web)\", value: \"app\" },\n      ]},\n      { id: \"catBooks\", method: \"GET\", path: \"/api/category/books\", desc: \"分类书单\", params: [\n        { name: \"category_id\", label: \"分类 ID (如 7=玄幻)\", value: \"7\" },\n        { name: \"gender\", label: \"频道 (1男/0女/2出版)\", value: \"1\" },\n        { name: \"source\", label: \"来源 (app/web/auto)\", value: \"app\" },\n        { name: \"status\", label: \"状态 (all/0完结/1连载/3今日更新)\", value: \"all\" },\n        { name: \"word_count\", label: \"字数 (lt30/gt30/gt50/gt100/gt200/gt300)\", value: \"all\" },\n        { name: \"sort\", label: \"排序 (default/hot/new/score/word)\", value: \"default\" },\n        { name: \"page\", label: \"页码\", value: \"1\" },\n        { name: \"limit\", label: \"每页条数 (<=100)\", value: \"20\" },\n      ]},\n    ];\n\n    let activeSingle = SINGLE_ENDPOINTS[0];\n    const singleListEl = document.getElementById(\"singleEpList\");\n    const singleParamsEl = document.getElementById(\"singleParams\");\n\n    function buildSingleUrl() {\n      const u = new URL(activeSingle.path, window.location.origin);\n      if (activeSingle.method === \"GET\") {\n        singleParamsEl.querySelectorAll(\"input\").forEach((inp) => {\n          const val = inp.value.trim();\n          if (val !== \"\") u.searchParams.set(inp.dataset.name, val);\n        });\n      }\n      return u.toString();\n    }\n\n    function selectSingle(ep) {\n      activeSingle = ep;\n      document.getElementById(\"singleTitle\").textContent = `${ep.desc} (${ep.method} ${ep.path})`;\n      singleListEl.querySelectorAll(\".ep-item\").forEach((b) => b.classList.toggle(\"active\", b.dataset.id === ep.id));\n      singleParamsEl.innerHTML = \"\";\n      if (!ep.params.length) {\n        singleParamsEl.innerHTML = '<div class=\"sub\">该接口无需查询参数</div>';\n      } else {\n        for (const p of ep.params) {\n          const wrap = document.createElement(\"div\");\n          const defaultVal =\n            p.value ||\n            (p.name === \"item_id\" && suiteCtx.itemIds[0]) ||\n            (p.name === \"item_ids\" && suiteCtx.itemIds.slice(0, 2).join(\",\")) ||\n            (p.name === \"tone_id\" && suiteCtx.toneId) ||\n            (p.name === \"url\" && suiteCtx.coverUrl) ||\n            \"\";\n          wrap.innerHTML = `<label>${escapeHtml(p.label)}</label><input data-name=\"${escapeHtml(p.name)}\" value=\"${escapeHtml(defaultVal)}\" />`;\n          wrap.querySelector(\"input\").addEventListener(\"input\", () => {\n            document.getElementById(\"singlePreviewUrl\").textContent = `${activeSingle.method} ${buildSingleUrl()}`;\n          });\n          singleParamsEl.appendChild(wrap);\n        }\n      }\n      document.getElementById(\"singlePreviewUrl\").textContent = `${ep.method} ${buildSingleUrl()}`;\n    }\n\n    for (const ep of SINGLE_ENDPOINTS) {\n      const btn = document.createElement(\"button\");\n      btn.type = \"button\";\n      btn.className = \"ep-item\";\n      btn.dataset.id = ep.id;\n      btn.innerHTML = `<span class=\"method-tag ${ep.method === \"POST\" ? \"post\" : \"\"}\">${ep.method}</span><span>${escapeHtml(ep.path)}</span><span class=\"desc\">${escapeHtml(ep.desc)}</span>`;\n      btn.addEventListener(\"click\", () => selectSingle(ep));\n      singleListEl.appendChild(btn);\n    }\n\n    document.getElementById(\"btnSendSingle\").addEventListener(\"click\", async (e) => {\n      const btn = e.currentTarget;\n      btn.disabled = true;\n      const statusEl = document.getElementById(\"singleStatus\");\n      const latencyEl = document.getElementById(\"singleLatency\");\n      const outEl = document.getElementById(\"singleOutput\");\n      const imgWrap = document.getElementById(\"singleImageWrap\");\n      imgWrap.innerHTML = \"\";\n      statusEl.textContent = \"请求中…\";\n      latencyEl.textContent = \"\";\n      const t0 = performance.now();\n      try {\n        const res = await fetch(buildSingleUrl(), {\n          method: activeSingle.method,\n          headers: getAuthHeaders(),\n        });\n        const elapsed = Math.round(performance.now() - t0);\n        latencyEl.textContent = `${elapsed} ms`;\n        statusEl.textContent = `HTTP ${res.status} ${res.statusText}`;\n        statusEl.style.color = res.ok ? \"#4ade80\" : \"#f87171\";\n\n        const ct = res.headers.get(\"content-type\") || \"\";\n        if (ct.startsWith(\"image/\")) {\n          const blob = await res.blob();\n          const img = document.createElement(\"img\");\n          img.src = URL.createObjectURL(blob);\n          img.className = \"img-preview\";\n          imgWrap.appendChild(img);\n          outEl.textContent = `Content-Type: ${ct}\\nSize: ${blob.size} bytes`;\n        } else {\n          const txt = await res.text();\n          if (ct.includes(\"application/json\")) {\n            const parsed = JSON.parse(txt);\n            outEl.textContent = JSON.stringify(parsed, null, 2);\n            if ((activeSingle.path === \"/api/device/info\" || activeSingle.path === \"/api/device/refresh\") && parsed?.code === 0) {\n              renderDeviceStatus(parsed.data);\n            }\n          } else {\n            outEl.textContent = txt;\n          }\n        }\n      } catch (err) {\n        statusEl.textContent = \"请求异常\";\n        statusEl.style.color = \"#f87171\";\n        outEl.textContent = String(err);\n      } finally {\n        btn.disabled = false;\n      }\n    });\n\n    // -------------------- Pure-JS ISO/IEC 18004 QR Code (EC Level M, V1-V10) --------------------\n    const QR_V_TABLE = [\n      null,\n      { ec: 10, blocks: [[1, 16]], align: [] },\n      { ec: 16, blocks: [[1, 28]], align: [6, 18] },\n      { ec: 26, blocks: [[1, 44]], align: [6, 22] },\n      { ec: 18, blocks: [[2, 32]], align: [6, 26] },\n      { ec: 24, blocks: [[2, 43]], align: [6, 30] },\n      { ec: 16, blocks: [[4, 27]], align: [6, 34] },\n      { ec: 18, blocks: [[4, 31]], align: [6, 22, 38], vbits: 0x07c94 },\n      { ec: 22, blocks: [[2, 38], [2, 39]], align: [6, 24, 42], vbits: 0x085bc },\n      { ec: 22, blocks: [[3, 36], [2, 37]], align: [6, 26, 46], vbits: 0x09a99 },\n      { ec: 26, blocks: [[4, 43], [1, 44]], align: [6, 28, 50], vbits: 0x0a4d3 },\n    ];\n\n    const GF_EXP = new Uint8Array(512);\n    const GF_LOG = new Uint8Array(256);\n    (() => {\n      let x = 1;\n      for (let i = 0; i < 255; i++) {\n        GF_EXP[i] = x;\n        GF_LOG[x] = i;\n        x <<= 1;\n        if (x & 0x100) x ^= 0x11d;\n      }\n      for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];\n    })();\n\n    function gfMul(a, b) {\n      return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];\n    }\n\n    function rsCompute(data, ecLen) {\n      let gen = [1];\n      for (let i = 0; i < ecLen; i++) {\n        const next = new Array(gen.length + 1).fill(0);\n        const factor = GF_EXP[i];\n        for (let j = 0; j < gen.length; j++) {\n          next[j] ^= gen[j];\n          next[j + 1] ^= gfMul(gen[j], factor);\n        }\n        gen = next;\n      }\n      const rem = new Uint8Array(ecLen);\n      for (let i = 0; i < data.length; i++) {\n        const coef = data[i] ^ rem[0];\n        rem.copyWithin(0, 1);\n        rem[ecLen - 1] = 0;\n        if (coef !== 0) {\n          for (let j = 0; j < ecLen; j++) {\n            rem[j] ^= gfMul(gen[j + 1], coef);\n          }\n        }\n      }\n      return rem;\n    }\n\n    function qrFormatBits(mask) {\n      let d = mask & 7;\n      let rem = d << 10;\n      for (let i = 14; i >= 10; i--) {\n        if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);\n      }\n      return ((d << 10) | rem) ^ 0x5412;\n    }\n\n    function encodeQrMatrix(text) {\n      const payload = new TextEncoder().encode(text);\n      let version = 0;\n      let totalDataBytes = 0;\n      for (let v = 1; v < QR_V_TABLE.length; v++) {\n        const cap = QR_V_TABLE[v].blocks.reduce((s, [cnt, dc]) => s + cnt * dc, 0);\n        const headerBits = 4 + (v <= 9 ? 8 : 16);\n        if (headerBits + payload.length * 8 <= cap * 8) {\n          version = v;\n          totalDataBytes = cap;\n          break;\n        }\n      }\n      if (!version) return null;\n\n      const info = QR_V_TABLE[version];\n      const bits = [];\n      const pushBits = (val, len) => {\n        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);\n      };\n      pushBits(0b0100, 4);\n      pushBits(payload.length, version <= 9 ? 8 : 16);\n      for (const b of payload) pushBits(b, 8);\n      const maxBits = totalDataBytes * 8;\n      for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);\n      while (bits.length % 8 !== 0) bits.push(0);\n      const padBytes = [0xec, 0x11];\n      let padIdx = 0;\n      while (bits.length < maxBits) {\n        pushBits(padBytes[padIdx++ & 1], 8);\n      }\n\n      const dataBytes = new Uint8Array(totalDataBytes);\n      for (let i = 0; i < totalDataBytes; i++) {\n        let b = 0;\n        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];\n        dataBytes[i] = b;\n      }\n\n      const dataBlocks = [];\n      const ecBlocks = [];\n      let off = 0;\n      for (const [cnt, dc] of info.blocks) {\n        for (let k = 0; k < cnt; k++) {\n          const blk = dataBytes.subarray(off, off + dc);\n          off += dc;\n          dataBlocks.push(blk);\n          ecBlocks.push(rsCompute(blk, info.ec));\n        }\n      }\n\n      const codewords = [];\n      const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));\n      for (let i = 0; i < maxDataLen; i++) {\n        for (const blk of dataBlocks) if (i < blk.length) codewords.push(blk[i]);\n      }\n      for (let i = 0; i < info.ec; i++) {\n        for (const blk of ecBlocks) codewords.push(blk[i]);\n      }\n\n      const size = version * 4 + 17;\n      const mat = Array.from({ length: size }, () => new Uint8Array(size));\n      const func = Array.from({ length: size }, () => new Uint8Array(size));\n\n      const setFunc = (r, c, dark) => {\n        if (r < 0 || c < 0 || r >= size || c >= size) return;\n        mat[r][c] = dark ? 1 : 0;\n        func[r][c] = 1;\n      };\n\n      const drawFinder = (tr, tc) => {\n        for (let dr = -1; dr <= 7; dr++) {\n          for (let dc = -1; dc <= 7; dc++) {\n            const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;\n            const dark =\n              inside &&\n              (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));\n            setFunc(tr + dr, tc + dc, dark);\n          }\n        }\n      };\n\n      drawFinder(0, 0);\n      drawFinder(0, size - 7);\n      drawFinder(size - 7, 0);\n\n      for (let i = 8; i < size - 8; i++) {\n        setFunc(6, i, i % 2 === 0);\n        setFunc(i, 6, i % 2 === 0);\n      }\n\n      for (const ar of info.align) {\n        for (const ac of info.align) {\n          if (func[ar][ac]) continue;\n          for (let dr = -2; dr <= 2; dr++) {\n            for (let dc = -2; dc <= 2; dc++) {\n              setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);\n            }\n          }\n        }\n      }\n\n      setFunc(size - 8, 8, true);\n      for (let i = 0; i < 9; i++) {\n        if (i !== 6) {\n          func[8][i] = 1;\n          func[i][8] = 1;\n        }\n      }\n      for (let i = 0; i < 8; i++) {\n        func[8][size - 1 - i] = 1;\n        func[size - 1 - i][8] = 1;\n      }\n\n      if (info.vbits) {\n        for (let i = 0; i < 18; i++) {\n          const bit = (info.vbits >>> i) & 1;\n          const a = Math.floor(i / 3);\n          const b = size - 11 + (i % 3);\n          setFunc(a, b, bit);\n          setFunc(b, a, bit);\n        }\n      }\n\n      let bitIdx = 0;\n      const totalStreamBits = codewords.length * 8;\n      for (let right = size - 1; right >= 1; right -= 2) {\n        if (right === 6) right = 5;\n        const upward = (((size - 1 - right) >> 1) & 1) === 0;\n        for (let step = 0; step < size; step++) {\n          const r = upward ? size - 1 - step : step;\n          for (let dx = 0; dx < 2; dx++) {\n            const c = right - dx;\n            if (func[r][c]) continue;\n            let bit = 0;\n            if (bitIdx < totalStreamBits) {\n              bit = (codewords[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1;\n              bitIdx++;\n            }\n            mat[r][c] = bit;\n          }\n        }\n      }\n\n      const maskCond = (m, r, c) => {\n        switch (m) {\n          case 0: return (r + c) % 2 === 0;\n          case 1: return r % 2 === 0;\n          case 2: return c % 3 === 0;\n          case 3: return (r + c) % 3 === 0;\n          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;\n          case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;\n          case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;\n          case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;\n          default: return false;\n        }\n      };\n\n      const applyFormat = (grid, mask) => {\n        const fb = qrFormatBits(mask);\n        for (let i = 0; i < 6; i++) grid[8][i] = (fb >>> (14 - i)) & 1;\n        grid[8][7] = (fb >>> 8) & 1;\n        grid[8][8] = (fb >>> 7) & 1;\n        grid[7][8] = (fb >>> 6) & 1;\n        for (let i = 0; i < 6; i++) grid[5 - i][8] = (fb >>> (5 - i)) & 1;\n        for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (fb >>> i) & 1;\n        for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (fb >>> (14 - i)) & 1;\n      };\n\n      const penaltyScore = (grid) => {\n        let score = 0;\n        let darkCount = 0;\n        for (let r = 0; r < size; r++) {\n          let run = 1;\n          for (let c = 0; c < size; c++) {\n            if (grid[r][c]) darkCount++;\n            if (c > 0) {\n              if (grid[r][c] === grid[r][c - 1]) {\n                run++;\n                if (run === 5) score += 3;\n                else if (run > 5) score += 1;\n              } else {\n                run = 1;\n              }\n            }\n          }\n        }\n        for (let c = 0; c < size; c++) {\n          let run = 1;\n          for (let r = 1; r < size; r++) {\n            if (grid[r][c] === grid[r - 1][c]) {\n              run++;\n              if (run === 5) score += 3;\n              else if (run > 5) score += 1;\n            } else {\n              run = 1;\n            }\n          }\n        }\n        for (let r = 0; r < size - 1; r++) {\n          for (let c = 0; c < size - 1; c++) {\n            const v = grid[r][c];\n            if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;\n          }\n        }\n        const pct = (darkCount * 100) / (size * size);\n        score += Math.floor(Math.abs(pct - 50) / 5) * 10;\n        return score;\n      };\n\n      let bestGrid = null;\n      let bestScore = Infinity;\n      for (let m = 0; m < 8; m++) {\n        const g = mat.map((row, r) => {\n          const copy = new Uint8Array(row);\n          for (let c = 0; c < size; c++) {\n            if (!func[r][c] && maskCond(m, r, c)) copy[c] ^= 1;\n          }\n          return copy;\n        });\n        applyFormat(g, m);\n        const sc = penaltyScore(g);\n        if (sc < bestScore) {\n          bestScore = sc;\n          bestGrid = g;\n        }\n      }\n      return bestGrid;\n    }\n\n    function renderQrSvg(text) {\n      const grid = encodeQrMatrix(text);\n      if (!grid) {\n        return `<div style=\"color:#0f172a;font-size:11px;text-align:center;padding:8px;\">链接过长，请取消附带密钥或直接复制链接</div>`;\n      }\n      const n = grid.length;\n      const quiet = 4;\n      const dim = n + quiet * 2;\n      const paths = [];\n      for (let r = 0; r < n; r++) {\n        for (let c = 0; c < n; c++) {\n          if (grid[r][c]) {\n            paths.push(`M${c + quiet},${r + quiet}h1v1h-1z`);\n          }\n        }\n      }\n      return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${dim} ${dim}\" shape-rendering=\"crispEdges\"><rect width=\"${dim}\" height=\"${dim}\" fill=\"#ffffff\"/><path d=\"${paths.join(\"\")}\" fill=\"#0f172a\"/></svg>`;\n    }\n\n    // -------------------- Client Distribution Panel (Legado & Userscript) --------------------\n    let qrMode = \"scheme\";\n\n    function getClientUrls() {\n      const origin = window.location.origin;\n      const embedKey = document.getElementById(\"chkEmbedApiKey\")?.checked;\n      const key = embedKey ? (apiKeyInput.value || \"\").trim() : \"\";\n      const qs = key ? `?api_key=${encodeURIComponent(key)}` : \"\";\n      const legadoJsonUrl = `${origin}/api/legado.json${qs}`;\n      const legadoDownloadUrl = `${origin}/api/legado.json${key ? `?api_key=${encodeURIComponent(key)}&download=1` : \"?download=1\"}`;\n      const legadoSchemeUrl = `legado://import/bookSource?src=${encodeURIComponent(legadoJsonUrl)}`;\n      const userscriptUrl = `${origin}/api/fqweb-edge-helper.user.js${qs}`;\n      return { legadoJsonUrl, legadoDownloadUrl, legadoSchemeUrl, userscriptUrl };\n    }\n\n    function refreshClientLinks() {\n      const { legadoJsonUrl, legadoDownloadUrl, legadoSchemeUrl, userscriptUrl } = getClientUrls();\n      document.getElementById(\"legadoUrlText\").textContent = legadoJsonUrl;\n      document.getElementById(\"btnLegadoImport\").href = legadoSchemeUrl;\n      document.getElementById(\"btnDownloadLegado\").href = legadoDownloadUrl;\n\n      document.getElementById(\"userscriptUrlText\").textContent = userscriptUrl;\n      document.getElementById(\"btnInstallUserscript\").href = userscriptUrl;\n\n      const qrPayload = qrMode === \"scheme\" ? legadoSchemeUrl : legadoJsonUrl;\n      document.getElementById(\"legadoQrBox\").innerHTML = renderQrSvg(qrPayload);\n      document.getElementById(\"qrModeHint\").textContent =\n        qrMode === \"scheme\" ? \"阅读 App「扫码导入」直达\" : \"书源 JSON 直链二维码\";\n    }\n\n    async function copyToClipboard(text, okMsg) {\n      try {\n        if (navigator.clipboard?.writeText) {\n          await navigator.clipboard.writeText(text);\n        } else {\n          const ta = document.createElement(\"textarea\");\n          ta.value = text;\n          document.body.appendChild(ta);\n          ta.select();\n          document.execCommand(\"copy\");\n          ta.remove();\n        }\n        showToast(okMsg);\n      } catch {\n        showToast(\"复制失败，请手动选中复制\");\n      }\n    }\n\n    document.querySelectorAll(\"#qrModeTabs .qr-mode-btn\").forEach((btn) => {\n      btn.addEventListener(\"click\", () => {\n        qrMode = btn.dataset.mode || \"scheme\";\n        document.querySelectorAll(\"#qrModeTabs .qr-mode-btn\").forEach((b) =>\n          b.classList.toggle(\"active\", b === btn)\n        );\n        refreshClientLinks();\n      });\n    });\n\n    document.getElementById(\"chkEmbedApiKey\").addEventListener(\"change\", refreshClientLinks);\n    apiKeyInput.addEventListener(\"input\", () => {\n      if (document.getElementById(\"chkEmbedApiKey\").checked) refreshClientLinks();\n    });\n\n    document.getElementById(\"btnCopyLegado\").addEventListener(\"click\", () => {\n      copyToClipboard(getClientUrls().legadoJsonUrl, \"已复制 Legado 书源链接\");\n    });\n\n    document.getElementById(\"btnCopyUserscript\").addEventListener(\"click\", () => {\n      copyToClipboard(getClientUrls().userscriptUrl, \"已复制油猴脚本安装链接\");\n    });\n\n    // -------------------- Bootstrap --------------------\n    refreshClientLinks();\n    renderSuiteSkeleton();\n    selectSingle(SINGLE_ENDPOINTS[0]);\n    loadDeviceInfo(false);\n  </script>\n</body>\n</html>\n";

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

function normalizeAppCategoryBook(raw, fallbackCategory = "", fallbackGender = "") {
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

  async getCategoryList({ gender = "1", source = "app", raw = false } = {}) {
    const mode = String(source || "app").toLowerCase();
    const genders = String(gender).toLowerCase() === "all" ? [1, 0] : [Number(gender) === 0 ? 0 : Number(gender) === 2 ? 2 : 1];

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
      gender: genders.length === 1 ? genders[0] : "all",
      total: categories.length,
      categories,
      filters: CATEGORY_FILTERS_META,
    };
  }

  async _getCategoryBooksApp({ categoryId, gender, statusObj, wordObj, sortObj, page, limit, offset, hasExplicitOffset }) {
    const matchesWordRange = (book) => {
      if (wordObj.minWords > 0 && book.word_count < wordObj.minWords) return false;
      if (wordObj.maxWords < Infinity && book.word_count >= wordObj.maxWords) return false;
      return true;
    };

    const fetchChunk = async (wordNum, chunkLimit, chunkOffset) => {
      const j = await this.appGetJson("/bookapi/new_category/landing/v/", {
        category_id: String(categoryId),
        gender: String(gender),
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
      const rawBooks = Array.isArray(d.book_info) ? d.book_info : [];
      const normalized = rawBooks.map((b) => normalizeAppCategoryBook(b, catName, gender)).filter(Boolean);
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

    if (wordObj.exactUpstream) {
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
    source = "app",
    status = "all",
    wordCount = "all",
    sort = "default",
    page = 1,
    limit = 20,
    offset,
    raw = false,
  } = {}) {
    const cleanGender = Number(gender) === 0 ? 0 : Number(gender) === 2 ? 2 : 1;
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

    // `source=auto` routes fine-grained Web 5-tier word_count (30-50/50-100/100-200) to Web,
    // while `source=app` (default) always prefers App and falls back to Web only on error.
    const preferWeb = reqSource === "web" || (reqSource === "auto" && wordObj.webOnly);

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
          statusObj,
          wordObj,
          sortObj,
          page: cleanPage,
          limit: cleanLimit,
          offset: cleanOffset,
          hasExplicitOffset,
        });
      } catch (err) {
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

// ==================== src/clients.js ====================
// Auto-generated from clients/legado-source.json and clients/fqweb-edge-helper.user.js
// Run `node scripts/sync-clients.mjs` (or `npm run build`) after editing files in clients/.

const DEFAULT_ORIGIN = "https://fq.smallyoung.cn";
const LEGADO_TEMPLATE_JSON = "[{\"bookSourceComment\":\"\\n基于 FQWeb EdgeOne 服务（https://fq.smallyoung.cn）定制的番茄小说书源（全接口经 EdgeOne 转发，默认走 App 端并支持自动降级 Web 端）。\\n1. 发现分类（/api/category/list）、分类书单（/api/category/books）、搜索（/api/search）、详情、目录与正文全部通过 EdgeOne 统一预处理接口获取。\\n2. 发现页保留完整筛选并严格对齐 App 端真实参数：\\n   - 性别：全部 / 男 / 女（切换即刷新列表）\\n   - 分类：全部 / 主题 / 角色 / 情节 / 主分类（切换即刷新列表）\\n   - 状态：全部 / 已完结 / 连载中 / 今日更新\\n   - 字数：不限 / 30万以内 / 30万以上 / 50万以上 / 100万以上 / 200万以上 / 300万以上\\n   - 排序：综合 / 热门 / 最新 / 评分\\n3. 点击书源右上角「登录」可一键检测后端状态、刷新虚拟设备或清除分类缓存；如后端启用 FQ_API_KEY，可在请求头（header）的 X-API-Key 中填入密钥。\\n4. 目录支持自定义分卷显示：在书源变量中可配置 {\\\"volume\\\":{\\\"status\\\":true,\\\"mode\\\":1}}（mode=1 独立卷名，mode=2 卷名前缀）。\",\"bookSourceGroup\":\"番茄\",\"bookSourceName\":\"番茄小说 (EdgeOne)\",\"bookSourceType\":0,\"bookSourceUrl\":\"https://fq.smallyoung.cn\",\"customButton\":false,\"customOrder\":0,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\r\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\r\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&limit=30\\\";\\r\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\r\\n\\r\\n// 全部筛选项严格对应 EdgeOne /api/category/books (source=app) 统一参数\\r\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},wc={'不限':'all','30万以内':'lt30','30万以上':'gt30','50万以上':'gt50','100万以上':'gt100','200万以上':'gt200','300万以上':'gt300'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',b='',c='';try{a=String(infoMap['状态']||'');b=String(infoMap['字数']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(wc[b]!=null)r+='&word_count='+wc[b];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\r\\n\\r\\n// 依次从 cache、source 变量、infoMap 读取当前性别与分类，保证切换后稳定生效\\r\\nvar genderSel = \\\"\\\";\\r\\nvar catSel = \\\"\\\";\\r\\ntry { var cg = cache.get(\\\"fq_exp_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\r\\ntry { var cc = cache.get(\\\"fq_exp_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\r\\nif (!genderSel || !catSel) {\\r\\n  try {\\r\\n    var sv = source.getVariable();\\r\\n    if (sv) {\\r\\n      var pj = JSON.parse(sv);\\r\\n      if (!genderSel && pj._gender) genderSel = String(pj._gender);\\r\\n      if (!catSel && pj._cat) catSel = String(pj._cat);\\r\\n    }\\r\\n  } catch (e) {}\\r\\n}\\r\\nif (!genderSel) { try { genderSel = String(infoMap[\\\"性别\\\"] || \\\"\\\"); } catch (e) {} }\\r\\nif (!catSel) { try { catSel = String(infoMap[\\\"分类\\\"] || \\\"\\\"); } catch (e) {} }\\r\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\r\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\r\\n\\r\\nfunction btn(title, url, pct, wrap) {\\r\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\r\\n  if (wrap) o.style.layout_wrapBefore = true;\\r\\n  return o;\\r\\n}\\r\\n\\r\\nfunction sel(title, chars, action, wrap, defVal) {\\r\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\r\\n  if (action) o.action = action;\\r\\n  if (wrap) o.style.layout_wrapBefore = true;\\r\\n  return o;\\r\\n}\\r\\n\\r\\n// 通过 EdgeOne 统一接口拉取 App 端分类列表（含 dim 映射 label），本地缓存 24 小时\\r\\nfunction getCats(gender) {\\r\\n  var key = \\\"fq_edge_app_cats_v3_\\\" + gender;\\r\\n  try {\\r\\n    var c = cache.get(key);\\r\\n    if (c) return JSON.parse(c);\\r\\n  } catch (e) {}\\r\\n  var out = [];\\r\\n  try {\\r\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\r\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\r\\n    var seen = {};\\r\\n    for (var i = 0; i < list.length; i++) {\\r\\n      var it = list[i];\\r\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\r\\n        seen[it.category_id] = 1;\\r\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\r\\n      }\\r\\n    }\\r\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\r\\n  } catch (e) {\\r\\n    java.log(\\\"分类获取失败：\\\" + e);\\r\\n  }\\r\\n  return out;\\r\\n}\\r\\n\\r\\nfunction section(gender) {\\r\\n  var arr = [];\\r\\n  var cats = getCats(gender);\\r\\n  if (cats.length === 0) {\\r\\n    arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false));\\r\\n    return arr;\\r\\n  }\\r\\n  for (var i = 0; i < cats.length; i++) {\\r\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\r\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\r\\n  }\\r\\n  return arr;\\r\\n}\\r\\n\\r\\n// 同时写入 cache、source 变量与 infoMap，再刷新发现列表\\r\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fq_exp_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fq_exp_cat',c);}catch(e){}try{var v={};var r=source.getVariable();if(r)v=JSON.parse(r);if(g&&g!=='undefined'&&g!=='null')v._gender=g;if(c&&c!=='undefined'&&c!=='null')v._cat=c;source.setVariable(JSON.stringify(v));}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\r\\n\\r\\nvar filters = [\\r\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\"], REFRESH_ACTION, false, genderSel),\\r\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\r\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, true),\\r\\n  sel(\\\"字数\\\", [\\\"不限\\\", \\\"30万以内\\\", \\\"30万以上\\\", \\\"50万以上\\\", \\\"100万以上\\\", \\\"200万以上\\\", \\\"300万以上\\\"], null, false),\\r\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\r\\n];\\r\\n\\r\\nvar quick = [\\r\\n  btn(\\\"🔥 热门搜索推荐\\\", EDGE_BASE + \\\"/api/search/landing\\\", 0.45, false)\\r\\n];\\r\\n\\r\\nvar body = [];\\r\\nif (genderSel === \\\"男\\\") {\\r\\n  body = body.concat(section(1));\\r\\n} else if (genderSel === \\\"女\\\") {\\r\\n  body = body.concat(section(0));\\r\\n} else {\\r\\n  body = body.concat(section(1), section(0));\\r\\n}\\r\\n\\r\\nif (body.length === 0) {\\r\\n  body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\r\\n} else {\\r\\n  body[0].style.layout_wrapBefore = true;\\r\\n}\\r\\n\\r\\nJSON.stringify(filters.concat(quick, body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796864400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() {\\n  checkHealth();\\n}\\nfunction checkHealth() {\\n  try {\\n    var raw = java.ajax(EDGE_BASE + '/api/health');\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      var dev = j.data.device || {};\\n      java.longToast('服务正常\\\\n设备: ' + (dev.device_id_masked || '未初始化') + '\\\\n机型: ' + (dev.device_type || '-') + '\\\\nKV缓存: ' + (dev.kv_enabled ? '已启用' : '内存模式'));\\n    } else {\\n      java.longToast('健康检查异常: ' + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) {\\n    java.longToast('请求失败: ' + e);\\n  }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var raw = java.ajax(EDGE_BASE + '/api/device/refresh,' + opt);\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      java.longToast('设备刷新成功\\\\n新设备ID: ' + (j.data.device_id || '-') + '\\\\n机型: ' + (j.data.device_type || '-') + '\\\\n密钥版本: ' + (j.data.keyver || '-'));\\n    } else {\\n      java.longToast('刷新失败: ' + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) {\\n    java.longToast('刷新请求失败: ' + e);\\n  }\\n}\\nfunction clearCatCache() {\\n  try {\\n    cache.delete('fq_edge_app_cats_v3_0');\\n    cache.delete('fq_edge_app_cats_v3_1');\\n    cache.delete('fq_edge_app_cats_v2_0');\\n    cache.delete('fq_edge_app_cats_v2_1');\\n    cache.delete('fq_edge_cats_v1_0');\\n    cache.delete('fq_edge_cats_v1_1');\\n    cache.delete('fq_exp_gender');\\n    cache.delete('fq_exp_cat');\\n    java.refreshExplore();\\n    java.toast('分类缓存已清除并刷新发现页');\\n  } catch (e) {\\n    java.toast('清除失败: ' + e);\\n  }\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"$.data\",\"intro\":\"@js:\\nvar lines = [];\\nvar ut = java.getString('$.update_time');\\nif (ut) lines.push('🔖 更新时间：' + ut);\\nvar cc = Number(java.getString('$.chapter_count') || 0);\\nif (cc > 0) lines.push('📑 章节总数：' + cc + ' 章');\\nvar rc = Number(java.getString('$.read_count') || 0);\\nif (rc > 0) lines.push('📖 在读人数：' + (rc >= 10000 ? (rc / 10000).toFixed(2) + '万' : String(rc)));\\nvar roles = java.getString('$.roles[*]');\\nif (roles) lines.push('👤 主要角色：' + String(roles).replace(/\\\\n+/g, '、'));\\nvar summary = java.getString('$.summary');\\nif (summary) lines.push('🏷️ 简介：\\\\n' + summary);\\nvar cp = java.getString('$.copyright');\\nif (cp) lines.push('📍 ' + cp);\\nlines.join('\\\\n');\",\"kind\":\"@js:\\nvar tags = [];\\nvar cats = String(java.getString('$.categories[*]') || '').split('\\\\n');\\nfor (var i = 0; i < cats.length; i++) {\\n  var c = cats[i].trim();\\n  if (c) tags.push(c);\\n}\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim();\\nif (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\",\"wordCount\":\"$.word_number\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取章节内容失败');\\n}\\nvar d = json.data;\\nif (d.content_type === 'comic' && d.comic && Array.isArray(d.comic.images)) {\\n  d.comic.images.map(function(img) {\\n    return '<img src=\\\"' + (img.decrypted_url || img.url) + '\\\">';\\n  }).join('\\\\n');\\n} else if (typeof d.content === 'string' && /<img\\\\b/i.test(d.content)) {\\n  d.content;\\n} else {\\n  d.text || d.content || '';\\n}\\n</js>\",\"replaceRegex\":\"##收听有声版\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar g = String(java.getString('$.gender') || '').trim();\\nif (g === '1') tags.push('男频');\\nelse if (g === '0') tags.push('女频');\\nelse if (g === '2') tags.push('出版');\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\nvar sub = String(java.getString('$.sub_info') || '').trim();\\nif (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar defaultVariable = {\\n  volume: {\\n    status: false,\\n    mode: 1,\\n    spacer: ' | ',\\n    emptyVolumeName: {\\n      action: false,\\n      replace: '第一卷：默认'\\n    },\\n    onlyOneShow: false\\n  }\\n};\\nvar variable = defaultVariable;\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null)\\n    ? book.getVariable('custom')\\n    : source.getVariable();\\n  if (rawVar != '' && rawVar != null) {\\n    var parsed = JSON.parse(rawVar);\\n    if (parsed && parsed.volume) variable = parsed;\\n  }\\n} catch (err) {\\n  java.log(err);\\n}\\n\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取目录失败');\\n}\\nvar data = json.data;\\nvar volumes = Array.isArray(data.volume_list) ? data.volume_list : [];\\nvar chapters = [];\\nvar showVol = variable.volume && variable.volume.status === true;\\nvar volMode = variable.volume ? variable.volume.mode : 1;\\nvar onlyOneShow = variable.volume && variable.volume.onlyOneShow;\\nvar spacer = (variable.volume && variable.volume.spacer) || ' | ';\\nvar emptyRule = variable.volume && variable.volume.emptyVolumeName;\\n\\nfunction resolveVolName(name) {\\n  var v = name || '';\\n  if (v === '' && emptyRule && emptyRule.action === 'replace' && emptyRule.replace) {\\n    return String(emptyRule.replace);\\n  }\\n  return v;\\n}\\n\\nif (volumes.length > 0) {\\n  for (var i = 0; i < volumes.length; i++) {\\n    var vol = volumes[i];\\n    var volTitle = resolveVolName(vol.title);\\n    var list = Array.isArray(vol.chapter_list) ? vol.chapter_list : [];\\n    if (showVol && volMode === 1 && (volumes.length !== 1 || onlyOneShow) && volTitle) {\\n      chapters.push({ title: volTitle, isVolume: true, url: '' });\\n    }\\n    for (var j = 0; j < list.length; j++) {\\n      var c = list[j];\\n      var title = String(c.title || '');\\n      if (showVol && volMode === 2 && volTitle && (volumes.length !== 1 || onlyOneShow)) {\\n        title = volTitle + spacer + title;\\n      }\\n      var infoParts = [];\\n      if (c.update_time) infoParts.push(c.update_time);\\n      if (c.char_count > 0) infoParts.push(c.char_count + '字');\\n      chapters.push({\\n        title: title,\\n        url: EDGE_BASE + '/api/chapter/content?item_id=' + c.item_id + '&format=both',\\n        updateTime: infoParts.join(' · '),\\n        isVolume: false\\n      });\\n    }\\n  }\\n} else if (Array.isArray(data.chapter_list)) {\\n  for (var k = 0; k < data.chapter_list.length; k++) {\\n    var ch = data.chapter_list[k];\\n    chapters.push({\\n      title: String(ch.title || ''),\\n      url: EDGE_BASE + '/api/chapter/content?item_id=' + ch.item_id + '&format=both',\\n      updateTime: ch.update_time || '',\\n      isVolume: false\\n    });\\n  }\\n}\\nchapters\\n</js>\",\"chapterName\":\"title##正文卷\\\\.|正文\\\\.|VIP章节\\\\.|免费章节\\\\.|VIP卷\\\\.|默认卷\\\\.|章节目录\\\\.|最新章节\\\\.|[\\\\(（【].*?[求更谢乐发订/万架字票合补加].*?[】）\\\\)]\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&tab_type=1\",\"weight\":0}]";
const USERSCRIPT_TEMPLATE = "// ==UserScript==\n// @name         番茄小说助手 (EdgeOne 版)\n// @namespace    https://fq.smallyoung.cn\n// @version      1.0.0\n// @author       FQWeb EdgeOne\n// @description  基于 FQWeb EdgeOne 服务（fq.smallyoung.cn）的轻量番茄小说助手：去广告与推广、自动解锁小说与漫画章节、网页字体解密、详情页一键下载 TXT/EPUB、阅读页听书与段落同步高亮。\n// @license      GPLv3\n// @match        *://*.fanqienovel.com/*\n// @connect      fq.smallyoung.cn\n// @connect      *\n// @grant        GM_addStyle\n// @grant        GM_getValue\n// @grant        GM_setValue\n// @grant        GM_registerMenuCommand\n// @grant        GM_xmlhttpRequest\n// @grant        unsafeWindow\n// @run-at       document-start\n// @downloadURL  https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js\n// @updateURL    https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js\n// ==/UserScript==\n\n(function () {\n  \"use strict\";\n\n  const SCRIPT_VERSION = \"1.0.0\";\n  const STORAGE_KEY = \"fqe_settings_v1\";\n  const DEFAULT_SETTINGS = {\n    apiBase: \"https://fq.smallyoung.cn\",\n    apiKey: \"\",\n    unlockReader: true,\n    decryptFont: true,\n    allowCopy: true,\n    loadBookCss: true,\n    enableDownload: true,\n    enableAudiobook: true,\n    downloadFormat: \"txt\", // \"txt\" | \"epub\"\n    batchSize: 30,\n    batchDelayMs: 750,\n  };\n\n  const FONT_CODE_START = 0xe3e8;\n  const FONT_CODE_END = 0xe55b;\n  const SUPPORTED_FONT_CLASSES = [\"DNMrHsV173Pd4pgy\", \"fKts9tCXDjS49UhH\"];\n  const FONT_SELECTOR = SUPPORTED_FONT_CLASSES.map((id) => `.font-${id}`).join(\", \");\n  const READER_CONTAINER_ID = \"fqa-reader-content\";\n  const BOOK_CSS_STYLE_ID = \"fqa-book-style\";\n  const CATALOG_SELECTOR = \".reader-catalog\";\n  const CATALOG_READY_CLASS = \"reader-catalog-show\";\n  const PAGE_ANCHOR_SELECTOR = \".add-bookshelf-btn:not(.fqe-dl-entry), .info-btn:not(.fqe-dl-entry)\";\n\n  // ========================== Settings & Storage ==========================\n\n  function loadSettings() {\n    try {\n      const raw = typeof GM_getValue === \"function\" ? GM_getValue(STORAGE_KEY, null) : null;\n      const parsed = typeof raw === \"string\" ? JSON.parse(raw) : raw;\n      return {\n        ...DEFAULT_SETTINGS,\n        ...(parsed && typeof parsed === \"object\" ? parsed : {}),\n      };\n    } catch {\n      return { ...DEFAULT_SETTINGS };\n    }\n  }\n\n  let settings = loadSettings();\n\n  function saveSettings(patch) {\n    settings = {\n      ...settings,\n      ...patch,\n      apiBase: normalizeBaseUrl(patch.apiBase ?? settings.apiBase),\n      batchSize: clampInt(patch.batchSize ?? settings.batchSize, 1, 30, 30),\n      batchDelayMs: clampInt(patch.batchDelayMs ?? settings.batchDelayMs, 200, 10000, 750),\n    };\n    if (typeof GM_setValue === \"function\") {\n      GM_setValue(STORAGE_KEY, JSON.stringify(settings));\n    }\n    applyUserStyle();\n  }\n\n  function normalizeBaseUrl(url) {\n    const trimmed = String(url || DEFAULT_SETTINGS.apiBase).trim().replace(/\\/+$/, \"\");\n    return trimmed || DEFAULT_SETTINGS.apiBase;\n  }\n\n  function clampInt(val, min, max, fallback) {\n    const n = parseInt(val, 10);\n    if (!Number.isFinite(n)) return fallback;\n    return Math.max(min, Math.min(max, n));\n  }\n\n  function sleep(ms) {\n    return new Promise((resolve) => setTimeout(resolve, ms));\n  }\n\n  function escapeHtml(str) {\n    return String(str ?? \"\")\n      .replace(/&/g, \"&amp;\")\n      .replace(/</g, \"&lt;\")\n      .replace(/>/g, \"&gt;\")\n      .replace(/\"/g, \"&quot;\")\n      .replace(/'/g, \"&#39;\");\n  }\n\n  function sanitizeFilename(name) {\n    return String(name || \"book\").replace(/[\\\\/:*?\"<>|\\r\\n]+/g, \"_\").trim() || \"book\";\n  }\n\n  function waitForElement(selector, timeout = 12000) {\n    const existing = document.querySelector(selector);\n    if (existing) return Promise.resolve(existing);\n    return new Promise((resolve) => {\n      let timer = null;\n      const observer = new MutationObserver(() => {\n        const el = document.querySelector(selector);\n        if (el) {\n          if (timer) clearTimeout(timer);\n          observer.disconnect();\n          resolve(el);\n        }\n      });\n      const start = () => {\n        observer.observe(document.documentElement, { childList: true, subtree: true });\n        timer = setTimeout(() => {\n          observer.disconnect();\n          resolve(document.querySelector(selector));\n        }, timeout);\n      };\n      if (document.documentElement) start();\n      else document.addEventListener(\"DOMContentLoaded\", start, { once: true });\n    });\n  }\n\n  // ========================== Toast Notification ==========================\n\n  let toastTimer = null;\n  function showToast(message, duration = 2600) {\n    if (!document.body) return;\n    let el = document.getElementById(\"fqe-toast\");\n    if (!el) {\n      el = document.createElement(\"div\");\n      el.id = \"fqe-toast\";\n      el.className = \"fqe-toast\";\n      document.body.appendChild(el);\n    }\n    el.textContent = message;\n    el.classList.add(\"fqe-toast-show\");\n    if (toastTimer) clearTimeout(toastTimer);\n    toastTimer = setTimeout(() => {\n      el.classList.remove(\"fqe-toast-show\");\n    }, duration);\n  }\n\n  // ========================== EdgeOne API Client ==========================\n\n  function buildApiUrl(path, params = {}) {\n    const base = normalizeBaseUrl(settings.apiBase);\n    const url = new URL(path.startsWith(\"/\") ? path : `/${path}`, `${base}/`);\n    for (const [k, v] of Object.entries(params)) {\n      if (v !== undefined && v !== null && v !== \"\") {\n        url.searchParams.set(k, String(v));\n      }\n    }\n    return url.toString();\n  }\n\n  function withImageAuth(urlStr) {\n    if (!urlStr || !settings.apiKey) return urlStr;\n    try {\n      const u = new URL(urlStr, `${normalizeBaseUrl(settings.apiBase)}/`);\n      if (u.origin === new URL(normalizeBaseUrl(settings.apiBase)).origin && !u.searchParams.has(\"api_key\")) {\n        u.searchParams.set(\"api_key\", settings.apiKey);\n      }\n      return u.toString();\n    } catch {\n      return urlStr;\n    }\n  }\n\n  function requestEdge(path, { method = \"GET\", params = {}, body = null, responseType = \"json\", timeout = 30000 } = {}) {\n    const url = buildApiUrl(path, params);\n    const headers = {};\n    if (settings.apiKey) {\n      headers[\"X-API-Key\"] = settings.apiKey;\n    }\n    let payload = undefined;\n    if (body !== null && body !== undefined) {\n      headers[\"Content-Type\"] = \"application/json\";\n      payload = typeof body === \"string\" ? body : JSON.stringify(body);\n    }\n\n    if (typeof GM_xmlhttpRequest === \"function\") {\n      return new Promise((resolve, reject) => {\n        GM_xmlhttpRequest({\n          method,\n          url,\n          headers,\n          data: payload,\n          timeout,\n          onload(res) {\n            if (responseType === \"text\") {\n              if (res.status >= 200 && res.status < 300) resolve(res.responseText);\n              else reject(new Error(`HTTP ${res.status}: ${res.responseText?.slice(0, 120) || \"请求失败\"}`));\n              return;\n            }\n            try {\n              const json = JSON.parse(res.responseText || \"{}\");\n              if (res.status < 200 || res.status >= 300 || (json.code !== undefined && json.code !== 0)) {\n                reject(new Error(json.message || `接口错误 (HTTP ${res.status})`));\n                return;\n              }\n              resolve(json.data !== undefined ? json.data : json);\n            } catch {\n              reject(new Error(`接口返回非 JSON (HTTP ${res.status})`));\n            }\n          },\n          onerror() {\n            reject(new Error(`无法连接 EdgeOne 服务: ${normalizeBaseUrl(settings.apiBase)}`));\n          },\n          ontimeout() {\n            reject(new Error(\"请求 EdgeOne 服务超时\"));\n          },\n        });\n      });\n    }\n\n    return fetch(url, { method, headers, body: payload }).then(async (res) => {\n      if (responseType === \"text\") {\n        const txt = await res.text();\n        if (!res.ok) throw new Error(`HTTP ${res.status}`);\n        return txt;\n      }\n      const json = await res.json();\n      if (!res.ok || (json.code !== undefined && json.code !== 0)) {\n        throw new Error(json.message || `接口错误 (HTTP ${res.status})`);\n      }\n      return json.data !== undefined ? json.data : json;\n    });\n  }\n\n  const bookCache = new Map();\n  const cssCache = new Map();\n\n  async function fetchBookWithCatalog(bookId) {\n    const id = String(bookId || \"\");\n    if (!id) return null;\n    if (bookCache.has(id)) return bookCache.get(id);\n    const data = await requestEdge(\"/api/book/info\", {\n      params: { book_id: id, with_catalog: 1 },\n    });\n    bookCache.set(id, data);\n    return data;\n  }\n\n  async function fetchChapter(itemId, format = \"raw\") {\n    return requestEdge(\"/api/chapter/content\", {\n      params: { item_id: itemId, format },\n    });\n  }\n\n  async function fetchChaptersBatch(itemIds, bookId = \"0\", format = \"text\") {\n    return requestEdge(\"/api/chapter/batch\", {\n      method: \"POST\",\n      body: { item_ids: itemIds, book_id: String(bookId), format },\n      timeout: 45000,\n    });\n  }\n\n  async function fetchScopedBookCss(cssMap, scope) {\n    if (!cssMap) return \"\";\n    const serialized = typeof cssMap === \"string\" ? cssMap : JSON.stringify(cssMap);\n    const cacheKey = `${scope}::${serialized}`;\n    if (cssCache.has(cacheKey)) return cssCache.get(cacheKey);\n    const css = await requestEdge(\"/api/book/css\", {\n      params: { css_map: serialized, scope },\n      responseType: \"text\",\n    });\n    cssCache.set(cacheKey, css);\n    return css;\n  }\n\n  // ========================== Base CSS & User Style ==========================\n\n  const BASE_CSS = `\n/* 净化广告、APP 推广与锁定标记 */\n.muyeicon-lock,\n.muye-to-fanqie,\n.reader-toolbar-item-download,\n.download-btn,\n.download-icon,\n.no-content,\n#dynamic-el,\n.fqe-hide {\n  display: none !important;\n}\n\n.fqe-comic-reader {\n  line-height: 0 !important;\n}\n.fqe-comic-img {\n  display: block;\n  width: 100% !important;\n  max-width: 100% !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  min-height: 240px;\n  background: rgba(148, 163, 184, 0.12);\n}\n.fqe-comic-img.fqe-loaded {\n  min-height: 0;\n  background: transparent;\n}\n\n.fqe-status-banner {\n  margin: 16px 0;\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-size: 14px;\n  line-height: 1.6;\n  background: rgba(255, 95, 0, 0.08);\n  border: 1px solid rgba(255, 95, 0, 0.25);\n  color: inherit;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.fqe-status-banner button {\n  padding: 5px 12px;\n  border-radius: 6px;\n  border: 1px solid #ff5f00;\n  background: #ff5f00;\n  color: #fff;\n  cursor: pointer;\n  font-size: 13px;\n}\n\n/* 脚注样式 */\n.fqe-footnote-ref {\n  display: inline-block;\n  margin: 0 0.15em;\n  padding: 0 0.28em;\n  font-size: 0.72em;\n  line-height: 1.4;\n  vertical-align: super;\n  color: #ff5f00;\n  cursor: pointer;\n  border-radius: 3px;\n  text-indent: 0;\n}\n.fqe-footnote-ref:hover {\n  background: rgba(255, 95, 0, 0.14);\n}\n.fqe-footnote {\n  margin-top: 2em;\n  padding-top: 1em;\n  border-top: 1px solid rgba(128, 128, 128, 0.28);\n  font-size: 0.9em;\n}\n.fqe-footnote-title {\n  margin-bottom: 0.5em;\n  font-weight: 600;\n  opacity: 0.7;\n  text-indent: 0;\n}\n.fqe-footnote-list {\n  margin: 0;\n  padding-left: 1.5em;\n  opacity: 0.85;\n}\n.fqe-footnote-list li {\n  margin-bottom: 0.4em;\n  text-indent: 0;\n  transition: background-color 0.25s ease;\n}\n.fqe-footnote-list li.fqe-footnote-active {\n  background: rgba(255, 95, 0, 0.18);\n  border-radius: 4px;\n}\n\n/* 详情页下载按钮 */\n.fqe-dl-entry {\n  position: absolute;\n  bottom: 0;\n  width: 150px;\n  height: 40px;\n  line-height: 40px;\n  padding: 0;\n  border-radius: 4px;\n  font-size: 16px;\n  text-align: center;\n  cursor: pointer;\n}\n\n/* Toast */\n.fqe-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 42px;\n  transform: translate(-50%, 12px);\n  opacity: 0;\n  pointer-events: none;\n  z-index: 2147483500;\n  max-width: 82vw;\n  padding: 10px 18px;\n  border-radius: 8px;\n  background: rgba(15, 23, 42, 0.92);\n  color: #f8fafc;\n  font-size: 13px;\n  line-height: 1.45;\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);\n  transition: opacity 0.2s ease, transform 0.2s ease;\n}\n.fqe-toast.fqe-toast-show {\n  opacity: 1;\n  transform: translate(-50%, 0);\n}\n\n/* 通用弹窗（设置 / 下载） */\n.fqe-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483400;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(15, 23, 42, 0.56);\n  backdrop-filter: blur(2px);\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n}\n.fqe-modal {\n  width: min(500px, 92vw);\n  max-height: 88vh;\n  overflow-y: auto;\n  background: #ffffff;\n  color: #1e293b;\n  border-radius: 12px;\n  padding: 20px 22px;\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);\n  font-size: 14px;\n  line-height: 1.55;\n}\n.fqe-modal.fqe-dark {\n  background: #1e293b;\n  color: #f1f5f9;\n  border: 1px solid #334155;\n}\n.fqe-modal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.24);\n}\n.fqe-modal-head h3 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.fqe-close-btn {\n  border: none;\n  background: transparent;\n  color: inherit;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  opacity: 0.7;\n}\n.fqe-close-btn:hover { opacity: 1; }\n.fqe-field {\n  margin-bottom: 12px;\n}\n.fqe-field label {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 4px;\n  opacity: 0.85;\n}\n.fqe-input, .fqe-select {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px 10px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 13px;\n}\n.fqe-grid-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.fqe-check-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n  font-size: 13px;\n  cursor: pointer;\n}\n.fqe-btn-row {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 16px;\n}\n.fqe-btn {\n  padding: 7px 14px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 13px;\n  cursor: pointer;\n}\n.fqe-btn:hover {\n  border-color: #ff5f00;\n  color: #ff5f00;\n}\n.fqe-btn-primary {\n  border-color: #ff5f00;\n  background: #ff5f00;\n  color: #ffffff;\n}\n.fqe-btn-primary:hover {\n  background: #ff7a29;\n  border-color: #ff7a29;\n  color: #ffffff;\n}\n.fqe-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.fqe-progress-track {\n  height: 8px;\n  border-radius: 999px;\n  background: rgba(148, 163, 184, 0.25);\n  overflow: hidden;\n  margin: 10px 0 6px;\n}\n.fqe-progress-fill {\n  height: 100%;\n  width: 0%;\n  background: #ff5f00;\n  transition: width 0.2s ease;\n}\n.fqe-meta-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  opacity: 0.78;\n}\n.fqe-diag-box {\n  margin-top: 10px;\n  padding: 10px;\n  border-radius: 6px;\n  background: rgba(15, 23, 42, 0.06);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.fqe-modal.fqe-dark .fqe-diag-box {\n  background: rgba(2, 6, 23, 0.55);\n}\n\n/* 听书悬浮条 */\n.fqe-audio-bar {\n  position: fixed;\n  right: 20px;\n  bottom: 20px;\n  z-index: 2147483350;\n  width: min(360px, 92vw);\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #1e293b;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  font-size: 13px;\n}\n.fqe-audio-bar.fqe-dark {\n  background: #1e293b;\n  color: #f1f5f9;\n  border-color: #334155;\n}\n.fqe-audio-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.fqe-audio-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 8px;\n}\n.fqe-audio-controls select {\n  flex: 1;\n  min-width: 0;\n  padding: 5px 8px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 12px;\n}\n.fqe-audio-bar audio {\n  width: 100%;\n  height: 36px;\n  margin-top: 8px;\n}\n.fqe-para-active {\n  background: rgba(255, 95, 0, 0.14) !important;\n  border-radius: 4px;\n  transition: background-color 0.2s ease;\n}\n`;\n\n  function isReaderDarkMode() {\n    return document.querySelector(\"div.muye-reader-dark\") !== null;\n  }\n\n  function applyUserStyle() {\n    let styleEl = document.getElementById(\"fqe-user-style\");\n    if (!styleEl && document.head) {\n      styleEl = document.createElement(\"style\");\n      styleEl.id = \"fqe-user-style\";\n      document.head.appendChild(styleEl);\n    }\n    if (!styleEl) return;\n    styleEl.textContent = settings.allowCopy\n      ? `#${READER_CONTAINER_ID}, .muye-reader-content { user-select: text !important; -webkit-user-select: text !important; }`\n      : \"\";\n  }\n\n  async function injectBaseStyles() {\n    while (!document.head && !document.body) {\n      await sleep(100);\n    }\n    if (typeof GM_addStyle === \"function\") {\n      GM_addStyle(BASE_CSS);\n    } else {\n      const st = document.createElement(\"style\");\n      st.textContent = BASE_CSS;\n      (document.head || document.documentElement).appendChild(st);\n    }\n    applyUserStyle();\n  }\n\n  // ========================== Web Font Cipher Decryption ==========================\n\n  // Map<fontId, Map<obfuscatedChar, plainChar>>\n  const fontCharCache = new Map();\n  const fontInflight = new Map();\n\n  function getFontMap(fontId) {\n    if (!fontCharCache.has(fontId)) {\n      fontCharCache.set(fontId, new Map());\n    }\n    return fontCharCache.get(fontId);\n  }\n\n  function detectFontId(element) {\n    if (window.location.pathname.startsWith(\"/search\")) return \"_search\";\n    for (const cls of element.classList) {\n      if (cls.startsWith(\"font-\")) {\n        const id = cls.slice(5);\n        if (SUPPORTED_FONT_CLASSES.includes(id)) return id;\n      }\n    }\n    return null;\n  }\n\n  function collectPrivateChars(text) {\n    const chars = new Set();\n    for (const ch of text) {\n      const cp = ch.codePointAt(0);\n      if (cp >= FONT_CODE_START && cp <= FONT_CODE_END) {\n        chars.add(ch);\n      }\n    }\n    return chars;\n  }\n\n  async function resolveFontChars(fontId, missingChars) {\n    if (missingChars.length === 0) return;\n    const map = getFontMap(fontId);\n    const toFetch = missingChars.filter((c) => !map.has(c));\n    if (toFetch.length === 0) return;\n\n    const batchKey = `${fontId}:${toFetch.join(\"\")}`;\n    if (fontInflight.has(batchKey)) {\n      return fontInflight.get(batchKey);\n    }\n\n    const p = (async () => {\n      try {\n        const input = toFetch.join(\"\");\n        const data = await requestEdge(\"/api/font/decrypt\", {\n          method: \"POST\",\n          body: { text: input, font_id: fontId },\n        });\n        const decoded = [...String(data?.decrypted || input)];\n        for (let i = 0; i < toFetch.length; i++) {\n          map.set(toFetch[i], decoded[i] || toFetch[i]);\n        }\n      } catch (err) {\n        console.warn(\"[fqe:font] 字体解密请求失败:\", err);\n      } finally {\n        fontInflight.delete(batchKey);\n      }\n    })();\n\n    fontInflight.set(batchKey, p);\n    return p;\n  }\n\n  async function decryptFontElement(element) {\n    if (!settings.decryptFont || !element || !element.isConnected) return;\n    const fontId = detectFontId(element);\n    if (!fontId) return;\n\n    const textNodes = [];\n    const missing = new Set();\n    const map = getFontMap(fontId);\n\n    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {\n      acceptNode(node) {\n        const owner = node.parentElement?.closest(FONT_SELECTOR);\n        return owner && owner !== element ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;\n      },\n    });\n\n    let node;\n    while ((node = walker.nextNode())) {\n      const val = node.nodeValue;\n      if (!val) continue;\n      const pua = collectPrivateChars(val);\n      if (pua.size === 0) continue;\n      textNodes.push(node);\n      for (const ch of pua) {\n        if (!map.has(ch)) missing.add(ch);\n      }\n    }\n\n    if (textNodes.length === 0) return;\n    if (missing.size > 0) {\n      await resolveFontChars(fontId, [...missing]);\n    }\n\n    for (const tn of textNodes) {\n      if (!tn.isConnected || !tn.nodeValue) continue;\n      let changed = false;\n      let out = \"\";\n      for (const ch of tn.nodeValue) {\n        const mapped = map.get(ch);\n        if (mapped && mapped !== ch) {\n          out += mapped;\n          changed = true;\n        } else {\n          out += ch;\n        }\n      }\n      if (changed) tn.nodeValue = out;\n    }\n  }\n\n  function scanAndDecryptFonts(root = document) {\n    if (!settings.decryptFont || !root) return;\n    if (root instanceof Element && root.matches(FONT_SELECTOR)) {\n      void decryptFontElement(root);\n    }\n    if (typeof root.querySelectorAll === \"function\") {\n      root.querySelectorAll(FONT_SELECTOR).forEach((el) => void decryptFontElement(el));\n    }\n  }\n\n  function initFontObserver() {\n    const observer = new MutationObserver((mutations) => {\n      if (!settings.decryptFont) return;\n      for (const m of mutations) {\n        if (m.type === \"characterData\") {\n          const host = m.target.parentElement?.closest(FONT_SELECTOR);\n          if (host) void decryptFontElement(host);\n          continue;\n        }\n        for (const added of m.addedNodes) {\n          if (added.nodeType === Node.ELEMENT_NODE) {\n            scanAndDecryptFonts(added);\n          }\n        }\n      }\n    });\n    const start = () => {\n      observer.observe(document.documentElement, {\n        childList: true,\n        subtree: true,\n        characterData: true,\n      });\n      scanAndDecryptFonts(document);\n    };\n    if (document.documentElement) start();\n    else document.addEventListener(\"DOMContentLoaded\", start, { once: true });\n  }\n\n  // ========================== Footnotes Helper ==========================\n\n  function processFootnotes(root) {\n    const notes = [];\n    root.querySelectorAll(\"[data-footnote], p.footnote, span.footnote\").forEach((el) => {\n      const text = (el.getAttribute(\"data-footnote\") || el.textContent || \"\").trim();\n      if (!text) return;\n      const idx = notes.push(text);\n      const ref = document.createElement(\"sup\");\n      ref.className = \"fqe-footnote-ref\";\n      ref.textContent = `[${idx}]`;\n      ref.dataset.noteIndex = String(idx - 1);\n      ref.title = text;\n      if (el.hasAttribute(\"data-footnote\")) {\n        el.removeAttribute(\"data-footnote\");\n        el.insertAdjacentElement(\"afterend\", ref);\n      } else {\n        el.replaceWith(ref);\n      }\n    });\n\n    if (notes.length === 0) return;\n    const section = document.createElement(\"section\");\n    section.className = \"fqe-footnote\";\n    const title = document.createElement(\"div\");\n    title.className = \"fqe-footnote-title\";\n    title.textContent = \"本章注释\";\n    const ol = document.createElement(\"ol\");\n    ol.className = \"fqe-footnote-list\";\n    notes.forEach((txt, i) => {\n      const li = document.createElement(\"li\");\n      li.id = `fqe-note-${i}`;\n      li.textContent = txt;\n      ol.appendChild(li);\n    });\n    section.appendChild(title);\n    section.appendChild(ol);\n    root.appendChild(section);\n  }\n\n  function bindFootnoteInteraction(container) {\n    container.addEventListener(\"click\", (e) => {\n      const ref = e.target.closest(\".fqe-footnote-ref\");\n      if (!ref) return;\n      const idx = ref.dataset.noteIndex;\n      const target = container.querySelector(`#fqe-note-${idx}`);\n      if (!target) return;\n      target.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\n      target.classList.add(\"fqe-footnote-active\");\n      setTimeout(() => target.classList.remove(\"fqe-footnote-active\"), 1800);\n    });\n  }\n\n  // ========================== Reader Page Unlocking ==========================\n\n  let latestItemId = \"\";\n  let currentBook = null;\n  let currentChapterData = null;\n\n  function isReaderPath(path = window.location.pathname) {\n    return /^\\/reader\\/\\d+/.test(path);\n  }\n\n  function getReaderItemId(path = window.location.pathname) {\n    const m = path.match(/^\\/reader\\/(\\d+)/);\n    return m ? m[1] : \"\";\n  }\n\n  function applyBookCssToDom(cssText) {\n    let styleEl = document.getElementById(BOOK_CSS_STYLE_ID);\n    if (!cssText) {\n      if (styleEl) styleEl.textContent = \"\";\n      return;\n    }\n    if (!styleEl) {\n      styleEl = document.createElement(\"style\");\n      styleEl.id = BOOK_CSS_STYLE_ID;\n      document.head.appendChild(styleEl);\n    }\n    styleEl.textContent = cssText;\n  }\n\n  function ensureReaderContainer(originContainer, isComic) {\n    let custom = document.getElementById(READER_CONTAINER_ID);\n    if (!custom) {\n      custom = originContainer.cloneNode(false);\n      custom.id = READER_CONTAINER_ID;\n      custom.classList.add(\"fqa\");\n      originContainer.insertAdjacentElement(\"beforebegin\", custom);\n    }\n    custom.classList.toggle(\"fqe-comic-reader\", isComic);\n    if (settings.allowCopy) custom.classList.remove(\"noselect\");\n    custom.innerHTML = \"\";\n    originContainer.classList.add(\"fqe-hide\");\n    return custom;\n  }\n\n  function updateCatalogDrawer(el, book) {\n    if (!el || !book?.book_id) return;\n    const countEl = el.querySelector(\".reader-catalog-operator-left\");\n    if (countEl && Array.isArray(book.chapter_list)) {\n      countEl.textContent = `目录・${book.chapter_list.length}`;\n    }\n    const cover = el.querySelector(\".reader-catalog-header-left > img\");\n    if (cover && !cover.src && (book.hd_cover_url || book.cover_url)) {\n      cover.src = book.hd_cover_url || book.cover_url;\n    }\n    const nameEl = el.querySelector(\".reader-catalog-book-name\");\n    if (nameEl && book.title && !nameEl.dataset.fqeBound) {\n      const cloned = nameEl.cloneNode(true);\n      cloned.dataset.fqeBound = \"1\";\n      const icon = cloned.querySelector(\"svg\");\n      cloned.textContent = book.title;\n      if (icon) cloned.appendChild(icon);\n      cloned.addEventListener(\"click\", () => {\n        window.open(`https://fanqienovel.com/page/${book.book_id}`, \"_blank\");\n      });\n      nameEl.replaceWith(cloned);\n    }\n    const authorEl = el.querySelector(\".reader-catalog-author\");\n    if (authorEl && !authorEl.textContent.trim() && book.author) {\n      authorEl.textContent = book.author;\n    }\n    const descEl = el.querySelector(\".reader-catalog-desc\");\n    const lastCh = book.chapter_list?.[book.chapter_list.length - 1];\n    if (descEl && lastCh) {\n      if (descEl.textContent.trim() === \"・更新\") {\n        descEl.textContent = `${lastCh.update_time.slice(0, 10)}・更新`;\n      }\n      descEl.title = `${lastCh.title}・${lastCh.update_time}`;\n    }\n  }\n\n  let catalogObserverStarted = false;\n  function watchCatalogDrawer() {\n    if (catalogObserverStarted) return;\n    catalogObserverStarted = true;\n    new MutationObserver(() => {\n      if (!isReaderPath() || !currentBook) return;\n      const el = document.querySelector(CATALOG_SELECTOR);\n      if (el && el.classList.contains(CATALOG_READY_CLASS)) {\n        updateCatalogDrawer(el, currentBook);\n      }\n    }).observe(document.documentElement, {\n      childList: true,\n      subtree: true,\n      attributes: true,\n      attributeFilter: [\"class\"],\n    });\n  }\n\n  function updateReaderMetadata(itemId, chapter, book) {\n    const title = chapter?.novel_data?.title || chapter?.title || \"\";\n    const titleEl = document.querySelector(\"h1.muye-reader-title\");\n    if (titleEl && title) {\n      titleEl.textContent = title;\n    }\n\n    const chItem = book?.chapter_list?.find((c) => String(c.item_id) === String(itemId));\n    if (chItem && book?.title) {\n      document.title = `${chItem.title} - ${book.title} - 番茄小说`;\n    }\n\n    const origSub = document.querySelector(\"div.muye-reader-subtitle:not(#fqe-subtitle)\");\n    if (!origSub || !chItem) return;\n\n    document.getElementById(\"fqe-subtitle\")?.remove();\n    const sub = origSub.cloneNode(false);\n    sub.id = \"fqe-subtitle\";\n    sub.classList.remove(\"fqe-hide\");\n    origSub.classList.add(\"fqe-hide\");\n\n    const pieces = [];\n    if (chItem.volume_title) pieces.push(chItem.volume_title);\n    const wordNum = chapter?.novel_data?.chapter_word_number || chItem.char_count;\n    if (wordNum) pieces.push(`本章字数：${wordNum}字`);\n    if (chItem.update_time) pieces.push(`更新时间：${chItem.update_time}`);\n\n    for (const text of pieces) {\n      const span = document.createElement(\"span\");\n      span.className = \"desc-item\";\n      span.textContent = text;\n      sub.appendChild(span);\n    }\n    origSub.insertAdjacentElement(\"afterend\", sub);\n  }\n\n  async function unlockCurrentChapter() {\n    if (!settings.unlockReader || !isReaderPath()) return;\n    const itemId = getReaderItemId();\n    if (!itemId) return;\n    latestItemId = itemId;\n\n    const originContainer = await waitForElement(\"div.muye-reader-content:not(.fqa)\", 10000);\n    if (!originContainer || latestItemId !== itemId) return;\n\n    const custom = ensureReaderContainer(originContainer, false);\n    custom.innerHTML = `<div class=\"fqe-status-banner\"><span>正在通过 EdgeOne 解锁章节正文...</span></div>`;\n\n    try {\n      const chapter = await fetchChapter(itemId, \"raw\");\n      if (latestItemId !== itemId) return;\n      currentChapterData = chapter;\n\n      if (chapter.content_type === \"comic\" && chapter.comic?.images?.length) {\n        const comicBox = ensureReaderContainer(originContainer, true);\n        for (const pic of chapter.comic.images) {\n          const img = document.createElement(\"img\");\n          img.className = \"fqe-comic-img\";\n          img.alt = `第 ${pic.index + 1} 页`;\n          img.loading = \"lazy\";\n          img.src = withImageAuth(pic.decrypted_url || pic.url);\n          img.addEventListener(\"load\", () => img.classList.add(\"fqe-loaded\"));\n          img.addEventListener(\"error\", () => {\n            img.alt = `第 ${pic.index + 1} 页加载失败（点击重试）`;\n            img.style.cursor = \"pointer\";\n            img.onclick = () => {\n              img.src = withImageAuth(pic.decrypted_url || pic.url) + `&_r=${Date.now()}`;\n            };\n          });\n          comicBox.appendChild(img);\n        }\n      } else if (typeof chapter.content === \"string\") {\n        if (settings.loadBookCss && chapter.novel_data?.css_map) {\n          fetchScopedBookCss(chapter.novel_data.css_map, `#${READER_CONTAINER_ID}`)\n            .then((css) => {\n              if (latestItemId === itemId) applyBookCssToDom(css);\n            })\n            .catch(() => {});\n        } else {\n          applyBookCssToDom(\"\");\n        }\n\n        const parser = new DOMParser();\n        const doc = parser.parseFromString(chapter.content, \"text/html\");\n        const body = doc.body;\n        body.querySelectorAll('link[rel=\"stylesheet\"], script').forEach((n) => n.remove());\n\n        const chapterTitle = chapter.novel_data?.title || document.querySelector(\"h1.muye-reader-title\")?.textContent?.trim() || \"\";\n        let article = body.querySelector(\"article\");\n        let contentRoot = article || body;\n\n        // 移除与标题重复的前导标题节点\n        const children = Array.from(contentRoot.children);\n        for (let i = 0; i < Math.min(2, children.length); i++) {\n          const t = (children[i].textContent || \"\").replace(/\\s+/g, \"\");\n          const normTitle = chapterTitle.replace(/\\s+/g, \"\");\n          if (normTitle && t && (t === normTitle || t.includes(normTitle))) {\n            children[i].remove();\n            break;\n          }\n        }\n\n        processFootnotes(contentRoot);\n        if (!article) {\n          article = document.createElement(\"article\");\n          article.innerHTML = contentRoot.innerHTML;\n          contentRoot = article;\n        }\n\n        const novelBox = ensureReaderContainer(originContainer, false);\n        novelBox.appendChild(contentRoot);\n        bindFootnoteInteraction(novelBox);\n      } else {\n        throw new Error(\"未获取到可渲染的正文内容\");\n      }\n\n      // 异步补全书籍与目录信息\n      const bookId =\n        chapter?.novel_data?.book_id ||\n        unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId ||\n        \"\";\n      if (bookId) {\n        if (!currentBook || String(currentBook.book_id) !== String(bookId)) {\n          currentBook = await fetchBookWithCatalog(bookId).catch(() => null);\n        }\n        if (latestItemId === itemId && currentBook) {\n          updateReaderMetadata(itemId, chapter, currentBook);\n          const drawer = document.querySelector(CATALOG_SELECTOR);\n          if (drawer?.classList.contains(CATALOG_READY_CLASS)) {\n            updateCatalogDrawer(drawer, currentBook);\n          }\n        }\n      }\n\n      // 如果听书面板处于打开状态，自动切章\n      if (audioState.open) {\n        void loadAudioChapter(itemId);\n      }\n    } catch (err) {\n      if (latestItemId !== itemId) return;\n      console.error(\"[fqe:reader] 解锁章节失败:\", err);\n      custom.innerHTML = \"\";\n      const banner = document.createElement(\"div\");\n      banner.className = \"fqe-status-banner\";\n      banner.innerHTML = `<span>EdgeOne 解锁失败：${escapeHtml(err.message || err)}</span>`;\n      const retryBtn = document.createElement(\"button\");\n      retryBtn.textContent = \"重试\";\n      retryBtn.addEventListener(\"click\", () => void unlockCurrentChapter());\n      const cfgBtn = document.createElement(\"button\");\n      cfgBtn.textContent = \"设置\";\n      cfgBtn.style.background = \"#475569\";\n      cfgBtn.style.borderColor = \"#475569\";\n      cfgBtn.addEventListener(\"click\", () => openSettingsModal());\n      const actions = document.createElement(\"div\");\n      actions.style.display = \"flex\";\n      actions.style.gap = \"8px\";\n      actions.appendChild(retryBtn);\n      actions.appendChild(cfgBtn);\n      banner.appendChild(actions);\n      custom.appendChild(banner);\n    }\n  }\n\n  function injectReaderToolbarButtons() {\n    if (!isReaderPath()) return;\n    const toolbar = document.querySelector(\"div.reader-toolbar > div\");\n    const sampleBtn = document.querySelector(\"div.reader-toolbar > div > div:nth-child(3)\");\n    if (!toolbar || !sampleBtn) return;\n\n    if (settings.enableAudiobook && !document.getElementById(\"fqe-toggle-audiobook\")) {\n      const btn = sampleBtn.cloneNode(true);\n      btn.id = \"fqe-toggle-audiobook\";\n      const icon = document.createElement(\"span\");\n      icon.textContent = \"听\";\n      icon.className = \"muyeicon-icon reader-toolbar-item-icon\";\n      icon.style.cssText = \"width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;\";\n      if (btn.firstChild) btn.firstChild.replaceWith(icon);\n      if (btn.lastChild) btn.lastChild.textContent = \"听书\";\n      btn.addEventListener(\"click\", () => void toggleAudioPanel());\n      toolbar.appendChild(btn);\n    }\n\n    if (!document.getElementById(\"fqe-open-settings\")) {\n      const btn = sampleBtn.cloneNode(true);\n      btn.id = \"fqe-open-settings\";\n      const icon = document.createElement(\"span\");\n      icon.textContent = \"⚙\";\n      icon.className = \"muyeicon-icon reader-toolbar-item-icon\";\n      icon.style.cssText = \"width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;\";\n      if (btn.firstChild) btn.firstChild.replaceWith(icon);\n      if (btn.lastChild) btn.lastChild.textContent = \"助手\";\n      btn.addEventListener(\"click\", () => openSettingsModal());\n      toolbar.appendChild(btn);\n    }\n  }\n\n  // ========================== Audiobook Floating Panel ==========================\n\n  const audioState = {\n    open: false,\n    tones: [],\n    toneId: \"\",\n    timepoints: [],\n    panel: null,\n    audioEl: null,\n    statusEl: null,\n    selectEl: null,\n  };\n\n  function clearParaHighlight() {\n    document.querySelectorAll(\".fqe-para-active\").forEach((el) => el.classList.remove(\"fqe-para-active\"));\n  }\n\n  function highlightParagraphByTime(ms) {\n    if (!audioState.timepoints.length) return;\n    const hit = audioState.timepoints.find((tp) => ms >= tp.startms && ms <= tp.endms);\n    if (!hit) return;\n    clearParaHighlight();\n    if (hit.is_title) {\n      document.querySelector(\"h1.muye-reader-title\")?.classList.add(\"fqe-para-active\");\n      return;\n    }\n    const paras = document.querySelectorAll(`#${READER_CONTAINER_ID} p`);\n    const target = paras[hit.startidx];\n    if (target) {\n      target.classList.add(\"fqe-para-active\");\n    }\n  }\n\n  function closeAudioPanel() {\n    audioState.open = false;\n    clearParaHighlight();\n    if (audioState.audioEl) {\n      audioState.audioEl.pause();\n      audioState.audioEl.src = \"\";\n    }\n    audioState.panel?.remove();\n    audioState.panel = null;\n  }\n\n  async function toggleAudioPanel() {\n    if (audioState.open) {\n      closeAudioPanel();\n      return;\n    }\n    const itemId = getReaderItemId();\n    if (!itemId) return;\n\n    audioState.open = true;\n    const panel = document.createElement(\"div\");\n    panel.className = `fqe-audio-bar${isReaderDarkMode() ? \" fqe-dark\" : \"\"}`;\n    panel.innerHTML = `\n      <div class=\"fqe-audio-head\">\n        <span>🎧 EdgeOne AI 听书</span>\n        <button type=\"button\" class=\"fqe-close-btn\" title=\"关闭\">×</button>\n      </div>\n      <div class=\"fqe-audio-status\" style=\"font-size:12px;opacity:0.8;\">正在加载音色与播放信息...</div>\n      <div class=\"fqe-audio-controls\">\n        <select class=\"fqe-tone-select\"><option value=\"\">加载音色中...</option></select>\n        <select class=\"fqe-rate-select\" style=\"flex:0 0 74px;\">\n          <option value=\"0.75\">0.75x</option>\n          <option value=\"1\" selected>1.0x</option>\n          <option value=\"1.25\">1.25x</option>\n          <option value=\"1.5\">1.5x</option>\n          <option value=\"2\">2.0x</option>\n        </select>\n      </div>\n      <audio controls preload=\"auto\"></audio>\n    `;\n    panel.querySelector(\".fqe-close-btn\").addEventListener(\"click\", closeAudioPanel);\n    const selectEl = panel.querySelector(\".fqe-tone-select\");\n    const rateEl = panel.querySelector(\".fqe-rate-select\");\n    const audioEl = panel.querySelector(\"audio\");\n    const statusEl = panel.querySelector(\".fqe-audio-status\");\n\n    selectEl.addEventListener(\"change\", () => {\n      audioState.toneId = selectEl.value;\n      void loadAudioChapter(getReaderItemId());\n    });\n    rateEl.addEventListener(\"change\", () => {\n      audioEl.playbackRate = Number(rateEl.value) || 1;\n    });\n    audioEl.addEventListener(\"timeupdate\", () => {\n      highlightParagraphByTime(audioEl.currentTime * 1000);\n    });\n\n    document.body.appendChild(panel);\n    audioState.panel = panel;\n    audioState.audioEl = audioEl;\n    audioState.statusEl = statusEl;\n    audioState.selectEl = selectEl;\n\n    await loadAudioChapter(itemId);\n  }\n\n  async function loadAudioChapter(itemId) {\n    if (!audioState.open || !itemId) return;\n    const statusEl = audioState.statusEl;\n    const selectEl = audioState.selectEl;\n    const audioEl = audioState.audioEl;\n    if (!statusEl || !selectEl || !audioEl) return;\n\n    try {\n      const bookId =\n        currentBook?.book_id ||\n        currentChapterData?.novel_data?.book_id ||\n        unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId ||\n        \"\";\n      if (bookId && audioState.tones.length === 0) {\n        const tones = await requestEdge(\"/api/audio/tones\", { params: { book_id: bookId } });\n        audioState.tones = Array.isArray(tones) ? tones : [];\n        selectEl.innerHTML = \"\";\n        if (audioState.tones.length === 0) {\n          selectEl.innerHTML = `<option value=\"1\">默认音色 (1)</option>`;\n          audioState.toneId = \"1\";\n        } else {\n          for (const t of audioState.tones) {\n            const opt = document.createElement(\"option\");\n            opt.value = String(t.id);\n            opt.textContent = t.name || `音色 ${t.id}`;\n            selectEl.appendChild(opt);\n          }\n          if (!audioState.toneId) audioState.toneId = String(audioState.tones[0].id);\n          selectEl.value = audioState.toneId;\n        }\n      }\n\n      const toneId = audioState.toneId || \"1\";\n      statusEl.textContent = \"正在获取播放流与时间轴...\";\n      const [playList, timepoints] = await Promise.all([\n        requestEdge(\"/api/audio/playinfo\", { params: { item_id: itemId, tone_id: toneId } }),\n        requestEdge(\"/api/audio/timepoint\", { params: { item_id: itemId, tone_id: toneId } }).catch(() => []),\n      ]);\n      audioState.timepoints = Array.isArray(timepoints) ? timepoints : [];\n\n      const item = Array.isArray(playList) ? playList[0] : null;\n      const srcUrl = item?.urls?.[0];\n      if (!srcUrl) {\n        statusEl.textContent = \"未获取到该章节的音频地址\";\n        return;\n      }\n\n      if (item.is_encrypt) {\n        statusEl.textContent = `该音色音频流为加密封装（已解密密钥: ${item.key ? item.key.slice(0, 8) + \"...\" : \"无\"}），浏览器原生播放器可能无法直接解码。`;\n      } else {\n        statusEl.textContent = `已就绪（时间轴段落：${audioState.timepoints.length}）`;\n      }\n      audioEl.src = srcUrl;\n      audioEl.play().catch(() => {});\n    } catch (err) {\n      statusEl.textContent = `听书加载失败：${err.message || err}`;\n    }\n  }\n\n  // ========================== Pure-JS ZIP (STORE) & EPUB Builder ==========================\n\n  const CRC32_TABLE = (() => {\n    const tbl = new Uint32Array(256);\n    for (let i = 0; i < 256; i++) {\n      let c = i;\n      for (let j = 0; j < 8; j++) {\n        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;\n      }\n      tbl[i] = c >>> 0;\n    }\n    return tbl;\n  })();\n\n  function crc32(bytes) {\n    let crc = 0xffffffff;\n    for (let i = 0; i < bytes.length; i++) {\n      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);\n    }\n    return (crc ^ 0xffffffff) >>> 0;\n  }\n\n  function buildZipStore(files) {\n    const enc = new TextEncoder();\n    const localParts = [];\n    const centralParts = [];\n    let offset = 0;\n\n    for (const file of files) {\n      const nameBytes = enc.encode(file.name);\n      const dataBytes = typeof file.content === \"string\" ? enc.encode(file.content) : new Uint8Array(file.content);\n      const sum = crc32(dataBytes);\n\n      const localHeader = new Uint8Array(30 + nameBytes.length);\n      const lv = new DataView(localHeader.buffer);\n      lv.setUint32(0, 0x04034b50, true);\n      lv.setUint16(4, 20, true);\n      lv.setUint16(6, 0x0800, true); // UTF-8\n      lv.setUint16(8, 0, true); // STORE\n      lv.setUint16(10, 0, true);\n      lv.setUint16(12, 0, true);\n      lv.setUint32(14, sum, true);\n      lv.setUint32(18, dataBytes.length, true);\n      lv.setUint32(22, dataBytes.length, true);\n      lv.setUint16(26, nameBytes.length, true);\n      lv.setUint16(28, 0, true);\n      localHeader.set(nameBytes, 30);\n\n      localParts.push(localHeader, dataBytes);\n\n      const centralHeader = new Uint8Array(46 + nameBytes.length);\n      const cv = new DataView(centralHeader.buffer);\n      cv.setUint32(0, 0x02014b50, true);\n      cv.setUint16(4, 20, true);\n      cv.setUint16(6, 20, true);\n      cv.setUint16(8, 0x0800, true);\n      cv.setUint16(10, 0, true);\n      cv.setUint16(12, 0, true);\n      cv.setUint16(14, 0, true);\n      cv.setUint32(16, sum, true);\n      cv.setUint32(20, dataBytes.length, true);\n      cv.setUint32(24, dataBytes.length, true);\n      cv.setUint16(28, nameBytes.length, true);\n      cv.setUint16(30, 0, true);\n      cv.setUint16(32, 0, true);\n      cv.setUint16(34, 0, true);\n      cv.setUint16(36, 0, true);\n      cv.setUint32(38, 0, true);\n      cv.setUint32(42, offset, true);\n      centralHeader.set(nameBytes, 46);\n\n      centralParts.push(centralHeader);\n      offset += localHeader.length + dataBytes.length;\n    }\n\n    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);\n    const eocd = new Uint8Array(22);\n    const ev = new DataView(eocd.buffer);\n    ev.setUint32(0, 0x06054b50, true);\n    ev.setUint16(4, 0, true);\n    ev.setUint16(6, 0, true);\n    ev.setUint16(8, files.length, true);\n    ev.setUint16(10, files.length, true);\n    ev.setUint32(12, centralSize, true);\n    ev.setUint32(16, offset, true);\n    ev.setUint16(20, 0, true);\n\n    return new Blob([...localParts, ...centralParts, eocd], { type: \"application/epub+zip\" });\n  }\n\n  function buildEpubBlob(book, chapters) {\n    const uid = `fqe-${book.book_id || Date.now()}`;\n    const title = escapeHtml(book.title || \"未命名书籍\");\n    const author = escapeHtml(book.author || \"未知作者\");\n    const desc = escapeHtml(book.summary || \"\");\n    const files = [\n      { name: \"mimetype\", content: \"application/epub+zip\" },\n      {\n        name: \"META-INF/container.xml\",\n        content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<container version=\"1.0\" xmlns=\"urn:oasis:names:tc:opendocument:xmlns:container\">\n  <rootfiles>\n    <rootfile full-path=\"OEBPS/content.opf\" media-type=\"application/oebps-package+xml\"/>\n  </rootfiles>\n</container>`,\n      },\n      {\n        name: \"OEBPS/style.css\",\n        content: `body { font-family: serif; line-height: 1.8; margin: 1.2em; }\nh1 { font-size: 1.35em; margin-bottom: 1em; }\np { text-indent: 2em; margin: 0.6em 0; }`,\n      },\n    ];\n\n    const manifestItems = [\n      `<item id=\"ncx\" href=\"toc.ncx\" media-type=\"application/x-dtbncx+xml\"/>`,\n      `<item id=\"nav\" href=\"nav.xhtml\" media-type=\"application/xhtml+xml\" properties=\"nav\"/>`,\n      `<item id=\"css\" href=\"style.css\" media-type=\"text/css\"/>`,\n    ];\n    const spineItems = [];\n    const navLis = [];\n    const ncxPoints = [];\n\n    chapters.forEach((ch, idx) => {\n      const id = `ch${idx + 1}`;\n      const href = `chapters/${id}.xhtml`;\n      const chTitle = escapeHtml(ch.title || `第${idx + 1}章`);\n      const paragraphs = String(ch.text || \"\")\n        .split(/\\n+/)\n        .map((p) => p.trim())\n        .filter(Boolean)\n        .map((p) => `<p>${escapeHtml(p)}</p>`)\n        .join(\"\\n\");\n\n      files.push({\n        name: `OEBPS/${href}`,\n        content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE html>\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\"/>\n  <title>${chTitle}</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"../style.css\"/>\n</head>\n<body>\n  <h1>${chTitle}</h1>\n  ${paragraphs || \"<p>（本章暂无内容）</p>\"}\n</body>\n</html>`,\n      });\n\n      manifestItems.push(`<item id=\"${id}\" href=\"${href}\" media-type=\"application/xhtml+xml\"/>`);\n      spineItems.push(`<itemref idref=\"${id}\"/>`);\n      navLis.push(`<li><a href=\"${href}\">${chTitle}</a></li>`);\n      ncxPoints.push(\n        `<navPoint id=\"nav-${idx + 1}\" playOrder=\"${idx + 1}\"><navLabel><text>${chTitle}</text></navLabel><content src=\"${href}\"/></navPoint>`\n      );\n    });\n\n    files.push({\n      name: \"OEBPS/nav.xhtml\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE html>\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:epub=\"http://www.idpf.org/2007/ops\" xml:lang=\"zh-CN\">\n<head><meta charset=\"UTF-8\"/><title>目录</title></head>\n<body>\n  <nav epub:type=\"toc\" id=\"toc\">\n    <h1>目录</h1>\n    <ol>${navLis.join(\"\\n\")}</ol>\n  </nav>\n</body>\n</html>`,\n    });\n\n    files.push({\n      name: \"OEBPS/toc.ncx\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ncx xmlns=\"http://www.daisy.org/z3986/2005/ncx/\" version=\"2005-1\">\n  <head>\n    <meta name=\"dtb:uid\" content=\"${uid}\"/>\n  </head>\n  <docTitle><text>${title}</text></docTitle>\n  <navMap>${ncxPoints.join(\"\\n\")}</navMap>\n</ncx>`,\n    });\n\n    files.push({\n      name: \"OEBPS/content.opf\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<package xmlns=\"http://www.idpf.org/2007/opf\" version=\"3.0\" unique-identifier=\"BookId\">\n  <metadata xmlns:dc=\"http://purl.org/dc/elements/1.1/\">\n    <dc:identifier id=\"BookId\">${uid}</dc:identifier>\n    <dc:title>${title}</dc:title>\n    <dc:creator>${author}</dc:creator>\n    <dc:language>zh-CN</dc:language>\n    <dc:description>${desc}</dc:description>\n    <meta property=\"dcterms:modified\">${new Date().toISOString().replace(/\\.\\d+Z$/, \"Z\")}</meta>\n  </metadata>\n  <manifest>\n    ${manifestItems.join(\"\\n    \")}\n  </manifest>\n  <spine toc=\"ncx\">\n    ${spineItems.join(\"\\n    \")}\n  </spine>\n</package>`,\n    });\n\n    return buildZipStore(files);\n  }\n\n  function buildTxtBlob(book, chapters) {\n    const header = [\n      `书名：${book.title || \"\"}`,\n      `作者：${book.author || \"\"}`,\n      book.categories?.length ? `分类：${book.categories.join(\" / \")}` : \"\",\n      book.status ? `状态：${book.status}` : \"\",\n      book.update_time ? `更新：${book.update_time}` : \"\",\n      book.summary ? `\\n简介：\\n${book.summary}` : \"\",\n      \"\\n\" + \"=\".repeat(36) + \"\\n\",\n    ]\n      .filter(Boolean)\n      .join(\"\\n\");\n\n    let lastVol = \"\";\n    const parts = [header];\n    for (const ch of chapters) {\n      if (ch.volume_title && ch.volume_title !== lastVol) {\n        lastVol = ch.volume_title;\n        parts.push(`\\n### ${lastVol} ###\\n`);\n      }\n      parts.push(`\\n${ch.title}\\n\\n${ch.text || \"（本章获取失败）\"}\\n`);\n    }\n    return new Blob([parts.join(\"\\n\")], { type: \"text/plain; charset=utf-8\" });\n  }\n\n  function triggerFileDownload(blob, filename) {\n    const url = URL.createObjectURL(blob);\n    const a = document.createElement(\"a\");\n    a.href = url;\n    a.download = filename;\n    document.body.appendChild(a);\n    a.click();\n    a.remove();\n    setTimeout(() => URL.revokeObjectURL(url), 5000);\n  }\n\n  // ========================== Book Page Download UI ==========================\n\n  function isBookPagePath(path = window.location.pathname) {\n    return /^\\/page\\/\\d+/.test(path);\n  }\n\n  function getBookPageId(path = window.location.pathname) {\n    const m = path.match(/^\\/page\\/(\\d+)/);\n    return m ? m[1] : \"\";\n  }\n\n  function openDownloadModal(bookId) {\n    let cancelled = false;\n    let running = false;\n\n    const mask = document.createElement(\"div\");\n    mask.className = \"fqe-mask\";\n    mask.innerHTML = `\n      <div class=\"fqe-modal${isReaderDarkMode() ? \" fqe-dark\" : \"\"}\">\n        <div class=\"fqe-modal-head\">\n          <h3>📥 下载本书（EdgeOne）</h3>\n          <button type=\"button\" class=\"fqe-close-btn\">×</button>\n        </div>\n        <div class=\"fqe-dl-info\" style=\"margin-bottom:12px;font-size:13px;opacity:0.85;\">正在拉取书籍与目录信息...</div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>导出格式</label>\n            <select class=\"fqe-select\" id=\"fqe-dl-format\">\n              <option value=\"txt\">TXT 纯文本</option>\n              <option value=\"epub\">EPUB 电子书</option>\n            </select>\n          </div>\n          <div class=\"fqe-field\">\n            <label>批次间隔（ms）</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-delay\" type=\"number\" min=\"200\" max=\"10000\" value=\"${settings.batchDelayMs}\"/>\n          </div>\n        </div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>起始章节（从 1 开始）</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-start\" type=\"number\" min=\"1\" value=\"1\"/>\n          </div>\n          <div class=\"fqe-field\">\n            <label>结束章节</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-end\" type=\"number\" min=\"1\" value=\"1\"/>\n          </div>\n        </div>\n        <div class=\"fqe-progress-track\"><div class=\"fqe-progress-fill\" id=\"fqe-dl-bar\"></div></div>\n        <div class=\"fqe-meta-row\">\n          <span id=\"fqe-dl-step\">等待开始</span>\n          <span id=\"fqe-dl-count\">0 / 0</span>\n        </div>\n        <div class=\"fqe-btn-row\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-dl-cancel\">关闭</button>\n          <button type=\"button\" class=\"fqe-btn fqe-btn-primary\" id=\"fqe-dl-start-btn\" disabled>开始下载</button>\n        </div>\n      </div>\n    `;\n    document.body.appendChild(mask);\n\n    const infoEl = mask.querySelector(\".fqe-dl-info\");\n    const fmtEl = mask.querySelector(\"#fqe-dl-format\");\n    const delayEl = mask.querySelector(\"#fqe-dl-delay\");\n    const startEl = mask.querySelector(\"#fqe-dl-start\");\n    const endEl = mask.querySelector(\"#fqe-dl-end\");\n    const barEl = mask.querySelector(\"#fqe-dl-bar\");\n    const stepEl = mask.querySelector(\"#fqe-dl-step\");\n    const countEl = mask.querySelector(\"#fqe-dl-count\");\n    const cancelBtn = mask.querySelector(\"#fqe-dl-cancel\");\n    const startBtn = mask.querySelector(\"#fqe-dl-start-btn\");\n\n    fmtEl.value = settings.downloadFormat === \"epub\" ? \"epub\" : \"txt\";\n\n    const close = () => {\n      cancelled = true;\n      mask.remove();\n    };\n    mask.querySelector(\".fqe-close-btn\").addEventListener(\"click\", close);\n    cancelBtn.addEventListener(\"click\", () => {\n      if (running) {\n        cancelled = true;\n        stepEl.textContent = \"正在取消...\";\n      } else {\n        close();\n      }\n    });\n\n    let book = null;\n    fetchBookWithCatalog(bookId)\n      .then((data) => {\n        book = data;\n        const total = book.chapter_list?.length || 0;\n        infoEl.textContent = `《${book.title}》 · ${book.author} · 共 ${total} 章（${book.status || \"未知\"}）`;\n        endEl.value = String(Math.max(1, total));\n        endEl.max = String(Math.max(1, total));\n        startEl.max = String(Math.max(1, total));\n        countEl.textContent = `0 / ${total}`;\n        startBtn.disabled = total === 0;\n      })\n      .catch((err) => {\n        infoEl.textContent = `加载目录失败：${err.message || err}`;\n      });\n\n    startBtn.addEventListener(\"click\", async () => {\n      if (!book || running) return;\n      const all = book.chapter_list || [];\n      const sIdx = clampInt(startEl.value, 1, all.length, 1) - 1;\n      const eIdx = clampInt(endEl.value, sIdx + 1, all.length, all.length);\n      const targetChapters = all.slice(sIdx, eIdx);\n      const format = fmtEl.value === \"epub\" ? \"epub\" : \"txt\";\n      const delayMs = clampInt(delayEl.value, 200, 10000, settings.batchDelayMs);\n      const batchSize = clampInt(settings.batchSize, 1, 30, 30);\n\n      running = true;\n      cancelled = false;\n      startBtn.disabled = true;\n      cancelBtn.textContent = \"取消下载\";\n\n      const results = [];\n      let done = 0;\n      let failed = 0;\n\n      for (let i = 0; i < targetChapters.length; i += batchSize) {\n        if (cancelled) break;\n        const slice = targetChapters.slice(i, i + batchSize);\n        stepEl.textContent = `正在拉取第 ${sIdx + i + 1} - ${sIdx + i + slice.length} 章...`;\n        try {\n          const map = await fetchChaptersBatch(\n            slice.map((c) => c.item_id),\n            book.book_id,\n            \"text\"\n          );\n          for (const ch of slice) {\n            const item = map?.[ch.item_id];\n            if (item && !item.error) {\n              if (item.content_type === \"comic\") {\n                const count = item.comic?.images?.length || 0;\n                results.push({ ...ch, text: `【本章为漫画章节（共 ${count} 页），请在阅读页查看】` });\n              } else {\n                const bodyText =\n                  typeof item.text === \"string\"\n                    ? item.text\n                    : typeof item.content === \"string\"\n                      ? item.content\n                      : \"\";\n                if (bodyText) {\n                  results.push({ ...ch, text: bodyText });\n                } else {\n                  failed++;\n                  results.push({ ...ch, text: \"【本章下载失败：内容为空】\" });\n                }\n              }\n            } else {\n              failed++;\n              results.push({ ...ch, text: `【本章下载失败：${item?.error || \"无内容\"}】` });\n            }\n          }\n        } catch (err) {\n          failed += slice.length;\n          for (const ch of slice) {\n            results.push({ ...ch, text: `【批次请求失败：${err.message || err}】` });\n          }\n        }\n        done += slice.length;\n        const pct = Math.round((done / targetChapters.length) * 100);\n        barEl.style.width = `${pct}%`;\n        countEl.textContent = `${done} / ${targetChapters.length}${failed ? ` (失败 ${failed})` : \"\"}`;\n\n        if (i + batchSize < targetChapters.length && !cancelled) {\n          await sleep(delayMs);\n        }\n      }\n\n      running = false;\n      cancelBtn.textContent = \"关闭\";\n      startBtn.disabled = false;\n\n      if (cancelled) {\n        stepEl.textContent = \"已取消下载\";\n        return;\n      }\n\n      stepEl.textContent = `正在生成 ${format.toUpperCase()} 文件...`;\n      const baseName = sanitizeFilename(`${book.title}-${book.author}`);\n      const blob = format === \"epub\" ? buildEpubBlob(book, results) : buildTxtBlob(book, results);\n      triggerFileDownload(blob, `${baseName}.${format}`);\n      stepEl.textContent = `下载完成！共 ${results.length} 章${failed ? `（其中 ${failed} 章失败）` : \"\"}`;\n      showToast(`《${book.title}》${format.toUpperCase()} 已开始保存`);\n    });\n  }\n\n  let pageBtnObserver = null;\n\n  function placeDownloadButton(btn, anchors) {\n    let right = 0;\n    for (const el of anchors) {\n      if (el === btn) continue;\n      right = Math.max(right, el.offsetLeft + el.offsetWidth);\n    }\n    btn.style.position = \"absolute\";\n    btn.style.bottom = \"0\";\n    btn.style.left = `${right + 10}px`;\n  }\n\n  function injectBookPageDownloadButton(bookId) {\n    if (!settings.enableDownload || !isBookPagePath()) return;\n    const anchors = Array.from(document.querySelectorAll(PAGE_ANCHOR_SELECTOR));\n    if (anchors.length === 0) return;\n\n    const existing = document.querySelector(\".fqe-dl-entry\");\n    if (existing) {\n      placeDownloadButton(existing, anchors);\n      return;\n    }\n\n    const anchor = anchors[anchors.length - 1];\n    if (!anchor.parentElement) return;\n    const btn = document.createElement(\"button\");\n    btn.type = \"button\";\n    const inherited = Array.from(anchor.classList).filter((c) => c !== \"add-bookshelf-btn\" && c !== \"info-btn\");\n    btn.className = [...inherited, \"fqe-dl-entry\"].join(\" \");\n    btn.innerHTML = `<span>下载</span>`;\n    btn.addEventListener(\"click\", (e) => {\n      e.preventDefault();\n      e.stopPropagation();\n      openDownloadModal(bookId);\n    });\n    anchor.insertAdjacentElement(\"afterend\", btn);\n    placeDownloadButton(btn, anchors);\n  }\n\n  function teardownBookPageDownloadButton() {\n    pageBtnObserver?.disconnect();\n    pageBtnObserver = null;\n    document.querySelectorAll(\".fqe-dl-entry\").forEach((el) => el.remove());\n  }\n\n  async function initBookPageHook() {\n    teardownBookPageDownloadButton();\n    if (!settings.enableDownload || !isBookPagePath()) return;\n    const bookId = getBookPageId();\n    if (!bookId) return;\n    const pathSnapshot = window.location.pathname;\n    await waitForElement(PAGE_ANCHOR_SELECTOR, 8000);\n    if (window.location.pathname !== pathSnapshot) return;\n    injectBookPageDownloadButton(bookId);\n    pageBtnObserver = new MutationObserver(() => {\n      if (window.location.pathname !== pathSnapshot) return;\n      injectBookPageDownloadButton(bookId);\n    });\n    pageBtnObserver.observe(document.body, { childList: true, subtree: true });\n  }\n\n  // ========================== Settings & Diagnostics Modal ==========================\n\n  function openSettingsModal() {\n    document.getElementById(\"fqe-settings-mask\")?.remove();\n    const mask = document.createElement(\"div\");\n    mask.id = \"fqe-settings-mask\";\n    mask.className = \"fqe-mask\";\n    mask.innerHTML = `\n      <div class=\"fqe-modal${isReaderDarkMode() ? \" fqe-dark\" : \"\"}\">\n        <div class=\"fqe-modal-head\">\n          <h3>🍅 番茄小说助手 (EdgeOne 版 v${SCRIPT_VERSION})</h3>\n          <button type=\"button\" class=\"fqe-close-btn\">×</button>\n        </div>\n        <div class=\"fqe-field\">\n          <label>EdgeOne 服务地址</label>\n          <input class=\"fqe-input\" id=\"fqe-cfg-base\" value=\"${escapeHtml(settings.apiBase)}\" placeholder=\"https://fq.smallyoung.cn\"/>\n        </div>\n        <div class=\"fqe-field\">\n          <label>API Key（可选，仅在后端配置了 FQ_API_KEY 时填写）</label>\n          <input class=\"fqe-input\" id=\"fqe-cfg-key\" type=\"password\" value=\"${escapeHtml(settings.apiKey)}\" placeholder=\"留空表示公开访问\"/>\n        </div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>默认下载格式</label>\n            <select class=\"fqe-select\" id=\"fqe-cfg-fmt\">\n              <option value=\"txt\" ${settings.downloadFormat === \"txt\" ? \"selected\" : \"\"}>TXT 纯文本</option>\n              <option value=\"epub\" ${settings.downloadFormat === \"epub\" ? \"selected\" : \"\"}>EPUB 电子书</option>\n            </select>\n          </div>\n          <div class=\"fqe-field\">\n            <label>批量下载间隔（ms）</label>\n            <input class=\"fqe-input\" id=\"fqe-cfg-delay\" type=\"number\" min=\"200\" max=\"10000\" value=\"${settings.batchDelayMs}\"/>\n          </div>\n        </div>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-unlock\" ${settings.unlockReader ? \"checked\" : \"\"}/> 阅读页自动解锁小说与漫画章节</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-font\" ${settings.decryptFont ? \"checked\" : \"\"}/> 自动解密番茄网页版自定义字体混淆</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-copy\" ${settings.allowCopy ? \"checked\" : \"\"}/> 允许选中并复制阅读页正文</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-css\" ${settings.loadBookCss ? \"checked\" : \"\"}/> 加载并隔离书籍原版排版 CSS</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-dl\" ${settings.enableDownload ? \"checked\" : \"\"}/> 书籍详情页注入一键下载按钮</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-audio\" ${settings.enableAudiobook ? \"checked\" : \"\"}/> 阅读页工具栏注入 AI 听书按钮</label>\n\n        <div class=\"fqe-btn-row\" style=\"justify-content:flex-start;\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-health\">检测服务连通性</button>\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-refresh-dev\">重置后端设备</button>\n        </div>\n        <div class=\"fqe-diag-box\" id=\"fqe-diag-out\" style=\"display:none;\"></div>\n\n        <div class=\"fqe-btn-row\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-cancel\">关闭</button>\n          <button type=\"button\" class=\"fqe-btn fqe-btn-primary\" id=\"fqe-btn-save\">保存设置</button>\n        </div>\n      </div>\n    `;\n    document.body.appendChild(mask);\n\n    const close = () => mask.remove();\n    const diagEl = mask.querySelector(\"#fqe-diag-out\");\n    const showDiag = (text) => {\n      diagEl.style.display = \"block\";\n      diagEl.textContent = text;\n    };\n\n    const collectForm = () => ({\n      apiBase: mask.querySelector(\"#fqe-cfg-base\").value,\n      apiKey: mask.querySelector(\"#fqe-cfg-key\").value.trim(),\n      downloadFormat: mask.querySelector(\"#fqe-cfg-fmt\").value,\n      batchDelayMs: mask.querySelector(\"#fqe-cfg-delay\").value,\n      unlockReader: mask.querySelector(\"#fqe-cfg-unlock\").checked,\n      decryptFont: mask.querySelector(\"#fqe-cfg-font\").checked,\n      allowCopy: mask.querySelector(\"#fqe-cfg-copy\").checked,\n      loadBookCss: mask.querySelector(\"#fqe-cfg-css\").checked,\n      enableDownload: mask.querySelector(\"#fqe-cfg-dl\").checked,\n      enableAudiobook: mask.querySelector(\"#fqe-cfg-audio\").checked,\n    });\n\n    mask.querySelector(\".fqe-close-btn\").addEventListener(\"click\", close);\n    mask.querySelector(\"#fqe-btn-cancel\").addEventListener(\"click\", close);\n    mask.addEventListener(\"click\", (e) => {\n      if (e.target === mask) close();\n    });\n\n    mask.querySelector(\"#fqe-btn-save\").addEventListener(\"click\", () => {\n      saveSettings(collectForm());\n      showToast(\"设置已保存\");\n      close();\n      if (isReaderPath()) void unlockCurrentChapter();\n      if (isBookPagePath()) void initBookPageHook();\n    });\n\n    mask.querySelector(\"#fqe-btn-health\").addEventListener(\"click\", async () => {\n      saveSettings(collectForm());\n      showDiag(\"正在检测 EdgeOne 服务状态...\");\n      try {\n        const [health, dev] = await Promise.all([\n          requestEdge(\"/api/health\"),\n          requestEdge(\"/api/device/info\", { params: { init: 1 } }).catch(() => null),\n        ]);\n        const d = dev || health.device || {};\n        showDiag(\n          [\n            `服务状态: ${health.status || \"ok\"}`,\n            `服务地址: ${settings.apiBase}`,\n            `设备 ID : ${d.device_id || d.device_id_masked || \"未初始化\"}`,\n            `设备机型: ${d.device_brand || \"\"} ${d.device_type || \"-\"}`.trim(),\n            `密钥版本: ${d.keyver ?? \"-\"} (has_key=${Boolean(d.has_key)})`,\n            `KV 存储 : ${d.kv_enabled ? \"已启用\" : \"内存模式\"}`,\n          ].join(\"\\n\")\n        );\n      } catch (err) {\n        showDiag(`检测失败：${err.message || err}`);\n      }\n    });\n\n    mask.querySelector(\"#fqe-btn-refresh-dev\").addEventListener(\"click\", async () => {\n      saveSettings(collectForm());\n      showDiag(\"正在请求后端重新注册虚拟设备...\");\n      try {\n        const dev = await requestEdge(\"/api/device/refresh\", { method: \"POST\" });\n        showDiag(\n          [\n            `刷新成功 ✅`,\n            `新设备ID: ${dev.device_id || \"-\"}`,\n            `新机型  : ${dev.device_brand || \"\"} ${dev.device_type || \"-\"}`.trim(),\n            `密钥版本: ${dev.keyver ?? \"-\"}`,\n          ].join(\"\\n\")\n        );\n      } catch (err) {\n        showDiag(`刷新失败：${err.message || err}`);\n      }\n    });\n  }\n\n  // ========================== SPA Navigation & Lifecycle ==========================\n\n  let lastPath = \"\";\n\n  async function onRouteReady() {\n    const path = window.location.pathname;\n    if (path === lastPath) return;\n    lastPath = path;\n\n    if (!isReaderPath(path) && audioState.open) {\n      closeAudioPanel();\n    }\n\n    if (isReaderPath(path)) {\n      watchCatalogDrawer();\n      void unlockCurrentChapter();\n      void waitForElement(\"div.reader-toolbar\", 8000)\n        .then(() => {\n          if (isReaderPath()) injectReaderToolbarButtons();\n        })\n        .catch(() => {});\n    }\n\n    if (isBookPagePath(path)) {\n      void initBookPageHook();\n    } else {\n      teardownBookPageDownloadButton();\n    }\n\n    scanAndDecryptFonts(document);\n  }\n\n  function hookHistoryNavigation() {\n    const win = typeof unsafeWindow !== \"undefined\" ? unsafeWindow : window;\n    for (const method of [\"pushState\", \"replaceState\"]) {\n      const orig = win.history[method];\n      if (typeof orig !== \"function\") continue;\n      win.history[method] = function (...args) {\n        const ret = orig.apply(this, args);\n        setTimeout(() => void onRouteReady(), 60);\n        return ret;\n      };\n    }\n    win.addEventListener(\"popstate\", () => setTimeout(() => void onRouteReady(), 60));\n  }\n\n  function registerMenu() {\n    if (typeof GM_registerMenuCommand !== \"function\") return;\n    GM_registerMenuCommand(\"⚙ 打开 EdgeOne 助手设置\", () => openSettingsModal());\n    GM_registerMenuCommand(\"🔄 重新解锁当前章节\", () => {\n      if (isReaderPath()) void unlockCurrentChapter();\n      else showToast(\"当前不在阅读页\");\n    });\n    GM_registerMenuCommand(\"📥 下载当前书籍\", () => {\n      const bookId = isBookPagePath() ? getBookPageId() : currentBook?.book_id || \"\";\n      if (bookId) openDownloadModal(bookId);\n      else showToast(\"请先进入书籍详情页或阅读页\");\n    });\n  }\n\n  async function bootstrap() {\n    hookHistoryNavigation();\n    initFontObserver();\n    registerMenu();\n    await injectBaseStyles();\n\n    const startRoute = () => void onRouteReady();\n    if (document.readyState === \"loading\") {\n      document.addEventListener(\"DOMContentLoaded\", startRoute, { once: true });\n    } else {\n      startRoute();\n    }\n  }\n\n  void bootstrap();\n})();\n";

function normalizeOrigin(origin) {
  const clean = String(origin || DEFAULT_ORIGIN).trim().replace(/\/+$/, "");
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
function buildLegadoSource(origin = DEFAULT_ORIGIN, apiKey = "") {
  const cleanOrigin = normalizeOrigin(origin);
  const sources = replaceOriginDeep(JSON.parse(LEGADO_TEMPLATE_JSON), cleanOrigin);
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
          `var opt = JSON.stringify({ method: 'POST', headers: { 'X-API-Key': ${JSON.stringify(key)} } });`
        );
      }
    }
  }
  return sources;
}
function buildUserscript(origin = DEFAULT_ORIGIN, apiKey = "") {
  const cleanOrigin = normalizeOrigin(origin);
  let hostname = "fq.smallyoung.cn";
  try {
    hostname = new URL(cleanOrigin).hostname || hostname;
  } catch {
    // fallback
  }

  let script = USERSCRIPT_TEMPLATE.split(DEFAULT_ORIGIN).join(cleanOrigin);
  script = script.replace(
    /^(\/\/\s*@connect\s+)fq\.smallyoung\.cn$/m,
    `$1${hostname}`
  );

  const key = String(apiKey || "").trim();
  if (key) {
    script = script.replace(
      /^(\s*apiKey:\s*)""(,?)$/m,
      `$1${JSON.stringify(key)}$2`
    );
  }
  return script;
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
      { method: "GET", path: "/api/category/list", params: "gender=1|0|2|all, source=app|web, raw", description: "统一分类列表（默认 App 端，兼容 Web 端）" },
      { method: "GET", path: "/api/category/books", params: "category_id, gender, source=app|web|auto, status, word_count, sort, page, limit, offset, raw", description: "统一分类书单（默认 App 端，兼容 Web 端并统一筛选参数与返回结构）" },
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
      { method: "GET", path: "/api/legado.json", aliases: ["/api/client/legado"], params: "api_key(可选), download=0|1", description: "获取适配当前域名的 Legado（阅读）书源 JSON" },
      { method: "GET", path: "/api/fqweb-edge-helper.user.js", aliases: ["/api/client/userscript.user.js"], params: "api_key(可选)", description: "点击直接安装到油猴（Tampermonkey）的番茄小说助手脚本" },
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

  // Public Client Distribution Endpoints (Legado Book Source & Tampermonkey Userscript)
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
      const selectedItems = q("selected_items");

      const data = await client.search({ query, passback, selectedItems, tabType, raw: isRaw });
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
      const source = q("source", "app");
      const data = await client.getCategoryList({ gender, source, raw: isRaw });
      return isRaw ? jsonResponse(data) : ok(data, { "Cache-Control": "public, max-age=1800" });
    }

    // 2c. Unified Category Books / Discovery (App primary, Web compatible)
    if (path === "/api/category/books") {
      const categoryId = q("category_id") || q("categoryId");
      if (!categoryId) return fail("缺少必填参数 category_id", 400);
      const gender = q("gender", "1");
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

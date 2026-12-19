// FQWeb EdgeOne Console Edge Function (Standalone Single-File Bundle)
// Auto-generated from src/*.js and public/index.html by scripts/build-standalone.mjs
// Deploy directly in Tencent Cloud EdgeOne -> Edge Functions (边缘函数)
// Optional bindings/globals:
//   - FQ_KV: EdgeOne KV Namespace (recommended for device & key caching)
//   - FQ_API_KEY: Optional API key for request authentication
//   - FQ_DEVICE_ID / FQ_INSTALL_ID / FQ_DEVICE_TYPE: Optional manual device config

(() => {
  "use strict";

  const __FQ_HOMEPAGE_HTML__ = "<!DOCTYPE html>\r\n<html lang=\"zh-CN\">\r\n<head>\r\n  <meta charset=\"UTF-8\" />\r\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\r\n  <title>FQWeb EdgeOne 控制台 · 设备指纹监控与全接口测试</title>\r\n  <style>\r\n    :root {\r\n      --bg: #0b1120;\r\n      --surface: #111827;\r\n      --card: #1e293b;\r\n      --card-soft: #162032;\r\n      --border: #334155;\r\n      --border-soft: rgba(148, 163, 184, 0.16);\r\n      --text: #f1f5f9;\r\n      --muted: #94a3b8;\r\n      --accent: #ff5f00;\r\n      --accent-hover: #ff7a29;\r\n      --blue: #3b82f6;\r\n      --ok: #22c55e;\r\n      --ok-bg: rgba(34, 197, 94, 0.14);\r\n      --err: #ef4444;\r\n      --err-bg: rgba(239, 68, 68, 0.14);\r\n      --warn: #f59e0b;\r\n      --warn-bg: rgba(245, 158, 11, 0.14);\r\n      --code-bg: #090e1a;\r\n      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\r\n    }\r\n    * { box-sizing: border-box; }\r\n    body {\r\n      margin: 0;\r\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\r\n      background: radial-gradient(circle at top right, rgba(255, 95, 0, 0.08), transparent 36%), var(--bg);\r\n      color: var(--text);\r\n      line-height: 1.55;\r\n    }\r\n    .wrap {\r\n      max-width: 1200px;\r\n      margin: 0 auto;\r\n      padding: 24px 20px 64px;\r\n    }\r\n\r\n    /* Header */\r\n    header {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      gap: 16px;\r\n      margin-bottom: 22px;\r\n      padding-bottom: 18px;\r\n      border-bottom: 1px solid var(--border);\r\n    }\r\n    .brand {\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 4px;\r\n    }\r\n    h1 {\r\n      margin: 0;\r\n      font-size: 22px;\r\n      display: flex;\r\n      align-items: center;\r\n      flex-wrap: wrap;\r\n      gap: 10px;\r\n    }\r\n    .pill {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: 6px;\r\n      font-size: 12px;\r\n      font-weight: 600;\r\n      padding: 2px 10px;\r\n      border-radius: 999px;\r\n      border: 1px solid var(--border);\r\n      background: var(--card);\r\n      color: var(--muted);\r\n    }\r\n    .pill.orange {\r\n      background: rgba(255, 95, 0, 0.16);\r\n      color: #ff944d;\r\n      border-color: rgba(255, 95, 0, 0.35);\r\n    }\r\n    .pill.ok {\r\n      background: var(--ok-bg);\r\n      color: #4ade80;\r\n      border-color: rgba(34, 197, 94, 0.35);\r\n    }\r\n    .pill.err {\r\n      background: var(--err-bg);\r\n      color: #f87171;\r\n      border-color: rgba(239, 68, 68, 0.35);\r\n    }\r\n    .pill.warn {\r\n      background: var(--warn-bg);\r\n      color: #fbbf24;\r\n      border-color: rgba(245, 158, 11, 0.35);\r\n    }\r\n    .dot {\r\n      width: 7px;\r\n      height: 7px;\r\n      border-radius: 50%;\r\n      background: currentColor;\r\n      display: inline-block;\r\n    }\r\n    .sub { color: var(--muted); font-size: 13px; }\r\n    .header-right {\r\n      display: flex;\r\n      align-items: flex-end;\r\n      gap: 10px;\r\n      flex-wrap: wrap;\r\n    }\r\n\r\n    /* Buttons & Inputs */\r\n    label {\r\n      display: block;\r\n      font-size: 12px;\r\n      color: var(--muted);\r\n      margin-bottom: 4px;\r\n    }\r\n    input, select, textarea {\r\n      width: 100%;\r\n      padding: 8px 11px;\r\n      border-radius: 8px;\r\n      border: 1px solid var(--border);\r\n      background: var(--code-bg);\r\n      color: var(--text);\r\n      font-size: 13px;\r\n      outline: none;\r\n      transition: border-color 0.15s;\r\n    }\r\n    input:focus, select:focus, textarea:focus {\r\n      border-color: var(--accent);\r\n    }\r\n    .btn {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      gap: 6px;\r\n      padding: 8px 14px;\r\n      border-radius: 8px;\r\n      border: 1px solid transparent;\r\n      font-size: 13px;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n      white-space: nowrap;\r\n      transition: background 0.15s, border-color 0.15s, opacity 0.15s;\r\n    }\r\n    .btn:disabled { opacity: 0.55; cursor: not-allowed; }\r\n    .btn-primary {\r\n      background: var(--accent);\r\n      color: #fff;\r\n    }\r\n    .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }\r\n    .btn-secondary {\r\n      background: var(--card-soft);\r\n      border-color: var(--border);\r\n      color: var(--text);\r\n    }\r\n    .btn-secondary:hover:not(:disabled) { border-color: #64748b; background: #1e293b; }\r\n    .btn-danger {\r\n      background: rgba(239, 68, 68, 0.16);\r\n      border-color: rgba(239, 68, 68, 0.45);\r\n      color: #fca5a5;\r\n    }\r\n    .btn-danger:hover:not(:disabled) {\r\n      background: rgba(239, 68, 68, 0.28);\r\n      color: #fff;\r\n    }\r\n    .btn-sm {\r\n      padding: 5px 10px;\r\n      font-size: 12px;\r\n      border-radius: 6px;\r\n    }\r\n\r\n    /* Cards */\r\n    .card {\r\n      background: var(--card);\r\n      border: 1px solid var(--border);\r\n      border-radius: 14px;\r\n      padding: 18px 20px;\r\n      margin-bottom: 20px;\r\n    }\r\n    .card-head {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      gap: 12px;\r\n      margin-bottom: 16px;\r\n    }\r\n    .card-title {\r\n      margin: 0;\r\n      font-size: 16px;\r\n      font-weight: 700;\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 8px;\r\n    }\r\n    .btn-group {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      gap: 8px;\r\n    }\r\n\r\n    /* Device Summary Grid */\r\n    .kpi-grid {\r\n      display: grid;\r\n      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));\r\n      gap: 10px;\r\n      margin-bottom: 14px;\r\n    }\r\n    .kpi {\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 10px;\r\n      padding: 10px 12px;\r\n    }\r\n    .kpi-label {\r\n      font-size: 11px;\r\n      color: var(--muted);\r\n      margin-bottom: 3px;\r\n    }\r\n    .kpi-val {\r\n      font-size: 13px;\r\n      font-weight: 600;\r\n      font-family: var(--mono);\r\n      word-break: break-all;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      gap: 6px;\r\n    }\r\n    .copy-mini {\r\n      background: transparent;\r\n      border: 1px solid var(--border);\r\n      color: var(--muted);\r\n      border-radius: 4px;\r\n      padding: 1px 5px;\r\n      font-size: 11px;\r\n      cursor: pointer;\r\n    }\r\n    .copy-mini:hover { color: var(--text); border-color: var(--accent); }\r\n\r\n    /* Fingerprint Box */\r\n    .fp-section {\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 10px;\r\n      padding: 12px 14px;\r\n    }\r\n    .fp-head {\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      margin-bottom: 10px;\r\n      font-size: 13px;\r\n      font-weight: 600;\r\n      color: #cbd5e1;\r\n    }\r\n    .fp-grid {\r\n      display: grid;\r\n      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\r\n      gap: 8px 14px;\r\n    }\r\n    .fp-item {\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 2px;\r\n      padding: 6px 8px;\r\n      border-radius: 6px;\r\n      background: rgba(30, 41, 59, 0.45);\r\n    }\r\n    .fp-k {\r\n      font-size: 11px;\r\n      color: var(--muted);\r\n    }\r\n    .fp-v {\r\n      font-size: 12px;\r\n      font-family: var(--mono);\r\n      color: #e2e8f0;\r\n      word-break: break-all;\r\n    }\r\n\r\n    /* Tabs */\r\n    .tabs {\r\n      display: flex;\r\n      gap: 8px;\r\n      margin-bottom: 16px;\r\n      border-bottom: 1px solid var(--border);\r\n      padding-bottom: 10px;\r\n    }\r\n    .tab-btn {\r\n      background: transparent;\r\n      border: 1px solid transparent;\r\n      color: var(--muted);\r\n      padding: 8px 16px;\r\n      border-radius: 8px;\r\n      font-size: 14px;\r\n      font-weight: 600;\r\n      cursor: pointer;\r\n    }\r\n    .tab-btn:hover { color: var(--text); background: rgba(148, 163, 184, 0.08); }\r\n    .tab-btn.active {\r\n      background: rgba(255, 95, 0, 0.14);\r\n      border-color: rgba(255, 95, 0, 0.4);\r\n      color: #ff944d;\r\n    }\r\n    .tab-pane { display: none; }\r\n    .tab-pane.active { display: block; }\r\n\r\n    /* Test Config Bar */\r\n    .config-grid {\r\n      display: grid;\r\n      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\r\n      gap: 10px;\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 10px;\r\n      padding: 12px;\r\n      margin-bottom: 14px;\r\n    }\r\n\r\n    /* Progress & Summary */\r\n    .summary-bar {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      gap: 12px;\r\n      padding: 10px 14px;\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 10px;\r\n      margin-bottom: 12px;\r\n      font-size: 13px;\r\n    }\r\n    .stats {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      gap: 14px;\r\n      align-items: center;\r\n    }\r\n    .stat-ok { color: #4ade80; font-weight: 700; }\r\n    .stat-err { color: #f87171; font-weight: 700; }\r\n    .stat-skip { color: #fbbf24; font-weight: 700; }\r\n    .progress-track {\r\n      width: 100%;\r\n      height: 6px;\r\n      background: rgba(148, 163, 184, 0.14);\r\n      border-radius: 999px;\r\n      overflow: hidden;\r\n      margin-bottom: 14px;\r\n    }\r\n    .progress-fill {\r\n      height: 100%;\r\n      width: 0%;\r\n      background: linear-gradient(90deg, var(--accent), #22c55e);\r\n      transition: width 0.25s ease;\r\n    }\r\n\r\n    /* Suite Rows */\r\n    .suite-list {\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 8px;\r\n    }\r\n    .suite-row {\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 10px;\r\n      overflow: hidden;\r\n      transition: border-color 0.15s;\r\n    }\r\n    .suite-row.pass { border-color: rgba(34, 197, 94, 0.35); }\r\n    .suite-row.fail { border-color: rgba(239, 68, 68, 0.45); }\r\n    .suite-row.running { border-color: rgba(255, 95, 0, 0.55); }\r\n    .suite-head {\r\n      display: grid;\r\n      grid-template-columns: 78px 60px minmax(180px, 240px) 1fr auto;\r\n      align-items: center;\r\n      gap: 10px;\r\n      padding: 10px 12px;\r\n      cursor: pointer;\r\n    }\r\n    @media (max-width: 860px) {\r\n      .suite-head {\r\n        grid-template-columns: auto auto 1fr;\r\n      }\r\n      .suite-summary, .suite-actions {\r\n        grid-column: 1 / -1;\r\n      }\r\n    }\r\n    .suite-head:hover { background: rgba(255, 255, 255, 0.02); }\r\n    .method-tag {\r\n      font-size: 11px;\r\n      font-weight: 700;\r\n      font-family: var(--mono);\r\n      text-align: center;\r\n      padding: 2px 6px;\r\n      border-radius: 5px;\r\n      background: rgba(34, 197, 94, 0.16);\r\n      color: #4ade80;\r\n    }\r\n    .method-tag.post {\r\n      background: rgba(59, 130, 246, 0.2);\r\n      color: #60a5fa;\r\n    }\r\n    .suite-path {\r\n      font-family: var(--mono);\r\n      font-size: 12px;\r\n      color: #e2e8f0;\r\n      font-weight: 600;\r\n      word-break: break-all;\r\n    }\r\n    .suite-name {\r\n      font-size: 12px;\r\n      color: var(--muted);\r\n    }\r\n    .suite-summary {\r\n      font-size: 12px;\r\n      color: #cbd5e1;\r\n      overflow: hidden;\r\n      text-overflow: ellipsis;\r\n      white-space: nowrap;\r\n    }\r\n    .suite-actions {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 8px;\r\n      justify-content: flex-end;\r\n    }\r\n    .latency {\r\n      font-family: var(--mono);\r\n      font-size: 11px;\r\n      color: var(--muted);\r\n      min-width: 54px;\r\n      text-align: right;\r\n    }\r\n    .suite-detail {\r\n      display: none;\r\n      border-top: 1px solid var(--border-soft);\r\n      padding: 12px;\r\n      background: rgba(15, 23, 42, 0.7);\r\n    }\r\n    .suite-row.open .suite-detail { display: block; }\r\n    .req-line {\r\n      font-family: var(--mono);\r\n      font-size: 12px;\r\n      color: #93c5fd;\r\n      word-break: break-all;\r\n      margin-bottom: 8px;\r\n    }\r\n    pre {\r\n      margin: 0;\r\n      padding: 12px;\r\n      background: #060a13;\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 8px;\r\n      overflow: auto;\r\n      max-height: 360px;\r\n      font-size: 12px;\r\n      font-family: var(--mono);\r\n      white-space: pre-wrap;\r\n      word-break: break-word;\r\n      color: #e2e8f0;\r\n    }\r\n    .img-preview {\r\n      max-width: 240px;\r\n      max-height: 240px;\r\n      border-radius: 8px;\r\n      border: 1px solid var(--border);\r\n      display: block;\r\n      margin-top: 8px;\r\n    }\r\n\r\n    /* Single Debugger */\r\n    .debug-grid {\r\n      display: grid;\r\n      grid-template-columns: 320px 1fr;\r\n      gap: 16px;\r\n      align-items: start;\r\n    }\r\n    @media (max-width: 860px) {\r\n      .debug-grid { grid-template-columns: 1fr; }\r\n    }\r\n    .ep-list {\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 6px;\r\n      max-height: 560px;\r\n      overflow-y: auto;\r\n    }\r\n    .ep-item {\r\n      width: 100%;\r\n      text-align: left;\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      padding: 8px 10px;\r\n      border-radius: 8px;\r\n      color: var(--text);\r\n      font-size: 12px;\r\n      cursor: pointer;\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 8px;\r\n    }\r\n    .ep-item:hover, .ep-item.active {\r\n      border-color: var(--accent);\r\n      background: rgba(255, 95, 0, 0.1);\r\n    }\r\n    .ep-item .desc {\r\n      margin-left: auto;\r\n      color: var(--muted);\r\n      font-size: 11px;\r\n    }\r\n\r\n    /* Client Integration Card */\r\n    .client-grid {\r\n      display: grid;\r\n      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));\r\n      gap: 16px;\r\n    }\r\n    .client-box {\r\n      background: var(--card-soft);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 12px;\r\n      padding: 16px;\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 12px;\r\n    }\r\n    .client-box-head {\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: space-between;\r\n      gap: 8px;\r\n      flex-wrap: wrap;\r\n    }\r\n    .client-box-title {\r\n      font-size: 15px;\r\n      font-weight: 700;\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 8px;\r\n    }\r\n    .legado-layout {\r\n      display: flex;\r\n      gap: 16px;\r\n      align-items: center;\r\n      flex-wrap: wrap;\r\n    }\r\n    .qr-panel {\r\n      flex: 0 0 auto;\r\n      display: flex;\r\n      flex-direction: column;\r\n      align-items: center;\r\n      gap: 8px;\r\n    }\r\n    .qr-box {\r\n      width: 156px;\r\n      height: 156px;\r\n      background: #ffffff;\r\n      border-radius: 10px;\r\n      padding: 8px;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);\r\n    }\r\n    .qr-box svg {\r\n      width: 100%;\r\n      height: 100%;\r\n      display: block;\r\n    }\r\n    .qr-mode-tabs {\r\n      display: inline-flex;\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 8px;\r\n      padding: 2px;\r\n      gap: 2px;\r\n    }\r\n    .qr-mode-btn {\r\n      border: none;\r\n      background: transparent;\r\n      color: var(--muted);\r\n      font-size: 11px;\r\n      padding: 4px 8px;\r\n      border-radius: 6px;\r\n      cursor: pointer;\r\n    }\r\n    .qr-mode-btn.active {\r\n      background: rgba(255, 95, 0, 0.18);\r\n      color: #ff944d;\r\n      font-weight: 600;\r\n    }\r\n    .client-info {\r\n      flex: 1 1 200px;\r\n      min-width: 0;\r\n      display: flex;\r\n      flex-direction: column;\r\n      gap: 10px;\r\n    }\r\n    .url-box {\r\n      font-family: var(--mono);\r\n      font-size: 12px;\r\n      background: var(--code-bg);\r\n      border: 1px solid var(--border-soft);\r\n      border-radius: 8px;\r\n      padding: 8px 10px;\r\n      color: #cbd5e1;\r\n      word-break: break-all;\r\n      line-height: 1.45;\r\n    }\r\n    .feature-tags {\r\n      display: flex;\r\n      flex-wrap: wrap;\r\n      gap: 6px;\r\n    }\r\n    .feature-tag {\r\n      font-size: 11px;\r\n      padding: 2px 8px;\r\n      border-radius: 999px;\r\n      background: rgba(59, 130, 246, 0.12);\r\n      color: #93c5fd;\r\n      border: 1px solid rgba(59, 130, 246, 0.25);\r\n    }\r\n    .btn-link {\r\n      text-decoration: none;\r\n      display: inline-flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      gap: 6px;\r\n    }\r\n    .inline-check {\r\n      display: inline-flex;\r\n      align-items: center;\r\n      gap: 6px;\r\n      font-size: 12px;\r\n      color: var(--muted);\r\n      cursor: pointer;\r\n      user-select: none;\r\n    }\r\n\r\n    /* Toast */\r\n    .toast {\r\n      position: fixed;\r\n      left: 50%;\r\n      bottom: 28px;\r\n      transform: translateX(-50%) translateY(20px);\r\n      background: rgba(15, 23, 42, 0.96);\r\n      border: 1px solid var(--border);\r\n      color: #fff;\r\n      padding: 10px 18px;\r\n      border-radius: 10px;\r\n      font-size: 13px;\r\n      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);\r\n      opacity: 0;\r\n      pointer-events: none;\r\n      transition: all 0.2s ease;\r\n      z-index: 9999;\r\n    }\r\n    .toast.show {\r\n      opacity: 1;\r\n      transform: translateX(-50%) translateY(0);\r\n    }\r\n  </style>\r\n</head>\r\n<body>\r\n  <div class=\"wrap\">\r\n    <header>\r\n      <div class=\"brand\">\r\n        <h1>\r\n          FQWeb EdgeOne 控制台\r\n          <span class=\"pill orange\">EdgeOne Serverless</span>\r\n          <span class=\"pill\" id=\"serviceBadge\"><span class=\"dot\"></span>检测中…</span>\r\n        </h1>\r\n        <div class=\"sub\">实时查看当前注册设备与硬件指纹、一键巡检全部接口可用性、支持手动重置虚拟硬件与单接口调试</div>\r\n      </div>\r\n      <div class=\"header-right\">\r\n        <div style=\"min-width: 240px;\">\r\n          <label for=\"apiKeyInput\">可选 API Key（若已配置 FQ_API_KEY）</label>\r\n          <input id=\"apiKeyInput\" type=\"password\" placeholder=\"留空则不携带 X-API-Key\" />\r\n        </div>\r\n      </div>\r\n    </header>\r\n\r\n    <!-- Device & Fingerprint Panel -->\r\n    <section class=\"card\" id=\"deviceCard\">\r\n      <div class=\"card-head\">\r\n        <h2 class=\"card-title\">\r\n          当前注册设备与硬件指纹\r\n          <span class=\"pill\" id=\"deviceSourceBadge\">未加载</span>\r\n          <span class=\"pill\" id=\"kvBadge\">KV: -</span>\r\n        </h2>\r\n        <div class=\"btn-group\">\r\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnRefreshInfo\">刷新状态</button>\r\n          <button class=\"btn btn-secondary btn-sm\" id=\"btnInitDevice\">初始化 / 注册设备</button>\r\n          <button class=\"btn btn-danger btn-sm\" id=\"btnResetDevice\">手动重置设备</button>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"kpi-grid\" id=\"deviceKpis\">\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">Device ID</div>\r\n          <div class=\"kpi-val\" id=\"kpiDeviceId\">-</div>\r\n        </div>\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">Install ID</div>\r\n          <div class=\"kpi-val\" id=\"kpiInstallId\">-</div>\r\n        </div>\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">解密密钥状态 / keyver</div>\r\n          <div class=\"kpi-val\" id=\"kpiKey\">-</div>\r\n        </div>\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">特权过期时间</div>\r\n          <div class=\"kpi-val\" id=\"kpiVip\">-</div>\r\n        </div>\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">品牌 / 机型</div>\r\n          <div class=\"kpi-val\" id=\"kpiModel\">-</div>\r\n        </div>\r\n        <div class=\"kpi\">\r\n          <div class=\"kpi-label\">注册时间</div>\r\n          <div class=\"kpi-val\" id=\"kpiRegTime\">-</div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"fp-section\">\r\n        <div class=\"fp-head\">\r\n          <span>硬件指纹详情（用于设备注册与协议签名）</span>\r\n          <span class=\"sub\" id=\"fpHint\">点击“初始化 / 注册设备”或“手动重置设备”可生成全新随机指纹</span>\r\n        </div>\r\n        <div class=\"fp-grid\" id=\"fingerprintGrid\">\r\n          <div class=\"sub\">正在加载设备与指纹信息…</div>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- Client Integration Panel (Legado Book Source & Tampermonkey Userscript) -->\r\n    <section class=\"card\" id=\"clientCard\">\r\n      <div class=\"card-head\">\r\n        <h2 class=\"card-title\">\r\n          客户端一键接入\r\n          <span class=\"pill ok\">自动适配当前域名</span>\r\n        </h2>\r\n        <label class=\"inline-check\" title=\"勾选后若顶部填写了 API Key，会自动写入书源与油猴脚本配置\">\r\n          <input type=\"checkbox\" id=\"chkEmbedApiKey\" />\r\n          <span>链接附带当前 API Key</span>\r\n        </label>\r\n      </div>\r\n\r\n      <div class=\"client-grid\">\r\n        <!-- Legado Book Source -->\r\n        <div class=\"client-box\">\r\n          <div class=\"client-box-head\">\r\n            <div class=\"client-box-title\">\r\n              📖 Legado（阅读 App）书源\r\n              <span class=\"pill orange\">JSON 接口</span>\r\n            </div>\r\n            <div class=\"qr-mode-tabs\" id=\"qrModeTabs\">\r\n              <button type=\"button\" class=\"qr-mode-btn active\" data-mode=\"scheme\">扫码一键导入</button>\r\n              <button type=\"button\" class=\"qr-mode-btn\" data-mode=\"raw\">纯链接二维码</button>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"legado-layout\">\r\n            <div class=\"qr-panel\">\r\n              <div class=\"qr-box\" id=\"legadoQrBox\" title=\"使用阅读 App 扫码导入书源\"></div>\r\n              <div class=\"sub\" id=\"qrModeHint\" style=\"text-align:center;\">阅读 App「扫码导入」直达</div>\r\n            </div>\r\n            <div class=\"client-info\">\r\n              <div class=\"sub\">\r\n                支持阅读 App <strong>网络导入</strong>、<strong>扫码导入</strong> 或手机端点击下方按钮直接唤起导入，内置搜索、分类筛选、高清封面、分卷目录与小说/漫画正文解密。\r\n              </div>\r\n              <div class=\"url-box\" id=\"legadoUrlText\">-</div>\r\n              <div class=\"btn-group\">\r\n                <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnLegadoImport\" href=\"#\">📱 一键导入阅读</a>\r\n                <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyLegado\">复制书源链接</button>\r\n                <a class=\"btn btn-secondary btn-sm btn-link\" id=\"btnDownloadLegado\" href=\"/api/legado.json?download=1\">下载 JSON</a>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n\r\n        <!-- Legado Option 2B Phone-Direct Book Source -->\r\n        <div class=\"client-box\">\r\n          <div class=\"client-box-head\">\r\n            <div class=\"client-box-title\">\r\n              ⚡ Legado 本机直连书源（方案 2B）\r\n              <span class=\"pill ok\">抗机房 IP 风控</span>\r\n            </div>\r\n            <div class=\"qr-mode-tabs\" id=\"qrDirectModeTabs\">\r\n              <button type=\"button\" class=\"qr-mode-btn active\" data-mode=\"scheme\">扫码一键导入</button>\r\n              <button type=\"button\" class=\"qr-mode-btn\" data-mode=\"raw\">纯链接二维码</button>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"legado-layout\">\r\n            <div class=\"qr-panel\">\r\n              <div class=\"qr-box\" id=\"legadoDirectQrBox\" title=\"使用阅读 App 扫码导入方案 2B 本机直连书源\"></div>\r\n              <div class=\"sub\" id=\"qrDirectModeHint\" style=\"text-align:center;\">阅读 App「扫码导入」直达</div>\r\n            </div>\r\n            <div class=\"client-info\">\r\n              <div class=\"sub\">\r\n                <strong>混合防风控架构</strong>：搜索/发现/目录走 EdgeOne；<strong>设备注册、x-argus/x-ladon 签名、正文拉取与 AES+Gzip 解密 100% 在手机本地完成</strong>，直走手机 4G/5G/家宽 IP 与真实机型，独立于上方标准书源可共存导入。\r\n              </div>\r\n              <div class=\"url-box\" id=\"legadoDirectUrlText\">-</div>\r\n              <div class=\"btn-group\">\r\n                <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnLegadoDirectImport\" href=\"#\">⚡ 一键导入直连版</a>\r\n                <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyLegadoDirect\">复制书源链接</button>\r\n                <a class=\"btn btn-secondary btn-sm btn-link\" id=\"btnDownloadLegadoDirect\" href=\"/api/legado-direct.json?download=1\">下载 JSON</a>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n\r\n        <!-- Legado-E Multimedia Book Source -->\r\n        <div class=\"client-box\">\r\n          <div class=\"client-box-head\">\r\n            <div class=\"client-box-title\">\r\n              🎬 legado-E（阅读 Sigma）全媒体书源\r\n              <span class=\"pill orange\">音频/视频/漫画</span>\r\n            </div>\r\n            <div class=\"qr-mode-tabs\" id=\"qrEModeTabs\">\r\n              <button type=\"button\" class=\"qr-mode-btn active\" data-mode=\"scheme\">扫码一键导入</button>\r\n              <button type=\"button\" class=\"qr-mode-btn\" data-mode=\"raw\">纯链接二维码</button>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"legado-layout\">\r\n            <div class=\"qr-panel\">\r\n              <div class=\"qr-box\" id=\"legadoEQrBox\" title=\"使用 legado-E（阅读 Sigma）扫码导入全媒体书源\"></div>\r\n              <div class=\"sub\" id=\"qrEModeHint\" style=\"text-align:center;\">legado-E「扫码导入」直达</div>\r\n            </div>\r\n            <div class=\"client-info\">\r\n              <div class=\"sub\">\r\n                专为 <strong>Luoyacheng/legado-E</strong> 定制的 4 合 1 书源组：<strong>番茄小说(文本)</strong>、<strong>番茄漫画(图片)</strong>、<strong>番茄听书(音频流)</strong>、<strong>番茄短剧(视频流)</strong>，支持透明 CENC 流解密与进度拖拽。\r\n              </div>\r\n              <div class=\"url-box\" id=\"legadoEUrlText\">-</div>\r\n              <div class=\"btn-group\">\r\n                <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnLegadoEImport\" href=\"#\">🎬 一键导入 Sigma</a>\r\n                <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyLegadoE\">复制书源链接</button>\r\n                <a class=\"btn btn-secondary btn-sm btn-link\" id=\"btnDownloadLegadoE\" href=\"/api/legado-e.json?download=1\">下载 JSON</a>\r\n              </div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n\r\n        <!-- Tampermonkey Userscript -->\r\n        <div class=\"client-box\">\r\n          <div class=\"client-box-head\">\r\n            <div class=\"client-box-title\">\r\n              🐒 番茄小说助手（油猴脚本）\r\n              <span class=\"pill ok\">点击直装 .user.js</span>\r\n            </div>\r\n          </div>\r\n\r\n          <div class=\"client-info\">\r\n            <div class=\"sub\">\r\n              适配桌面/手机浏览器（Tampermonkey / Violentmonkey / ScriptCat）。点击下方按钮后油猴扩展会自动拦截 <code>.user.js</code> 并弹出安装确认界面，支持自动更新。\r\n            </div>\r\n            <div class=\"feature-tags\">\r\n              <span class=\"feature-tag\">阅读页解锁小说/漫画</span>\r\n              <span class=\"feature-tag\">网页字体反混淆</span>\r\n              <span class=\"feature-tag\">详情页下载 TXT/EPUB</span>\r\n              <span class=\"feature-tag\">AI 听书段落高亮</span>\r\n              <span class=\"feature-tag\">零外部 CDN 依赖</span>\r\n            </div>\r\n            <div class=\"url-box\" id=\"userscriptUrlText\">-</div>\r\n            <div class=\"btn-group\" style=\"margin-top: auto;\">\r\n              <a class=\"btn btn-primary btn-sm btn-link\" id=\"btnInstallUserscript\" href=\"/api/fqweb-edge-helper.user.js\" target=\"_blank\" rel=\"noopener\">⚡ 一键安装到油猴</a>\r\n              <button class=\"btn btn-secondary btn-sm\" type=\"button\" id=\"btnCopyUserscript\">复制脚本链接</button>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- Main Workbench Card -->\r\n    <section class=\"card\">\r\n      <div class=\"tabs\">\r\n        <button class=\"tab-btn active\" data-tab=\"suite\">一键全接口测试（批量巡检）</button>\r\n        <button class=\"tab-btn\" data-tab=\"single\">单接口自定义调试</button>\r\n      </div>\r\n\r\n      <!-- Tab 1: Full API Batch Suite -->\r\n      <div class=\"tab-pane active\" id=\"tab-suite\">\r\n        <div class=\"card-head\" style=\"margin-bottom: 12px;\">\r\n          <div>\r\n            <div style=\"font-size: 14px; font-weight: 600;\">默认测试参数（留空项将在执行过程中自动从上游结果联动提取）</div>\r\n            <div class=\"sub\">按依赖顺序自动检测全部 19 个只读/功能接口，并将所有接口状态、耗时与响应结果完整罗列</div>\r\n          </div>\r\n          <div class=\"btn-group\">\r\n            <button class=\"btn btn-primary\" id=\"btnRunAll\">▶ 一键测试全部接口</button>\r\n            <button class=\"btn btn-secondary\" id=\"btnStopAll\" disabled>停止</button>\r\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnExpandAll\">展开全部</button>\r\n            <button class=\"btn btn-secondary btn-sm\" id=\"btnCollapseAll\">折叠全部</button>\r\n          </div>\r\n        </div>\r\n\r\n        <div class=\"config-grid\">\r\n          <div>\r\n            <label for=\"cfgQuery\">搜索关键词 (query)</label>\r\n            <input id=\"cfgQuery\" value=\"十日终焉\" />\r\n          </div>\r\n          <div>\r\n            <label for=\"cfgBookId\">测试书籍 ID (book_id)</label>\r\n            <input id=\"cfgBookId\" value=\"7143038691944959011\" />\r\n          </div>\r\n          <div>\r\n            <label for=\"cfgItemId\">章节 ID (可选，留空自动提取)</label>\r\n            <input id=\"cfgItemId\" placeholder=\"自动从目录结果获取首章\" />\r\n          </div>\r\n          <div>\r\n            <label for=\"cfgToneId\">听书音色 ID (可选，留空自动提取)</label>\r\n            <input id=\"cfgToneId\" placeholder=\"自动从音色列表获取\" />\r\n          </div>\r\n          <div>\r\n            <label for=\"cfgFontText\">字体解密测试密文</label>\r\n            <input id=\"cfgFontText\" value=\"&#xe3e8;&#xe3e9;&#xe3ea;\" />\r\n          </div>\r\n        </div>\r\n\r\n        <div class=\"summary-bar\">\r\n          <div class=\"stats\">\r\n            <span>总计：<strong id=\"statTotal\">17</strong></span>\r\n            <span>通过：<span class=\"stat-ok\" id=\"statPass\">0</span></span>\r\n            <span>失败：<span class=\"stat-err\" id=\"statFail\">0</span></span>\r\n            <span>跳过：<span class=\"stat-skip\" id=\"statSkip\">0</span></span>\r\n            <span>状态：<strong id=\"statState\">待测试</strong></span>\r\n          </div>\r\n          <div class=\"sub\" id=\"statElapsed\">总耗时：-</div>\r\n        </div>\r\n        <div class=\"progress-track\"><div class=\"progress-fill\" id=\"progressFill\"></div></div>\r\n\r\n        <div class=\"suite-list\" id=\"suiteList\"></div>\r\n      </div>\r\n\r\n      <!-- Tab 2: Single Endpoint Debugger -->\r\n      <div class=\"tab-pane\" id=\"tab-single\">\r\n        <div class=\"debug-grid\">\r\n          <div class=\"ep-list\" id=\"singleEpList\"></div>\r\n          <div>\r\n            <div class=\"card-head\" style=\"margin-bottom: 10px;\">\r\n              <h3 style=\"margin:0;font-size:15px;\" id=\"singleTitle\">接口调试</h3>\r\n              <button class=\"btn btn-primary btn-sm\" id=\"btnSendSingle\">发送请求</button>\r\n            </div>\r\n            <div class=\"req-line\" id=\"singlePreviewUrl\"></div>\r\n            <div id=\"singleParams\" style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:14px;\"></div>\r\n            <div style=\"display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:6px;\">\r\n              <span id=\"singleStatus\">等待请求…</span>\r\n              <span id=\"singleLatency\"></span>\r\n            </div>\r\n            <div id=\"singleImageWrap\"></div>\r\n            <pre id=\"singleOutput\">{}</pre>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </section>\r\n  </div>\r\n\r\n  <div class=\"toast\" id=\"toast\"></div>\r\n\r\n  <script>\r\n    // -------------------- Shared Helpers --------------------\r\n    const apiKeyInput = document.getElementById(\"apiKeyInput\");\r\n    apiKeyInput.value = sessionStorage.getItem(\"fq_api_key\") || \"\";\r\n    apiKeyInput.addEventListener(\"input\", () => {\r\n      sessionStorage.setItem(\"fq_api_key\", apiKeyInput.value.trim());\r\n    });\r\n\r\n    function getAuthHeaders(extra = {}) {\r\n      const headers = { ...extra };\r\n      const key = apiKeyInput.value.trim();\r\n      if (key) headers[\"X-API-Key\"] = key;\r\n      return headers;\r\n    }\r\n\r\n    let toastTimer = null;\r\n    function showToast(msg) {\r\n      const el = document.getElementById(\"toast\");\r\n      el.textContent = msg;\r\n      el.classList.add(\"show\");\r\n      clearTimeout(toastTimer);\r\n      toastTimer = setTimeout(() => el.classList.remove(\"show\"), 2800);\r\n    }\r\n\r\n    function escapeHtml(str) {\r\n      return String(str ?? \"\")\r\n        .replace(/&/g, \"&amp;\")\r\n        .replace(/</g, \"&lt;\")\r\n        .replace(/>/g, \"&gt;\")\r\n        .replace(/\"/g, \"&quot;\");\r\n    }\r\n\r\n    function fmtTime(ts) {\r\n      if (!ts) return \"-\";\r\n      const d = new Date(Number(ts));\r\n      if (Number.isNaN(d.getTime())) return String(ts);\r\n      const p = (n) => String(n).padStart(2, \"0\");\r\n      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;\r\n    }\r\n\r\n    async function copyText(text) {\r\n      try {\r\n        await navigator.clipboard.writeText(text);\r\n        showToast(\"已复制到剪贴板\");\r\n      } catch {\r\n        showToast(\"复制失败，请手动选中复制\");\r\n      }\r\n    }\r\n\r\n    // -------------------- Device & Fingerprint Panel --------------------\r\n    const SOURCE_LABELS = {\r\n      auto_registered: { text: \"自动注册\", cls: \"ok\" },\r\n      env: { text: \"环境变量固定\", cls: \"orange\" },\r\n      default_fallback: { text: \"内置兜底设备\", cls: \"warn\" },\r\n      none: { text: \"尚未初始化\", cls: \"\" },\r\n    };\r\n\r\n    function renderCopyable(el, value, fallback = \"-\") {\r\n      if (!value) {\r\n        el.textContent = fallback;\r\n        return;\r\n      }\r\n      el.innerHTML = `<span>${escapeHtml(value)}</span><button class=\"copy-mini\" type=\"button\">复制</button>`;\r\n      el.querySelector(\"button\").addEventListener(\"click\", () => copyText(value));\r\n    }\r\n\r\n    function renderDeviceStatus(dev) {\r\n      const badge = document.getElementById(\"deviceSourceBadge\");\r\n      const kvBadge = document.getElementById(\"kvBadge\");\r\n      const src = SOURCE_LABELS[dev?.source] || SOURCE_LABELS.none;\r\n      badge.className = `pill ${src.cls}`;\r\n      badge.innerHTML = `<span class=\"dot\"></span>${src.text}`;\r\n\r\n      kvBadge.className = `pill ${dev?.kv_enabled ? \"ok\" : \"warn\"}`;\r\n      kvBadge.textContent = dev?.kv_enabled ? \"KV: 已绑定 (FQ_KV)\" : \"KV: 未绑定 (内存模式)\";\r\n\r\n      renderCopyable(document.getElementById(\"kpiDeviceId\"), dev?.device_id || dev?.device_id_masked, \"未初始化\");\r\n      renderCopyable(document.getElementById(\"kpiInstallId\"), dev?.install_id || dev?.install_id_masked, \"未初始化\");\r\n\r\n      const keyEl = document.getElementById(\"kpiKey\");\r\n      if (dev?.has_key) {\r\n        keyEl.innerHTML = `<span style=\"color:#4ade80\">已就绪</span><span style=\"color:var(--muted)\">v${escapeHtml(dev.keyver ?? \"?\")}</span>`;\r\n      } else {\r\n        keyEl.innerHTML = `<span style=\"color:#fbbf24\">未加载 / 按需获取</span>`;\r\n      }\r\n\r\n      document.getElementById(\"kpiVip\").textContent = dev?.vip_expire_time || \"-\";\r\n      document.getElementById(\"kpiModel\").textContent =\r\n        dev?.device_brand || dev?.device_type\r\n          ? `${dev.device_brand || \"-\"} / ${dev.device_type || \"-\"}`\r\n          : \"-\";\r\n      document.getElementById(\"kpiRegTime\").textContent = fmtTime(dev?.registered_at);\r\n\r\n      const fpGrid = document.getElementById(\"fingerprintGrid\");\r\n      const fpHint = document.getElementById(\"fpHint\");\r\n      const fp = dev?.fingerprint;\r\n\r\n      if (!dev?.initialized) {\r\n        fpHint.textContent = \"当前尚未注册设备，点击上方“初始化 / 注册设备”或运行接口测试将自动注册\";\r\n        fpGrid.innerHTML = `<div class=\"sub\">暂无已注册设备。首次调用上游接口或点击“初始化 / 注册设备”后将在此展示完整虚拟硬件指纹。</div>`;\r\n        return;\r\n      }\r\n\r\n      if (!fp) {\r\n        fpHint.textContent =\r\n          dev.source === \"env\"\r\n            ? \"当前使用环境变量手动固定设备（不含随机注册指纹）\"\r\n            : dev.source === \"default_fallback\"\r\n              ? \"当前处于内置默认兜底设备，可点击“手动重置设备”尝试重新注册\"\r\n              : \"缓存设备未记录完整指纹，点击“手动重置设备”可生成完整硬件指纹\";\r\n        fpGrid.innerHTML = `\r\n          <div class=\"fp-item\"><span class=\"fp-k\">设备型号 (device_type)</span><span class=\"fp-v\">${escapeHtml(dev.device_type || \"-\")}</span></div>\r\n          <div class=\"fp-item\"><span class=\"fp-k\">设备品牌 (device_brand)</span><span class=\"fp-v\">${escapeHtml(dev.device_brand || \"-\")}</span></div>\r\n          <div class=\"fp-item\"><span class=\"fp-k\">客户端版本</span><span class=\"fp-v\">com.dragon.read / 7.0.1.32 (70132)</span></div>\r\n          <div class=\"fp-item\"><span class=\"fp-k\">应用 ID / 渠道</span><span class=\"fp-v\">aid=1967 / channel=43536163a</span></div>\r\n        `;\r\n        return;\r\n      }\r\n\r\n      fpHint.textContent = `注册于 ${fmtTime(dev.registered_at)} · 每次手动重置都会重新生成全新随机硬件指纹`;\r\n      const fields = [\r\n        [\"品牌 / 制造商\", `${fp.device_brand || \"-\"} / ${fp.device_manufacturer || \"-\"}`],\r\n        [\"设备型号 (device_model)\", fp.device_model || \"-\"],\r\n        [\"操作系统 (OS / API)\", `${fp.os || \"Android\"} ${fp.os_version || \"-\"} (API ${fp.os_api || \"-\"})`],\r\n        [\"CPU 架构 / 分辨率 / DPI\", `${fp.cpu_abi || \"-\"} · ${fp.resolution || \"-\"} · ${fp.density_dpi || \"-\"}dpi`],\r\n        [\"ROM 标识 / Build\", `${fp.rom || \"-\"} / ${fp.release_build || \"-\"}`],\r\n        [\"ROM 版本 (rom_version)\", fp.rom_version || \"-\"],\r\n        [\"CDID\", fp.cdid || \"-\"],\r\n        [\"OpenUDID\", fp.openudid || \"-\"],\r\n        [\"ClientUDID\", fp.clientudid || \"-\"],\r\n        [\"Request ID (req_id)\", fp.req_id || \"-\"],\r\n        [\"签名哈希 (sig_hash)\", fp.sig_hash || \"-\"],\r\n        [\"IPv6 列表\", Array.isArray(fp.ipv6_list) ? fp.ipv6_list.join(\" , \") : \"-\"],\r\n        [\"模拟首次安装时间\", fmtTime(fp.apk_first_install_time)],\r\n        [\"客户端标识\", \"com.dragon.read · aid=1967 · 7.0.1.32\"],\r\n      ];\r\n\r\n      fpGrid.innerHTML = fields\r\n        .map(\r\n          ([k, v]) =>\r\n            `<div class=\"fp-item\"><span class=\"fp-k\">${escapeHtml(k)}</span><span class=\"fp-v\">${escapeHtml(v)}</span></div>`\r\n        )\r\n        .join(\"\");\r\n    }\r\n\r\n    async function loadDeviceInfo(init = false) {\r\n      const serviceBadge = document.getElementById(\"serviceBadge\");\r\n      try {\r\n        const healthRes = await fetch(\"/api/health\");\r\n        const healthJson = await healthRes.json();\r\n        if (healthRes.ok && healthJson.code === 0) {\r\n          serviceBadge.className = \"pill ok\";\r\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务正常`;\r\n        } else {\r\n          serviceBadge.className = \"pill err\";\r\n          serviceBadge.innerHTML = `<span class=\"dot\"></span>服务异常`;\r\n        }\r\n\r\n        const url = init ? \"/api/device/info?init=1\" : \"/api/device/info\";\r\n        const res = await fetch(url, { headers: getAuthHeaders() });\r\n        const json = await res.json();\r\n        if (res.status === 401) {\r\n          renderDeviceStatus(healthJson?.data?.device || {});\r\n          showToast(\"已开启 API Key 鉴权，请在右上角填写 FQ_API_KEY 查看完整设备信息\");\r\n          return;\r\n        }\r\n        if (res.ok && json.code === 0) {\r\n          renderDeviceStatus(json.data);\r\n          if (init) showToast(\"设备信息已加载 / 初始化完成\");\r\n        } else {\r\n          renderDeviceStatus(healthJson?.data?.device || {});\r\n          showToast(`获取设备状态失败：${json.message || res.status}`);\r\n        }\r\n      } catch (err) {\r\n        serviceBadge.className = \"pill err\";\r\n        serviceBadge.innerHTML = `<span class=\"dot\"></span>连接失败`;\r\n        showToast(`请求失败：${err.message || err}`);\r\n      }\r\n    }\r\n\r\n    document.getElementById(\"btnRefreshInfo\").addEventListener(\"click\", async (e) => {\r\n      const btn = e.currentTarget;\r\n      btn.disabled = true;\r\n      await loadDeviceInfo(false);\r\n      btn.disabled = false;\r\n      showToast(\"状态已刷新\");\r\n    });\r\n\r\n    document.getElementById(\"btnInitDevice\").addEventListener(\"click\", async (e) => {\r\n      const btn = e.currentTarget;\r\n      const old = btn.textContent;\r\n      btn.disabled = true;\r\n      btn.textContent = \"初始化中…\";\r\n      await loadDeviceInfo(true);\r\n      btn.textContent = old;\r\n      btn.disabled = false;\r\n    });\r\n\r\n    document.getElementById(\"btnResetDevice\").addEventListener(\"click\", async (e) => {\r\n      if (!confirm(\"确认手动重置当前设备？将丢弃旧设备与密钥缓存，并向番茄上游重新注册一套全新虚拟硬件指纹。\")) {\r\n        return;\r\n      }\r\n      const btn = e.currentTarget;\r\n      const old = btn.textContent;\r\n      btn.disabled = true;\r\n      btn.textContent = \"正在重置注册…\";\r\n      try {\r\n        const res = await fetch(\"/api/device/refresh\", {\r\n          method: \"POST\",\r\n          headers: getAuthHeaders(),\r\n        });\r\n        const json = await res.json();\r\n        if (res.ok && json.code === 0) {\r\n          renderDeviceStatus(json.data);\r\n          showToast(`重置成功！新设备：${json.data.device_brand || \"\"} ${json.data.device_type || \"\"} (${json.data.device_id_masked || \"\"})`);\r\n        } else {\r\n          showToast(`重置失败：${json.message || \"HTTP \" + res.status}`);\r\n        }\r\n      } catch (err) {\r\n        showToast(`重置异常：${err.message || err}`);\r\n      } finally {\r\n        btn.textContent = old;\r\n        btn.disabled = false;\r\n      }\r\n    });\r\n\r\n    // -------------------- Tabs --------------------\r\n    document.querySelectorAll(\".tab-btn\").forEach((btn) => {\r\n      btn.addEventListener(\"click\", () => {\r\n        const target = btn.dataset.tab;\r\n        document.querySelectorAll(\".tab-btn\").forEach((b) => b.classList.toggle(\"active\", b === btn));\r\n        document.querySelectorAll(\".tab-pane\").forEach((p) => p.classList.toggle(\"active\", p.id === `tab-${target}`));\r\n      });\r\n    });\r\n\r\n    // -------------------- Full API Test Suite --------------------\r\n    const suiteCtx = {\r\n      bookId: \"\",\r\n      itemIds: [],\r\n      toneId: \"\",\r\n      coverUrl: \"\",\r\n      cssMap: \"\",\r\n    };\r\n\r\n    function getBaseCfg() {\r\n      return {\r\n        query: document.getElementById(\"cfgQuery\").value.trim() || \"十日终焉\",\r\n        bookId: document.getElementById(\"cfgBookId\").value.trim() || suiteCtx.bookId || \"7143038691944959011\",\r\n        itemId: document.getElementById(\"cfgItemId\").value.trim() || suiteCtx.itemIds[0] || \"\",\r\n        itemIds: document.getElementById(\"cfgItemId\").value.trim()\r\n          ? document.getElementById(\"cfgItemId\").value.trim().split(\",\").map((s) => s.trim()).filter(Boolean)\r\n          : suiteCtx.itemIds.slice(0, 2),\r\n        toneId: document.getElementById(\"cfgToneId\").value.trim() || suiteCtx.toneId || \"\",\r\n        fontText: document.getElementById(\"cfgFontText\").value || \"\\ue3e8\\ue3e9\\ue3ea\",\r\n      };\r\n    }\r\n\r\n    const SUITE_CASES = [\r\n      {\r\n        id: \"manifest\",\r\n        method: \"GET\",\r\n        path: \"/api\",\r\n        name: \"接口清单\",\r\n        build: () => ({ url: \"/api\" }),\r\n        check: (j) => {\r\n          const count = j?.data?.endpoints?.length || 0;\r\n          return { ok: j?.code === 0 && count > 0, summary: `返回 ${count} 个接口定义` };\r\n        },\r\n      },\r\n      {\r\n        id: \"health\",\r\n        method: \"GET\",\r\n        path: \"/api/health\",\r\n        name: \"健康检查\",\r\n        build: () => ({ url: \"/api/health\" }),\r\n        check: (j) => ({\r\n          ok: j?.code === 0 && j?.data?.status === \"healthy\",\r\n          summary: `状态 healthy · KV=${j?.data?.device?.kv_enabled ? \"已绑定\" : \"内存\"}`,\r\n        }),\r\n      },\r\n      {\r\n        id: \"device_info\",\r\n        method: \"GET\",\r\n        path: \"/api/device/info\",\r\n        name: \"设备与指纹\",\r\n        build: () => ({ url: \"/api/device/info?init=1\" }),\r\n        check: (j) => {\r\n          if (j?.code === 0 && j?.data) renderDeviceStatus(j.data);\r\n          const d = j?.data;\r\n          return {\r\n            ok: j?.code === 0 && Boolean(d?.initialized),\r\n            summary: d?.initialized\r\n              ? `${d.device_brand || \"\"} ${d.device_type || \"\"} · ${d.device_id_masked || \"\"} · keyver=${d.keyver ?? \"-\"}`\r\n              : \"设备未初始化\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"search\",\r\n        method: \"GET\",\r\n        path: \"/api/search\",\r\n        name: \"关键词搜索\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          return { url: `/api/search?query=${encodeURIComponent(c.query)}&tab_type=1` };\r\n        },\r\n        check: (j) => {\r\n          const books = j?.data?.books || [];\r\n          if (books[0]?.book_id && !document.getElementById(\"cfgBookId\").value.trim()) {\r\n            suiteCtx.bookId = books[0].book_id;\r\n          }\r\n          if (books[0]?.cover_url && !suiteCtx.coverUrl) {\r\n            suiteCtx.coverUrl = books[0].cover_url;\r\n          }\r\n          return {\r\n            ok: j?.code === 0 && books.length > 0,\r\n            summary: books.length ? `命中 ${books.length} 本，首本《${books[0].title}》` : \"未返回书籍结果\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"landing\",\r\n        method: \"GET\",\r\n        path: \"/api/search/landing\",\r\n        name: \"热搜与推荐\",\r\n        build: () => ({ url: \"/api/search/landing\" }),\r\n        check: (j) => {\r\n          const list = Array.isArray(j?.data) ? j.data : [];\r\n          return {\r\n            ok: j?.code === 0 && list.length > 0,\r\n            summary: `返回 ${list.length} 个推荐分组`,\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"category_list\",\r\n        method: \"GET\",\r\n        path: \"/api/category/list\",\r\n        name: \"分类列表(App)\",\r\n        build: () => ({ url: \"/api/category/list?gender=1&source=app\" }),\r\n        check: (j) => {\r\n          const cats = Array.isArray(j?.data?.categories) ? j.data.categories : [];\r\n          return {\r\n            ok: j?.code === 0 && cats.length > 0,\r\n            summary: cats.length ? `source=${j.data.source} · 共 ${cats.length} 个分类（首项：${cats[0].name}）` : \"未返回分类\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"category_books\",\r\n        method: \"GET\",\r\n        path: \"/api/category/books\",\r\n        name: \"分类书单(App)\",\r\n        build: () => ({ url: \"/api/category/books?category_id=7&gender=1&source=app&status=0&word_count=gt200&sort=score&limit=10\" }),\r\n        check: (j) => {\r\n          const books = Array.isArray(j?.data?.books) ? j.data.books : [];\r\n          return {\r\n            ok: j?.code === 0 && books.length > 0,\r\n            summary: books.length\r\n              ? `source=${j.data.source} · 返回 ${books.length} 本（首本《${books[0].title}》${books[0].score ? books[0].score + \"分\" : \"\"}）`\r\n              : \"未返回书籍\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"book_info\",\r\n        method: \"GET\",\r\n        path: \"/api/book/info\",\r\n        name: \"书籍详情\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          return { url: `/api/book/info?book_id=${encodeURIComponent(c.bookId)}` };\r\n        },\r\n        check: (j) => {\r\n          const d = j?.data;\r\n          if (d?.cover_url) suiteCtx.coverUrl = d.cover_url;\r\n          return {\r\n            ok: j?.code === 0 && Boolean(d?.book_id),\r\n            summary: d?.title ? `《${d.title}》 · ${d.author || \"-\"} · ${d.status || \"-\"}` : \"未获取到书籍详情\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"catalog\",\r\n        method: \"GET\",\r\n        path: \"/api/book/catalog\",\r\n        name: \"书籍目录\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          return { url: `/api/book/catalog?book_id=${encodeURIComponent(c.bookId)}` };\r\n        },\r\n        check: (j) => {\r\n          const ids = j?.data?.all_item_ids || [];\r\n          if (ids.length > 0) suiteCtx.itemIds = ids.slice(0, 3);\r\n          return {\r\n            ok: j?.code === 0 && ids.length > 0,\r\n            summary: ids.length\r\n              ? `共 ${j.data.total_chapters || ids.length} 章，已提取 item_id=${ids[0]}`\r\n              : \"目录为空\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"chapter_info\",\r\n        method: \"GET\",\r\n        path: \"/api/chapter/info\",\r\n        name: \"章节元信息\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          if (!c.itemIds.length) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\r\n          return { url: `/api/chapter/info?item_ids=${encodeURIComponent(c.itemIds.join(\",\"))}` };\r\n        },\r\n        check: (j) => {\r\n          const list = Array.isArray(j?.data) ? j.data : j?.data ? [j.data] : [];\r\n          return {\r\n            ok: j?.code === 0 && list.length > 0,\r\n            summary: list.length ? `获取到 ${list.length} 章元信息（${list[0].title || list[0].item_id}）` : \"无元信息\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"chapter_content\",\r\n        method: \"GET\",\r\n        path: \"/api/chapter/content\",\r\n        name: \"单章解密正文\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          if (!c.itemId) return { skip: \"缺少 item_id（请先运行目录测试或手动填写章节 ID）\" };\r\n          return { url: `/api/chapter/content?item_id=${encodeURIComponent(c.itemId)}&format=both` };\r\n        },\r\n        check: (j) => {\r\n          const d = j?.data;\r\n          if (d?.novel_data?.css_map) suiteCtx.cssMap = d.novel_data.css_map;\r\n          const textLen = typeof d?.text === \"string\" ? d.text.length : 0;\r\n          const htmlLen = typeof d?.content === \"string\" ? d.content.length : 0;\r\n          const comicCount = d?.comic?.images?.length || 0;\r\n          const ok = j?.code === 0 && (textLen > 0 || htmlLen > 0 || comicCount > 0);\r\n          return {\r\n            ok,\r\n            summary: comicCount\r\n              ? `漫画章节 · ${comicCount} 页`\r\n              : `小说解密成功 · 纯文本 ${textLen} 字 / HTML ${htmlLen} 字符`,\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"chapter_batch\",\r\n        method: \"POST\",\r\n        path: \"/api/chapter/batch\",\r\n        name: \"批量解密正文\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          if (!c.itemIds.length) return { skip: \"缺少 item_ids（请先运行目录测试或手动填写章节 ID）\" };\r\n          return {\r\n            url: \"/api/chapter/batch\",\r\n            method: \"POST\",\r\n            body: JSON.stringify({ item_ids: c.itemIds, book_id: c.bookId, format: \"text\" }),\r\n            headers: { \"Content-Type\": \"application/json\" },\r\n          };\r\n        },\r\n        check: (j) => {\r\n          const entries = j?.data && typeof j.data === \"object\" ? Object.values(j.data) : [];\r\n          const okCount = entries.filter((x) => !x?.error && x?.content).length;\r\n          const firstErr = entries.find((x) => x?.error)?.error;\r\n          return {\r\n            ok: j?.code === 0 && okCount > 0,\r\n            summary:\r\n              okCount > 0\r\n                ? `批量解密成功 ${okCount}/${entries.length} 章`\r\n                : `批量解密失败 0/${entries.length} 章${firstErr ? ` · ${firstErr}` : \"\"}`,\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"audio_tones\",\r\n        method: \"GET\",\r\n        path: \"/api/audio/tones\",\r\n        name: \"听书音色列表\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          return { url: `/api/audio/tones?book_id=${encodeURIComponent(c.bookId)}` };\r\n        },\r\n        check: (j) => {\r\n          const tones = Array.isArray(j?.data) ? j.data : [];\r\n          if (tones[0]?.id != null) suiteCtx.toneId = String(tones[0].id);\r\n          return {\r\n            ok: j?.code === 0 && tones.length > 0,\r\n            summary: tones.length ? `可用音色 ${tones.length} 个（首个：${tones[0].name} id=${tones[0].id}）` : \"无可用音色\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"audio_playinfo\",\r\n        method: \"GET\",\r\n        path: \"/api/audio/playinfo\",\r\n        name: \"听书播放地址\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\r\n          return {\r\n            url: `/api/audio/playinfo?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\r\n          };\r\n        },\r\n        check: (j) => {\r\n          const list = Array.isArray(j?.data) ? j.data : [];\r\n          const first = list[0];\r\n          const urlCount = first?.urls?.length || 0;\r\n          return {\r\n            ok: j?.code === 0 && urlCount > 0,\r\n            summary: urlCount\r\n              ? `返回 ${urlCount} 条音频地址 · 加密=${first.is_encrypt ? \"是(已解密SpadeA)\" : \"否\"}`\r\n              : \"未返回音频地址\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"audio_timepoint\",\r\n        method: \"GET\",\r\n        path: \"/api/audio/timepoint\",\r\n        name: \"听书时间戳\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          if (!c.itemId || !c.toneId) return { skip: \"缺少 item_id 或 tone_id（依赖目录与音色接口）\" };\r\n          return {\r\n            url: `/api/audio/timepoint?item_id=${encodeURIComponent(c.itemId)}&tone_id=${encodeURIComponent(c.toneId)}`,\r\n          };\r\n        },\r\n        check: (j) => {\r\n          const pts = Array.isArray(j?.data) ? j.data : [];\r\n          return {\r\n            ok: j?.code === 0 && pts.length > 0,\r\n            summary: pts.length ? `返回 ${pts.length} 条段落时间点` : \"无时间点数据\",\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"font_decrypt\",\r\n        method: \"GET\",\r\n        path: \"/api/font/decrypt\",\r\n        name: \"网页字体解密\",\r\n        build: () => {\r\n          const c = getBaseCfg();\r\n          return {\r\n            url: `/api/font/decrypt?text=${encodeURIComponent(c.fontText)}&font_id=DNMrHsV173Pd4pgy`,\r\n          };\r\n        },\r\n        check: (j) => {\r\n          const dec = j?.data?.decrypted || \"\";\r\n          return {\r\n            ok: j?.code === 0 && dec.length > 0,\r\n            summary: `解密结果：“${dec}”`,\r\n          };\r\n        },\r\n      },\r\n      {\r\n        id: \"book_css\",\r\n        method: \"GET\",\r\n        path: \"/api/book/css\",\r\n        name: \"书籍样式表\",\r\n        build: () => {\r\n          if (suiteCtx.cssMap) {\r\n            return {\r\n              url: `/api/book/css?css_map=${encodeURIComponent(suiteCtx.cssMap)}&scope=%23reader&format=json`,\r\n            };\r\n          }\r\n          return { skip: \"当前测试章节不含 css_map（出版书/特殊排版书会返回样式表）\" };\r\n        },\r\n        check: (j) => ({\r\n          ok: j?.code === 0,\r\n          summary: `获取到 CSS 长度 ${j?.data?.css?.length ?? 0} 字符`,\r\n        }),\r\n      },\r\n      {\r\n        id: \"comic_image\",\r\n        method: \"GET\",\r\n        path: \"/api/comic/image\",\r\n        name: \"图片解密代理\",\r\n        isBinaryImage: true,\r\n        build: () => {\r\n          if (!suiteCtx.coverUrl) return { skip: \"暂无可测试官方 CDN 图片 URL（依赖书籍详情/搜索结果）\" };\r\n          return { url: `/api/comic/image?url=${encodeURIComponent(suiteCtx.coverUrl)}` };\r\n        },\r\n        checkBinary: (blob, res) => ({\r\n          ok: res.ok && blob.size > 0 && (res.headers.get(\"content-type\") || \"\").startsWith(\"image/\"),\r\n          summary: `代理返回 ${res.headers.get(\"content-type\")} · ${(blob.size / 1024).toFixed(1)} KB`,\r\n        }),\r\n      },\r\n      {\r\n        id: \"reading_proxy\",\r\n        method: \"GET\",\r\n        path: \"/reading/bookapi/bookmall/cell/change/v1/\",\r\n        name: \"原FQWeb透传\",\r\n        build: () => ({\r\n          url: \"/reading/bookapi/bookmall/cell/change/v1/?change_type=0&selected_items=&tab_type=8&cell_id=6952850996422770718&version_tag=video_first_v1\",\r\n        }),\r\n        check: (j) => ({\r\n          ok: j && typeof j === \"object\" && (j.code === 0 || j.data !== undefined),\r\n          summary: j?.code === 0 ? \"透传上游成功 (code=0)\" : `上游返回 code=${j?.code ?? \"unknown\"}`,\r\n        }),\r\n      },\r\n    ];\r\n\r\n    const suiteState = new Map();\r\n    const suiteListEl = document.getElementById(\"suiteList\");\r\n\r\n    function renderSuiteSkeleton() {\r\n      suiteListEl.innerHTML = \"\";\r\n      document.getElementById(\"statTotal\").textContent = String(SUITE_CASES.length);\r\n      for (const tc of SUITE_CASES) {\r\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\r\n        const row = document.createElement(\"div\");\r\n        row.className = \"suite-row\";\r\n        row.id = `row-${tc.id}`;\r\n        row.innerHTML = `\r\n          <div class=\"suite-head\">\r\n            <span class=\"pill\" data-role=\"badge\">待测</span>\r\n            <span class=\"method-tag ${tc.method === \"POST\" ? \"post\" : \"\"}\">${tc.method}</span>\r\n            <div>\r\n              <div class=\"suite-path\">${escapeHtml(tc.path)}</div>\r\n              <div class=\"suite-name\">${escapeHtml(tc.name)}</div>\r\n            </div>\r\n            <div class=\"suite-summary\" data-role=\"summary\">点击「一键测试全部接口」或右侧「单测」开始</div>\r\n            <div class=\"suite-actions\">\r\n              <span class=\"latency\" data-role=\"latency\">-</span>\r\n              <button class=\"btn btn-secondary btn-sm\" type=\"button\" data-role=\"runOne\">单测</button>\r\n            </div>\r\n          </div>\r\n          <div class=\"suite-detail\">\r\n            <div class=\"req-line\" data-role=\"reqLine\">尚未执行</div>\r\n            <div data-role=\"extraMedia\"></div>\r\n            <pre data-role=\"respPre\">暂无响应</pre>\r\n          </div>\r\n        `;\r\n        row.querySelector(\".suite-head\").addEventListener(\"click\", (e) => {\r\n          if (e.target.closest('[data-role=\"runOne\"]')) return;\r\n          row.classList.toggle(\"open\");\r\n        });\r\n        row.querySelector('[data-role=\"runOne\"]').addEventListener(\"click\", (e) => {\r\n          e.stopPropagation();\r\n          runSingleSuiteCase(tc);\r\n        });\r\n        suiteListEl.appendChild(row);\r\n      }\r\n    }\r\n\r\n    function updateSuiteSummary(stateText, totalMs) {\r\n      let pass = 0, fail = 0, skip = 0, done = 0;\r\n      for (const s of suiteState.values()) {\r\n        if (s.status === \"pass\") { pass++; done++; }\r\n        else if (s.status === \"fail\") { fail++; done++; }\r\n        else if (s.status === \"skip\") { skip++; done++; }\r\n      }\r\n      document.getElementById(\"statPass\").textContent = String(pass);\r\n      document.getElementById(\"statFail\").textContent = String(fail);\r\n      document.getElementById(\"statSkip\").textContent = String(skip);\r\n      if (stateText) document.getElementById(\"statState\").textContent = stateText;\r\n      if (totalMs !== undefined) document.getElementById(\"statElapsed\").textContent = `总耗时：${totalMs} ms`;\r\n      document.getElementById(\"progressFill\").style.width = `${Math.round((done / SUITE_CASES.length) * 100)}%`;\r\n    }\r\n\r\n    function setRowUI(tcId, { status, badgeText, summary, latencyText, reqText, respText, imageBlobUrl }) {\r\n      const row = document.getElementById(`row-${tcId}`);\r\n      if (!row) return;\r\n      row.classList.remove(\"pass\", \"fail\", \"running\");\r\n      if (status === \"pass\" || status === \"fail\" || status === \"running\") row.classList.add(status);\r\n\r\n      const badge = row.querySelector('[data-role=\"badge\"]');\r\n      badge.className = `pill ${status === \"pass\" ? \"ok\" : status === \"fail\" ? \"err\" : status === \"skip\" ? \"warn\" : status === \"running\" ? \"orange\" : \"\"}`;\r\n      badge.textContent = badgeText;\r\n\r\n      if (summary !== undefined) row.querySelector('[data-role=\"summary\"]').textContent = summary;\r\n      if (latencyText !== undefined) row.querySelector('[data-role=\"latency\"]').textContent = latencyText;\r\n      if (reqText !== undefined) row.querySelector('[data-role=\"reqLine\"]').textContent = reqText;\r\n      if (respText !== undefined) row.querySelector('[data-role=\"respPre\"]').textContent = respText;\r\n\r\n      const mediaEl = row.querySelector('[data-role=\"extraMedia\"]');\r\n      mediaEl.innerHTML = \"\";\r\n      if (imageBlobUrl) {\r\n        const img = document.createElement(\"img\");\r\n        img.src = imageBlobUrl;\r\n        img.className = \"img-preview\";\r\n        img.alt = \"代理图片预览\";\r\n        mediaEl.appendChild(img);\r\n      }\r\n    }\r\n\r\n    async function runSingleSuiteCase(tc, abortSignal) {\r\n      const built = tc.build();\r\n      if (built.skip) {\r\n        suiteState.set(tc.id, { status: \"skip\", latency: 0 });\r\n        setRowUI(tc.id, {\r\n          status: \"skip\",\r\n          badgeText: \"跳过\",\r\n          summary: built.skip,\r\n          latencyText: \"-\",\r\n          reqText: `${tc.method} ${tc.path}`,\r\n          respText: built.skip,\r\n        });\r\n        updateSuiteSummary();\r\n        return;\r\n      }\r\n\r\n      const method = built.method || tc.method;\r\n      const fullUrl = new URL(built.url, window.location.origin).toString();\r\n      suiteState.set(tc.id, { status: \"running\", latency: 0 });\r\n      setRowUI(tc.id, {\r\n        status: \"running\",\r\n        badgeText: \"测试中\",\r\n        summary: \"正在请求…\",\r\n        latencyText: \"…\",\r\n        reqText: `${method} ${fullUrl}`,\r\n        respText: \"请求中…\",\r\n      });\r\n\r\n      const t0 = performance.now();\r\n      try {\r\n        const res = await fetch(built.url, {\r\n          method,\r\n          headers: getAuthHeaders(built.headers || {}),\r\n          body: built.body,\r\n          signal: abortSignal,\r\n        });\r\n        const elapsed = Math.round(performance.now() - t0);\r\n\r\n        if (tc.isBinaryImage) {\r\n          const ct = res.headers.get(\"content-type\") || \"\";\r\n          if (ct.startsWith(\"image/\")) {\r\n            const blob = await res.blob();\r\n            const checkRes = tc.checkBinary(blob, res);\r\n            const blobUrl = URL.createObjectURL(blob);\r\n            suiteState.set(tc.id, { status: checkRes.ok ? \"pass\" : \"fail\", latency: elapsed });\r\n            setRowUI(tc.id, {\r\n              status: checkRes.ok ? \"pass\" : \"fail\",\r\n              badgeText: checkRes.ok ? `通过 ${res.status}` : `失败 ${res.status}`,\r\n              summary: checkRes.summary,\r\n              latencyText: `${elapsed} ms`,\r\n              reqText: `${method} ${fullUrl}`,\r\n              respText: `HTTP ${res.status} ${res.statusText}\\nContent-Type: ${ct}\\nSize: ${blob.size} bytes`,\r\n              imageBlobUrl: blobUrl,\r\n            });\r\n            updateSuiteSummary();\r\n            return;\r\n          }\r\n        }\r\n\r\n        const rawText = await res.text();\r\n        let parsed = null;\r\n        let prettyText = rawText;\r\n        try {\r\n          parsed = JSON.parse(rawText);\r\n          prettyText = JSON.stringify(parsed, null, 2);\r\n          if (prettyText.length > 18000) {\r\n            prettyText = prettyText.slice(0, 18000) + \"\\n\\n... (响应过长，已截断显示前 18000 字符)\";\r\n          }\r\n        } catch {\r\n          // non-JSON text\r\n        }\r\n\r\n        let ok = res.ok;\r\n        let summary = `HTTP ${res.status}`;\r\n        if (parsed && tc.check) {\r\n          const r = tc.check(parsed, res);\r\n          ok = res.ok && r.ok;\r\n          summary = r.ok\r\n            ? r.summary\r\n            : (parsed.code !== 0 && parsed.message ? parsed.message : (r.summary || parsed.message || `HTTP ${res.status}`));\r\n        } else if (!res.ok) {\r\n          summary = parsed?.message || `HTTP ${res.status} ${res.statusText}`;\r\n        }\r\n\r\n        suiteState.set(tc.id, { status: ok ? \"pass\" : \"fail\", latency: elapsed });\r\n        setRowUI(tc.id, {\r\n          status: ok ? \"pass\" : \"fail\",\r\n          badgeText: ok ? `通过 ${res.status}` : `失败 ${res.status}`,\r\n          summary,\r\n          latencyText: `${elapsed} ms`,\r\n          reqText: `${method} ${fullUrl}`,\r\n          respText: prettyText,\r\n        });\r\n      } catch (err) {\r\n        const elapsed = Math.round(performance.now() - t0);\r\n        const aborted = err?.name === \"AbortError\";\r\n        suiteState.set(tc.id, { status: aborted ? \"skip\" : \"fail\", latency: elapsed });\r\n        setRowUI(tc.id, {\r\n          status: aborted ? \"skip\" : \"fail\",\r\n          badgeText: aborted ? \"已中止\" : \"异常\",\r\n          summary: aborted ? \"用户中止测试\" : String(err?.message || err),\r\n          latencyText: `${elapsed} ms`,\r\n          reqText: `${method} ${fullUrl}`,\r\n          respText: String(err?.stack || err),\r\n        });\r\n      }\r\n      updateSuiteSummary();\r\n    }\r\n\r\n    let runAllAbort = null;\r\n    document.getElementById(\"btnRunAll\").addEventListener(\"click\", async () => {\r\n      const btnRun = document.getElementById(\"btnRunAll\");\r\n      const btnStop = document.getElementById(\"btnStopAll\");\r\n      btnRun.disabled = true;\r\n      btnStop.disabled = false;\r\n      runAllAbort = new AbortController();\r\n\r\n      // Reset dynamic context\r\n      suiteCtx.bookId = \"\";\r\n      suiteCtx.itemIds = [];\r\n      suiteCtx.toneId = \"\";\r\n      suiteCtx.coverUrl = \"\";\r\n      suiteCtx.cssMap = \"\";\r\n\r\n      for (const tc of SUITE_CASES) {\r\n        suiteState.set(tc.id, { status: \"idle\", latency: 0 });\r\n        setRowUI(tc.id, { status: \"idle\", badgeText: \"排队中\", summary: \"等待执行…\", latencyText: \"-\" });\r\n      }\r\n      updateSuiteSummary(\"巡检进行中…\", 0);\r\n\r\n      const tStart = performance.now();\r\n      for (const tc of SUITE_CASES) {\r\n        if (runAllAbort.signal.aborted) break;\r\n        await runSingleSuiteCase(tc, runAllAbort.signal);\r\n      }\r\n      const totalMs = Math.round(performance.now() - tStart);\r\n      updateSuiteSummary(runAllAbort.signal.aborted ? \"已手动停止\" : \"全部检测完成\", totalMs);\r\n      btnRun.disabled = false;\r\n      btnStop.disabled = true;\r\n      showToast(`全接口检测结束，总耗时 ${totalMs} ms`);\r\n    });\r\n\r\n    document.getElementById(\"btnStopAll\").addEventListener(\"click\", () => {\r\n      if (runAllAbort) runAllAbort.abort();\r\n    });\r\n    document.getElementById(\"btnExpandAll\").addEventListener(\"click\", () => {\r\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.add(\"open\"));\r\n    });\r\n    document.getElementById(\"btnCollapseAll\").addEventListener(\"click\", () => {\r\n      document.querySelectorAll(\".suite-row\").forEach((r) => r.classList.remove(\"open\"));\r\n    });\r\n\r\n    // -------------------- Tab 2: Single Endpoint Debugger --------------------\r\n    const SINGLE_ENDPOINTS = [\r\n      { id: \"deviceInfo\", method: \"GET\", path: \"/api/device/info\", desc: \"设备指纹\", params: [{ name: \"init\", label: \"若未初始化则注册 (0/1)\", value: \"1\" }] },\r\n      { id: \"deviceRefresh\", method: \"POST\", path: \"/api/device/refresh\", desc: \"重置设备\", params: [] },\r\n      { id: \"health\", method: \"GET\", path: \"/api/health\", desc: \"健康检查\", params: [] },\r\n      { id: \"search\", method: \"GET\", path: \"/api/search\", desc: \"关键词搜索\", params: [\r\n        { name: \"query\", label: \"关键词 (query)\", value: \"十日终焉\" },\r\n        { name: \"passback\", label: \"分页游标 (passback)\", value: \"0\" },\r\n        { name: \"tab_type\", label: \"频道 (1书/2听/3漫/5短剧/8圈)\", value: \"1\" },\r\n        { name: \"raw\", label: \"原始响应 (0/1)\", value: \"0\" },\r\n      ]},\r\n      { id: \"landing\", method: \"GET\", path: \"/api/search/landing\", desc: \"热搜推荐\", params: [] },\r\n      { id: \"bookInfo\", method: \"GET\", path: \"/api/book/info\", desc: \"书籍详情\", params: [\r\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\r\n        { name: \"with_catalog\", label: \"附带目录 (0/1)\", value: \"0\" },\r\n      ]},\r\n      { id: \"catalog\", method: \"GET\", path: \"/api/book/catalog\", desc: \"书籍目录\", params: [\r\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\r\n      ]},\r\n      { id: \"content\", method: \"GET\", path: \"/api/chapter/content\", desc: \"单章正文\", params: [\r\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\r\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"both\" },\r\n      ]},\r\n      { id: \"batch\", method: \"GET\", path: \"/api/chapter/batch\", desc: \"批量正文\", params: [\r\n        { name: \"item_ids\", label: \"章节 ID 列表 (逗号分隔, <=30)\", value: \"\" },\r\n        { name: \"book_id\", label: \"书籍 ID\", value: \"7143038691944959011\" },\r\n        { name: \"format\", label: \"输出格式 (raw/text/both)\", value: \"text\" },\r\n      ]},\r\n      { id: \"chapterInfo\", method: \"GET\", path: \"/api/chapter/info\", desc: \"章节信息\", params: [\r\n        { name: \"item_ids\", label: \"章节 ID (逗号分隔, <=100)\", value: \"\" },\r\n      ]},\r\n      { id: \"tones\", method: \"GET\", path: \"/api/audio/tones\", desc: \"听书音色\", params: [\r\n        { name: \"book_id\", label: \"书籍 ID (book_id)\", value: \"7143038691944959011\" },\r\n      ]},\r\n      { id: \"playinfo\", method: \"GET\", path: \"/api/audio/playinfo\", desc: \"听书地址\", params: [\r\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\r\n        { name: \"book_id\", label: \"书籍 ID (可选, 用于自动匹配音色)\", value: \"\" },\r\n        { name: \"tone_id\", label: \"音色 ID (0=真人/自动)\", value: \"0\" },\r\n      ]},\r\n      { id: \"audioStream\", method: \"GET\", path: \"/api/audio/stream\", desc: \"听书音频流(.m4a)\", params: [\r\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\r\n        { name: \"book_id\", label: \"书籍 ID (可选)\", value: \"\" },\r\n        { name: \"tone_id\", label: \"音色 ID (0=自动)\", value: \"0\" },\r\n      ]},\r\n      { id: \"audioHls\", method: \"GET\", path: \"/api/audio/play.m3u8\", desc: \"听书 HLS 分片列表(.m3u8)\", params: [\r\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\r\n        { name: \"book_id\", label: \"书籍 ID (可选)\", value: \"\" },\r\n        { name: \"tone_id\", label: \"音色 ID (0=自动)\", value: \"0\" },\r\n      ]},\r\n      { id: \"timepoint\", method: \"GET\", path: \"/api/audio/timepoint\", desc: \"听书时间点\", params: [\r\n        { name: \"item_id\", label: \"章节 ID (item_id)\", value: \"\" },\r\n        { name: \"tone_id\", label: \"音色 ID (tone_id)\", value: \"1\" },\r\n      ]},\r\n      { id: \"videoPlayinfo\", method: \"GET\", path: \"/api/video/playinfo\", desc: \"短剧播放信息\", params: [\r\n        { name: \"item_id\", label: \"剧集 item_id\", value: \"\" },\r\n        { name: \"series_id\", label: \"短剧 series_id (可选)\", value: \"\" },\r\n        { name: \"index\", label: \"集数索引 (0-based)\", value: \"0\" },\r\n        { name: \"quality\", label: \"清晰度 (360p/480p/540p/720p/1080p)\", value: \"\" },\r\n      ]},\r\n      { id: \"videoHls\", method: \"GET\", path: \"/api/video/play.m3u8\", desc: \"短剧 HLS 分片列表(.m3u8)\", params: [\r\n        { name: \"item_id\", label: \"剧集 item_id\", value: \"\" },\r\n        { name: \"series_id\", label: \"短剧 series_id (可选)\", value: \"\" },\r\n        { name: \"index\", label: \"集数索引 (0-based)\", value: \"0\" },\r\n        { name: \"quality\", label: \"清晰度 (可选, 建议 720p/540p)\", value: \"\" },\r\n      ]},\r\n      { id: \"videoStream\", method: \"GET\", path: \"/api/video/stream\", desc: \"短剧视频流(.mp4)\", params: [\r\n        { name: \"item_id\", label: \"剧集 item_id\", value: \"\" },\r\n        { name: \"series_id\", label: \"短剧 series_id (可选)\", value: \"\" },\r\n        { name: \"index\", label: \"集数索引 (0-based)\", value: \"0\" },\r\n        { name: \"quality\", label: \"清晰度 (可选)\", value: \"\" },\r\n      ]},\r\n      { id: \"comicImg\", method: \"GET\", path: \"/api/comic/image\", desc: \"漫画图代理\", params: [\r\n        { name: \"url\", label: \"官方图片 URL\", value: \"\" },\r\n        { name: \"key\", label: \"AES-GCM 十六进制密钥 (可选)\", value: \"\" },\r\n      ]},\r\n      { id: \"font\", method: \"GET\", path: \"/api/font/decrypt\", desc: \"字体解密\", params: [\r\n        { name: \"text\", label: \"密文 (text)\", value: \"\\ue3e8\\ue3e9\\ue3ea\" },\r\n        { name: \"font_id\", label: \"码表 ID\", value: \"DNMrHsV173Pd4pgy\" },\r\n      ]},\r\n      { id: \"css\", method: \"GET\", path: \"/api/book/css\", desc: \"书籍样式表\", params: [\r\n        { name: \"uri\", label: \"CSS 路径 (uri)\", value: \"\" },\r\n        { name: \"css_map\", label: \"或 css_map JSON\", value: \"\" },\r\n        { name: \"scope\", label: \"作用域选择器 (可选)\", value: \"#reader\" },\r\n      ]},\r\n      { id: \"legadoSource\", method: \"GET\", path: \"/api/legado.json\", desc: \"Legado 书源\", params: [] },\r\n      { id: \"legadoDirectSource\", method: \"GET\", path: \"/api/legado-direct.json\", desc: \"Legado 本机直连书源 (2B)\", params: [] },\r\n      { id: \"legadoESource\", method: \"GET\", path: \"/api/legado-e.json\", desc: \"legado-E 全媒体书源\", params: [] },\r\n      { id: \"userscript\", method: \"GET\", path: \"/api/fqweb-edge-helper.user.js\", desc: \"油猴脚本\", params: [] },\r\n      { id: \"catList\", method: \"GET\", path: \"/api/category/list\", desc: \"分类列表\", params: [\r\n        { name: \"gender\", label: \"频道 (1男/0女/2出版/all)\", value: \"1\" },\r\n        { name: \"type\", label: \"类型 (novel/audio/comic/drama/publish)\", value: \"novel\" },\r\n        { name: \"source\", label: \"来源 (app/web)\", value: \"app\" },\r\n      ]},\r\n      { id: \"catBooks\", method: \"GET\", path: \"/api/category/books\", desc: \"分类书单\", params: [\r\n        { name: \"category_id\", label: \"分类 ID (如 7=玄幻, 261=都市日常)\", value: \"7\" },\r\n        { name: \"gender\", label: \"频道 (1男/0女/2出版)\", value: \"1\" },\r\n        { name: \"type\", label: \"类型 (novel/audio/comic/drama/publish)\", value: \"novel\" },\r\n        { name: \"source\", label: \"来源 (app/web/auto)\", value: \"app\" },\r\n        { name: \"status\", label: \"状态 (all/0完结/1连载/3今日更新)\", value: \"all\" },\r\n        { name: \"word_count\", label: \"字数 (lt30/gt30/gt50/gt100/gt200/gt300)\", value: \"all\" },\r\n        { name: \"sort\", label: \"排序 (default/hot/new/score/word)\", value: \"default\" },\r\n        { name: \"page\", label: \"页码\", value: \"1\" },\r\n        { name: \"limit\", label: \"每页条数 (<=100)\", value: \"20\" },\r\n      ]},\r\n    ];\r\n\r\n    let activeSingle = SINGLE_ENDPOINTS[0];\r\n    const singleListEl = document.getElementById(\"singleEpList\");\r\n    const singleParamsEl = document.getElementById(\"singleParams\");\r\n\r\n    function buildSingleUrl() {\r\n      const u = new URL(activeSingle.path, window.location.origin);\r\n      if (activeSingle.method === \"GET\") {\r\n        singleParamsEl.querySelectorAll(\"input\").forEach((inp) => {\r\n          const val = inp.value.trim();\r\n          if (val !== \"\") u.searchParams.set(inp.dataset.name, val);\r\n        });\r\n      }\r\n      return u.toString();\r\n    }\r\n\r\n    function selectSingle(ep) {\r\n      activeSingle = ep;\r\n      document.getElementById(\"singleTitle\").textContent = `${ep.desc} (${ep.method} ${ep.path})`;\r\n      singleListEl.querySelectorAll(\".ep-item\").forEach((b) => b.classList.toggle(\"active\", b.dataset.id === ep.id));\r\n      singleParamsEl.innerHTML = \"\";\r\n      if (!ep.params.length) {\r\n        singleParamsEl.innerHTML = '<div class=\"sub\">该接口无需查询参数</div>';\r\n      } else {\r\n        for (const p of ep.params) {\r\n          const wrap = document.createElement(\"div\");\r\n          const defaultVal =\r\n            p.value ||\r\n            (p.name === \"item_id\" && suiteCtx.itemIds[0]) ||\r\n            (p.name === \"item_ids\" && suiteCtx.itemIds.slice(0, 2).join(\",\")) ||\r\n            (p.name === \"tone_id\" && suiteCtx.toneId) ||\r\n            (p.name === \"url\" && suiteCtx.coverUrl) ||\r\n            \"\";\r\n          wrap.innerHTML = `<label>${escapeHtml(p.label)}</label><input data-name=\"${escapeHtml(p.name)}\" value=\"${escapeHtml(defaultVal)}\" />`;\r\n          wrap.querySelector(\"input\").addEventListener(\"input\", () => {\r\n            document.getElementById(\"singlePreviewUrl\").textContent = `${activeSingle.method} ${buildSingleUrl()}`;\r\n          });\r\n          singleParamsEl.appendChild(wrap);\r\n        }\r\n      }\r\n      document.getElementById(\"singlePreviewUrl\").textContent = `${ep.method} ${buildSingleUrl()}`;\r\n    }\r\n\r\n    for (const ep of SINGLE_ENDPOINTS) {\r\n      const btn = document.createElement(\"button\");\r\n      btn.type = \"button\";\r\n      btn.className = \"ep-item\";\r\n      btn.dataset.id = ep.id;\r\n      btn.innerHTML = `<span class=\"method-tag ${ep.method === \"POST\" ? \"post\" : \"\"}\">${ep.method}</span><span>${escapeHtml(ep.path)}</span><span class=\"desc\">${escapeHtml(ep.desc)}</span>`;\r\n      btn.addEventListener(\"click\", () => selectSingle(ep));\r\n      singleListEl.appendChild(btn);\r\n    }\r\n\r\n    document.getElementById(\"btnSendSingle\").addEventListener(\"click\", async (e) => {\r\n      const btn = e.currentTarget;\r\n      btn.disabled = true;\r\n      const statusEl = document.getElementById(\"singleStatus\");\r\n      const latencyEl = document.getElementById(\"singleLatency\");\r\n      const outEl = document.getElementById(\"singleOutput\");\r\n      const imgWrap = document.getElementById(\"singleImageWrap\");\r\n      imgWrap.innerHTML = \"\";\r\n      statusEl.textContent = \"请求中…\";\r\n      latencyEl.textContent = \"\";\r\n      const t0 = performance.now();\r\n      try {\r\n        const res = await fetch(buildSingleUrl(), {\r\n          method: activeSingle.method,\r\n          headers: getAuthHeaders(),\r\n        });\r\n        const elapsed = Math.round(performance.now() - t0);\r\n        latencyEl.textContent = `${elapsed} ms`;\r\n        statusEl.textContent = `HTTP ${res.status} ${res.statusText}`;\r\n        statusEl.style.color = res.ok ? \"#4ade80\" : \"#f87171\";\r\n\r\n        const ct = res.headers.get(\"content-type\") || \"\";\r\n        if (ct.startsWith(\"image/\")) {\r\n          const blob = await res.blob();\r\n          const img = document.createElement(\"img\");\r\n          img.src = URL.createObjectURL(blob);\r\n          img.className = \"img-preview\";\r\n          imgWrap.appendChild(img);\r\n          outEl.textContent = `Content-Type: ${ct}\\nSize: ${blob.size} bytes`;\r\n        } else {\r\n          const txt = await res.text();\r\n          if (ct.includes(\"application/json\")) {\r\n            const parsed = JSON.parse(txt);\r\n            outEl.textContent = JSON.stringify(parsed, null, 2);\r\n            if ((activeSingle.path === \"/api/device/info\" || activeSingle.path === \"/api/device/refresh\") && parsed?.code === 0) {\r\n              renderDeviceStatus(parsed.data);\r\n            }\r\n          } else {\r\n            outEl.textContent = txt;\r\n          }\r\n        }\r\n      } catch (err) {\r\n        statusEl.textContent = \"请求异常\";\r\n        statusEl.style.color = \"#f87171\";\r\n        outEl.textContent = String(err);\r\n      } finally {\r\n        btn.disabled = false;\r\n      }\r\n    });\r\n\r\n    // -------------------- Pure-JS ISO/IEC 18004 QR Code (EC Level M, V1-V10) --------------------\r\n    const QR_V_TABLE = [\r\n      null,\r\n      { ec: 10, blocks: [[1, 16]], align: [] },\r\n      { ec: 16, blocks: [[1, 28]], align: [6, 18] },\r\n      { ec: 26, blocks: [[1, 44]], align: [6, 22] },\r\n      { ec: 18, blocks: [[2, 32]], align: [6, 26] },\r\n      { ec: 24, blocks: [[2, 43]], align: [6, 30] },\r\n      { ec: 16, blocks: [[4, 27]], align: [6, 34] },\r\n      { ec: 18, blocks: [[4, 31]], align: [6, 22, 38], vbits: 0x07c94 },\r\n      { ec: 22, blocks: [[2, 38], [2, 39]], align: [6, 24, 42], vbits: 0x085bc },\r\n      { ec: 22, blocks: [[3, 36], [2, 37]], align: [6, 26, 46], vbits: 0x09a99 },\r\n      { ec: 26, blocks: [[4, 43], [1, 44]], align: [6, 28, 50], vbits: 0x0a4d3 },\r\n    ];\r\n\r\n    const GF_EXP = new Uint8Array(512);\r\n    const GF_LOG = new Uint8Array(256);\r\n    (() => {\r\n      let x = 1;\r\n      for (let i = 0; i < 255; i++) {\r\n        GF_EXP[i] = x;\r\n        GF_LOG[x] = i;\r\n        x <<= 1;\r\n        if (x & 0x100) x ^= 0x11d;\r\n      }\r\n      for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];\r\n    })();\r\n\r\n    function gfMul(a, b) {\r\n      return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];\r\n    }\r\n\r\n    function rsCompute(data, ecLen) {\r\n      let gen = [1];\r\n      for (let i = 0; i < ecLen; i++) {\r\n        const next = new Array(gen.length + 1).fill(0);\r\n        const factor = GF_EXP[i];\r\n        for (let j = 0; j < gen.length; j++) {\r\n          next[j] ^= gen[j];\r\n          next[j + 1] ^= gfMul(gen[j], factor);\r\n        }\r\n        gen = next;\r\n      }\r\n      const rem = new Uint8Array(ecLen);\r\n      for (let i = 0; i < data.length; i++) {\r\n        const coef = data[i] ^ rem[0];\r\n        rem.copyWithin(0, 1);\r\n        rem[ecLen - 1] = 0;\r\n        if (coef !== 0) {\r\n          for (let j = 0; j < ecLen; j++) {\r\n            rem[j] ^= gfMul(gen[j + 1], coef);\r\n          }\r\n        }\r\n      }\r\n      return rem;\r\n    }\r\n\r\n    function qrFormatBits(mask) {\r\n      let d = mask & 7;\r\n      let rem = d << 10;\r\n      for (let i = 14; i >= 10; i--) {\r\n        if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);\r\n      }\r\n      return ((d << 10) | rem) ^ 0x5412;\r\n    }\r\n\r\n    function encodeQrMatrix(text) {\r\n      const payload = new TextEncoder().encode(text);\r\n      let version = 0;\r\n      let totalDataBytes = 0;\r\n      for (let v = 1; v < QR_V_TABLE.length; v++) {\r\n        const cap = QR_V_TABLE[v].blocks.reduce((s, [cnt, dc]) => s + cnt * dc, 0);\r\n        const headerBits = 4 + (v <= 9 ? 8 : 16);\r\n        if (headerBits + payload.length * 8 <= cap * 8) {\r\n          version = v;\r\n          totalDataBytes = cap;\r\n          break;\r\n        }\r\n      }\r\n      if (!version) return null;\r\n\r\n      const info = QR_V_TABLE[version];\r\n      const bits = [];\r\n      const pushBits = (val, len) => {\r\n        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);\r\n      };\r\n      pushBits(0b0100, 4);\r\n      pushBits(payload.length, version <= 9 ? 8 : 16);\r\n      for (const b of payload) pushBits(b, 8);\r\n      const maxBits = totalDataBytes * 8;\r\n      for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);\r\n      while (bits.length % 8 !== 0) bits.push(0);\r\n      const padBytes = [0xec, 0x11];\r\n      let padIdx = 0;\r\n      while (bits.length < maxBits) {\r\n        pushBits(padBytes[padIdx++ & 1], 8);\r\n      }\r\n\r\n      const dataBytes = new Uint8Array(totalDataBytes);\r\n      for (let i = 0; i < totalDataBytes; i++) {\r\n        let b = 0;\r\n        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];\r\n        dataBytes[i] = b;\r\n      }\r\n\r\n      const dataBlocks = [];\r\n      const ecBlocks = [];\r\n      let off = 0;\r\n      for (const [cnt, dc] of info.blocks) {\r\n        for (let k = 0; k < cnt; k++) {\r\n          const blk = dataBytes.subarray(off, off + dc);\r\n          off += dc;\r\n          dataBlocks.push(blk);\r\n          ecBlocks.push(rsCompute(blk, info.ec));\r\n        }\r\n      }\r\n\r\n      const codewords = [];\r\n      const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));\r\n      for (let i = 0; i < maxDataLen; i++) {\r\n        for (const blk of dataBlocks) if (i < blk.length) codewords.push(blk[i]);\r\n      }\r\n      for (let i = 0; i < info.ec; i++) {\r\n        for (const blk of ecBlocks) codewords.push(blk[i]);\r\n      }\r\n\r\n      const size = version * 4 + 17;\r\n      const mat = Array.from({ length: size }, () => new Uint8Array(size));\r\n      const func = Array.from({ length: size }, () => new Uint8Array(size));\r\n\r\n      const setFunc = (r, c, dark) => {\r\n        if (r < 0 || c < 0 || r >= size || c >= size) return;\r\n        mat[r][c] = dark ? 1 : 0;\r\n        func[r][c] = 1;\r\n      };\r\n\r\n      const drawFinder = (tr, tc) => {\r\n        for (let dr = -1; dr <= 7; dr++) {\r\n          for (let dc = -1; dc <= 7; dc++) {\r\n            const inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;\r\n            const dark =\r\n              inside &&\r\n              (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));\r\n            setFunc(tr + dr, tc + dc, dark);\r\n          }\r\n        }\r\n      };\r\n\r\n      drawFinder(0, 0);\r\n      drawFinder(0, size - 7);\r\n      drawFinder(size - 7, 0);\r\n\r\n      for (let i = 8; i < size - 8; i++) {\r\n        setFunc(6, i, i % 2 === 0);\r\n        setFunc(i, 6, i % 2 === 0);\r\n      }\r\n\r\n      for (const ar of info.align) {\r\n        for (const ac of info.align) {\r\n          if (func[ar][ac]) continue;\r\n          for (let dr = -2; dr <= 2; dr++) {\r\n            for (let dc = -2; dc <= 2; dc++) {\r\n              setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);\r\n            }\r\n          }\r\n        }\r\n      }\r\n\r\n      setFunc(size - 8, 8, true);\r\n      for (let i = 0; i < 9; i++) {\r\n        if (i !== 6) {\r\n          func[8][i] = 1;\r\n          func[i][8] = 1;\r\n        }\r\n      }\r\n      for (let i = 0; i < 8; i++) {\r\n        func[8][size - 1 - i] = 1;\r\n        func[size - 1 - i][8] = 1;\r\n      }\r\n\r\n      if (info.vbits) {\r\n        for (let i = 0; i < 18; i++) {\r\n          const bit = (info.vbits >>> i) & 1;\r\n          const a = Math.floor(i / 3);\r\n          const b = size - 11 + (i % 3);\r\n          setFunc(a, b, bit);\r\n          setFunc(b, a, bit);\r\n        }\r\n      }\r\n\r\n      let bitIdx = 0;\r\n      const totalStreamBits = codewords.length * 8;\r\n      for (let right = size - 1; right >= 1; right -= 2) {\r\n        if (right === 6) right = 5;\r\n        const upward = (((size - 1 - right) >> 1) & 1) === 0;\r\n        for (let step = 0; step < size; step++) {\r\n          const r = upward ? size - 1 - step : step;\r\n          for (let dx = 0; dx < 2; dx++) {\r\n            const c = right - dx;\r\n            if (func[r][c]) continue;\r\n            let bit = 0;\r\n            if (bitIdx < totalStreamBits) {\r\n              bit = (codewords[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1;\r\n              bitIdx++;\r\n            }\r\n            mat[r][c] = bit;\r\n          }\r\n        }\r\n      }\r\n\r\n      const maskCond = (m, r, c) => {\r\n        switch (m) {\r\n          case 0: return (r + c) % 2 === 0;\r\n          case 1: return r % 2 === 0;\r\n          case 2: return c % 3 === 0;\r\n          case 3: return (r + c) % 3 === 0;\r\n          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;\r\n          case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;\r\n          case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;\r\n          case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;\r\n          default: return false;\r\n        }\r\n      };\r\n\r\n      const applyFormat = (grid, mask) => {\r\n        const fb = qrFormatBits(mask);\r\n        for (let i = 0; i < 6; i++) grid[8][i] = (fb >>> (14 - i)) & 1;\r\n        grid[8][7] = (fb >>> 8) & 1;\r\n        grid[8][8] = (fb >>> 7) & 1;\r\n        grid[7][8] = (fb >>> 6) & 1;\r\n        for (let i = 0; i < 6; i++) grid[5 - i][8] = (fb >>> (5 - i)) & 1;\r\n        for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (fb >>> i) & 1;\r\n        for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (fb >>> (14 - i)) & 1;\r\n      };\r\n\r\n      const penaltyScore = (grid) => {\r\n        let score = 0;\r\n        let darkCount = 0;\r\n        for (let r = 0; r < size; r++) {\r\n          let run = 1;\r\n          for (let c = 0; c < size; c++) {\r\n            if (grid[r][c]) darkCount++;\r\n            if (c > 0) {\r\n              if (grid[r][c] === grid[r][c - 1]) {\r\n                run++;\r\n                if (run === 5) score += 3;\r\n                else if (run > 5) score += 1;\r\n              } else {\r\n                run = 1;\r\n              }\r\n            }\r\n          }\r\n        }\r\n        for (let c = 0; c < size; c++) {\r\n          let run = 1;\r\n          for (let r = 1; r < size; r++) {\r\n            if (grid[r][c] === grid[r - 1][c]) {\r\n              run++;\r\n              if (run === 5) score += 3;\r\n              else if (run > 5) score += 1;\r\n            } else {\r\n              run = 1;\r\n            }\r\n          }\r\n        }\r\n        for (let r = 0; r < size - 1; r++) {\r\n          for (let c = 0; c < size - 1; c++) {\r\n            const v = grid[r][c];\r\n            if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) score += 3;\r\n          }\r\n        }\r\n        const pct = (darkCount * 100) / (size * size);\r\n        score += Math.floor(Math.abs(pct - 50) / 5) * 10;\r\n        return score;\r\n      };\r\n\r\n      let bestGrid = null;\r\n      let bestScore = Infinity;\r\n      for (let m = 0; m < 8; m++) {\r\n        const g = mat.map((row, r) => {\r\n          const copy = new Uint8Array(row);\r\n          for (let c = 0; c < size; c++) {\r\n            if (!func[r][c] && maskCond(m, r, c)) copy[c] ^= 1;\r\n          }\r\n          return copy;\r\n        });\r\n        applyFormat(g, m);\r\n        const sc = penaltyScore(g);\r\n        if (sc < bestScore) {\r\n          bestScore = sc;\r\n          bestGrid = g;\r\n        }\r\n      }\r\n      return bestGrid;\r\n    }\r\n\r\n    function renderQrSvg(text) {\r\n      const grid = encodeQrMatrix(text);\r\n      if (!grid) {\r\n        return `<div style=\"color:#0f172a;font-size:11px;text-align:center;padding:8px;\">链接过长，请取消附带密钥或直接复制链接</div>`;\r\n      }\r\n      const n = grid.length;\r\n      const quiet = 4;\r\n      const dim = n + quiet * 2;\r\n      const paths = [];\r\n      for (let r = 0; r < n; r++) {\r\n        for (let c = 0; c < n; c++) {\r\n          if (grid[r][c]) {\r\n            paths.push(`M${c + quiet},${r + quiet}h1v1h-1z`);\r\n          }\r\n        }\r\n      }\r\n      return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${dim} ${dim}\" shape-rendering=\"crispEdges\"><rect width=\"${dim}\" height=\"${dim}\" fill=\"#ffffff\"/><path d=\"${paths.join(\"\")}\" fill=\"#0f172a\"/></svg>`;\r\n    }\r\n\r\n    // -------------------- Client Distribution Panel (Legado & Userscript) --------------------\r\n    let qrMode = \"scheme\";\r\n\r\n    function getClientUrls() {\r\n      const origin = window.location.origin;\r\n      const embedKey = document.getElementById(\"chkEmbedApiKey\")?.checked;\r\n      const key = embedKey ? (apiKeyInput.value || \"\").trim() : \"\";\r\n      const qs = key ? `?api_key=${encodeURIComponent(key)}` : \"\";\r\n      const legadoJsonUrl = `${origin}/api/legado.json${qs}`;\r\n      const legadoDownloadUrl = `${origin}/api/legado.json${key ? `?api_key=${encodeURIComponent(key)}&download=1` : \"?download=1\"}`;\r\n      const legadoSchemeUrl = `legado://import/bookSource?src=${encodeURIComponent(legadoJsonUrl)}`;\r\n      const legadoDirectJsonUrl = `${origin}/api/legado-direct.json${qs}`;\r\n      const legadoDirectDownloadUrl = `${origin}/api/legado-direct.json${key ? `?api_key=${encodeURIComponent(key)}&download=1` : \"?download=1\"}`;\r\n      const legadoDirectSchemeUrl = `legado://import/bookSource?src=${encodeURIComponent(legadoDirectJsonUrl)}`;\r\n      const legadoEJsonUrl = `${origin}/api/legado-e.json${qs}`;\r\n      const legadoEDownloadUrl = `${origin}/api/legado-e.json${key ? `?api_key=${encodeURIComponent(key)}&download=1` : \"?download=1\"}`;\r\n      const legadoESchemeUrl = `legado://import/bookSource?src=${encodeURIComponent(legadoEJsonUrl)}`;\r\n      const userscriptUrl = `${origin}/api/fqweb-edge-helper.user.js${qs}`;\r\n      return {\r\n        legadoJsonUrl, legadoDownloadUrl, legadoSchemeUrl,\r\n        legadoDirectJsonUrl, legadoDirectDownloadUrl, legadoDirectSchemeUrl,\r\n        legadoEJsonUrl, legadoEDownloadUrl, legadoESchemeUrl,\r\n        userscriptUrl,\r\n      };\r\n    }\r\n\r\n    let qrDirectMode = \"scheme\";\r\n    let qrEMode = \"scheme\";\r\n\r\n    function refreshClientLinks() {\r\n      const {\r\n        legadoJsonUrl, legadoDownloadUrl, legadoSchemeUrl,\r\n        legadoDirectJsonUrl, legadoDirectDownloadUrl, legadoDirectSchemeUrl,\r\n        legadoEJsonUrl, legadoEDownloadUrl, legadoESchemeUrl,\r\n        userscriptUrl,\r\n      } = getClientUrls();\r\n      document.getElementById(\"legadoUrlText\").textContent = legadoJsonUrl;\r\n      document.getElementById(\"btnLegadoImport\").href = legadoSchemeUrl;\r\n      document.getElementById(\"btnDownloadLegado\").href = legadoDownloadUrl;\r\n\r\n      document.getElementById(\"legadoDirectUrlText\").textContent = legadoDirectJsonUrl;\r\n      document.getElementById(\"btnLegadoDirectImport\").href = legadoDirectSchemeUrl;\r\n      document.getElementById(\"btnDownloadLegadoDirect\").href = legadoDirectDownloadUrl;\r\n\r\n      document.getElementById(\"legadoEUrlText\").textContent = legadoEJsonUrl;\r\n      document.getElementById(\"btnLegadoEImport\").href = legadoESchemeUrl;\r\n      document.getElementById(\"btnDownloadLegadoE\").href = legadoEDownloadUrl;\r\n\r\n      document.getElementById(\"userscriptUrlText\").textContent = userscriptUrl;\r\n      document.getElementById(\"btnInstallUserscript\").href = userscriptUrl;\r\n\r\n      const qrPayload = qrMode === \"scheme\" ? legadoSchemeUrl : legadoJsonUrl;\r\n      document.getElementById(\"legadoQrBox\").innerHTML = renderQrSvg(qrPayload);\r\n      document.getElementById(\"qrModeHint\").textContent =\r\n        qrMode === \"scheme\" ? \"阅读 App「扫码导入」直达\" : \"书源 JSON 直链二维码\";\r\n\r\n      const qrDirectPayload = qrDirectMode === \"scheme\" ? legadoDirectSchemeUrl : legadoDirectJsonUrl;\r\n      document.getElementById(\"legadoDirectQrBox\").innerHTML = renderQrSvg(qrDirectPayload);\r\n      document.getElementById(\"qrDirectModeHint\").textContent =\r\n        qrDirectMode === \"scheme\" ? \"阅读 App「扫码导入」直达\" : \"直连版 JSON 直链二维码\";\r\n\r\n      const qrEPayload = qrEMode === \"scheme\" ? legadoESchemeUrl : legadoEJsonUrl;\r\n      document.getElementById(\"legadoEQrBox\").innerHTML = renderQrSvg(qrEPayload);\r\n      document.getElementById(\"qrEModeHint\").textContent =\r\n        qrEMode === \"scheme\" ? \"legado-E「扫码导入」直达\" : \"legado-E JSON 直链二维码\";\r\n    }\r\n\r\n    async function copyToClipboard(text, okMsg) {\r\n      try {\r\n        if (navigator.clipboard?.writeText) {\r\n          await navigator.clipboard.writeText(text);\r\n        } else {\r\n          const ta = document.createElement(\"textarea\");\r\n          ta.value = text;\r\n          document.body.appendChild(ta);\r\n          ta.select();\r\n          document.execCommand(\"copy\");\r\n          ta.remove();\r\n        }\r\n        showToast(okMsg);\r\n      } catch {\r\n        showToast(\"复制失败，请手动选中复制\");\r\n      }\r\n    }\r\n\r\n    document.querySelectorAll(\"#qrModeTabs .qr-mode-btn\").forEach((btn) => {\r\n      btn.addEventListener(\"click\", () => {\r\n        qrMode = btn.dataset.mode || \"scheme\";\r\n        document.querySelectorAll(\"#qrModeTabs .qr-mode-btn\").forEach((b) =>\r\n          b.classList.toggle(\"active\", b === btn)\r\n        );\r\n        refreshClientLinks();\r\n      });\r\n    });\r\n\r\n    document.querySelectorAll(\"#qrDirectModeTabs .qr-mode-btn\").forEach((btn) => {\r\n      btn.addEventListener(\"click\", () => {\r\n        qrDirectMode = btn.dataset.mode || \"scheme\";\r\n        document.querySelectorAll(\"#qrDirectModeTabs .qr-mode-btn\").forEach((b) =>\r\n          b.classList.toggle(\"active\", b === btn)\r\n        );\r\n        refreshClientLinks();\r\n      });\r\n    });\r\n\r\n    document.querySelectorAll(\"#qrEModeTabs .qr-mode-btn\").forEach((btn) => {\r\n      btn.addEventListener(\"click\", () => {\r\n        qrEMode = btn.dataset.mode || \"scheme\";\r\n        document.querySelectorAll(\"#qrEModeTabs .qr-mode-btn\").forEach((b) =>\r\n          b.classList.toggle(\"active\", b === btn)\r\n        );\r\n        refreshClientLinks();\r\n      });\r\n    });\r\n\r\n    document.getElementById(\"chkEmbedApiKey\").addEventListener(\"change\", refreshClientLinks);\r\n    apiKeyInput.addEventListener(\"input\", () => {\r\n      if (document.getElementById(\"chkEmbedApiKey\").checked) refreshClientLinks();\r\n    });\r\n\r\n    document.getElementById(\"btnCopyLegado\").addEventListener(\"click\", () => {\r\n      copyToClipboard(getClientUrls().legadoJsonUrl, \"已复制 Legado 书源链接\");\r\n    });\r\n\r\n    document.getElementById(\"btnCopyLegadoDirect\").addEventListener(\"click\", () => {\r\n      copyToClipboard(getClientUrls().legadoDirectJsonUrl, \"已复制 Legado 本机直连书源 (2B) 链接\");\r\n    });\r\n\r\n    document.getElementById(\"btnCopyLegadoE\").addEventListener(\"click\", () => {\r\n      copyToClipboard(getClientUrls().legadoEJsonUrl, \"已复制 legado-E 全媒体书源链接\");\r\n    });\r\n\r\n    document.getElementById(\"btnCopyUserscript\").addEventListener(\"click\", () => {\r\n      copyToClipboard(getClientUrls().userscriptUrl, \"已复制油猴脚本安装链接\");\r\n    });\r\n\r\n    // -------------------- Bootstrap --------------------\r\n    refreshClientLinks();\r\n    renderSuiteSkeleton();\r\n    selectSingle(SINGLE_ENDPOINTS[0]);\r\n    loadDeviceInfo(false);\r\n  </script>\r\n</body>\r\n</html>\r\n";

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
// Request signing (x-argus, x-ladon, x-gorgon, x-helios, x-medusa, x-khronos, x-ss-req-ticket, X-SS-STUB)
// Supports both legacy v04.04.05 (x-argus/x-ladon) and current v04.06.04 (x-gorgon/x-helios/x-medusa)
// Fanqie Novel App gateway signatures using pure Web Crypto, BigInt, and synchronous MD5/SM3.

const WIRE_VARINT = 0;
const WIRE_BYTES = 2;
const WIRE_FIXED32 = 5;

const MASK32 = 0xffffffff;
const MASK64 = 0xffffffffffffffffn;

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
  writeVarint64(value) {
    let v = BigInt(value) & MASK64;
    while (v > 127n) {
      this.buf.push(Number(v & 127n) | 128);
      v >>= 7n;
    }
    this.buf.push(Number(v));
    return this;
  }
  writeKey(fieldNumber, wireType) {
    return this.writeVarint((fieldNumber << 3) | wireType);
  }
  varint(fieldNumber, value) {
    return this.writeKey(fieldNumber, WIRE_VARINT).writeVarint(value);
  }
  sint64(fieldNumber, value) {
    const v = BigInt(value);
    const zigzag = ((v << 1n) & MASK64) ^ (v < 0n ? MASK64 : 0n);
    return this.writeKey(fieldNumber, WIRE_VARINT).writeVarint64(zigzag);
  }
  fixed32(fieldNumber, value) {
    this.writeKey(fieldNumber, WIRE_FIXED32);
    const v = value >>> 0;
    this.buf.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255);
    return this;
  }
  float32(fieldNumber, value) {
    this.writeKey(fieldNumber, WIRE_FIXED32);
    const tmp = new ArrayBuffer(4);
    new DataView(tmp).setFloat32(0, value, true);
    const b = new Uint8Array(tmp);
    this.buf.push(b[0], b[1], b[2], b[3]);
    return this;
  }
  bytes(fieldNumber, data, skipEmpty = false) {
    if (skipEmpty && (!data || data.length === 0)) return this;
    this.writeKey(fieldNumber, WIRE_BYTES).writeVarint(data.length);
    for (let i = 0; i < data.length; i++) {
      this.buf.push(data[i] & 255);
    }
    return this;
  }
  string(fieldNumber, value, skipEmpty = false) {
    return this.bytes(fieldNumber, new TextEncoder().encode(value), skipEmpty);
  }
  message(fieldNumber, build, skipEmpty = false) {
    const sub = new ProtobufWriter();
    build(sub);
    return this.bytes(fieldNumber, sub.toBytes(), skipEmpty);
  }
  toBytes() {
    return Uint8Array.from(this.buf);
  }
}

// ----------------------------- 32/64-bit Primitives -----------------------------

function rol32(v, n) {
  const s = n & 31;
  const u = v >>> 0;
  return s === 0 ? u : ((u << s) | (u >>> (32 - s))) >>> 0;
}

function ror32(v, n) {
  const s = n & 31;
  const u = v >>> 0;
  return s === 0 ? u : ((u >>> s) | (u << (32 - s))) >>> 0;
}

function ror64(v, n) {
  const u = v & MASK64;
  const s = BigInt(n & 63);
  if (s === 0n) return u;
  return ((u >> s) | (u << (64n - s))) & MASK64;
}

function le32(v) {
  const u = v >>> 0;
  return new Uint8Array([u & 255, (u >>> 8) & 255, (u >>> 16) & 255, (u >>> 24) & 255]);
}

function be32(v) {
  const u = v >>> 0;
  return new Uint8Array([(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255]);
}

function bitReverse8(v) {
  let r = 0;
  for (let i = 0; i < 8; i++) {
    r = ((r << 1) | ((v >>> i) & 1)) & 0xff;
  }
  return r;
}

function concatBytes(...parts) {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function decodeStub(xssStub) {
  const bytes = new Uint8Array(16);
  if (xssStub && xssStub.length >= 32) {
    for (let i = 0; i < 16; i++) {
      bytes[i] = parseInt(xssStub.slice(i * 2, i * 2 + 2), 16) & 255;
    }
  }
  return bytes;
}

// ----------------------------- Simon (for x-argus) -----------------------------

const SIMON_ROUNDS = 72;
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

// ----------------------------- x-gorgon / x-helios / x-medusa (v04.06.04) -----------------------------

const GORGON_SDK_VERSION = 67503104; // 0x04060100
const MEDUSA_CHANNEL_ID = "1588093228";
const MEDUSA_SIGN_KEY = new Uint8Array(
  unhex("8ebdfa3806ecc5cee79423e6029ed82540bc2218bb7eaef71cb691f7aa8aa2f5")
);
const MEDUSA_AES_KEY = new Uint8Array(unhex("f1593376766ea98d34f31b057a9d5be4"));
const MEDUSA_AES_IV = new Uint8Array(unhex("1fe109a4125283f418de9e051a969e12"));

const MEDUSA_SBOX = new Uint8Array(
  b64decode(
    "+n0Ia5xZs0sEXznQOEqRmQBnpiCf9U2Ccybu3xhmgzOAAxn72f6uqqmwUsYL83klTni0NqxdGieeiNu9PGPsSRXBMB/cuFbUbM3KCUPINaPvHvSW0vwOcnuUhNHqRVpiAj/TEoE0K91+5ijypUYTATsh9mE3KSoN7Yyvv51cuyR2D3XkU4nhmI2xmmVwT1RMWKtub4sjxAcRDLrPoKSO2AU9FLLadMPX577Wf95IFj6FkKFVt3dCIsmGUC4X+WQxLJvxbRxEaOPpqJOXyzJX6+Vxaq3AzMfF/WAdoi1Hp+JRaV56zgpBtpWP97mH4DoGEIq1+FvV8LyS/3wvwugbQOwb2r26mJEMsiuDQTRn+wrYdrVGBVlhI3WQhyrjUBVMrLF5667llUcEaPCGPVGLD8qO5LlO8hKCvA7V9+8oJc9bXelqVQLhM76T5/WtnT45JKji+hdX0HoNCDDWuKON/QeaxB5uImSX0h2wv0VmP2zd2yeApxHcpsVS+MC2yFwAc2B7oBkTqsk1SEvTpM2fmfMQREBUfin0Bh+iq6EvPPavhWI2IX9e3yAas7Tm/3KEj2UmlFp36kN4x0rMLBRrxuh0U/zUHM4xcAMYjJY4MonxOl/X+alpt2M3WMI7w3HLnpIBigtNiJu7T21v4P6lSd5WFgntnMEt7oF92XzRLkJbTcGmXepE/UVOG6E/0YnhfS+q26utWcuxzpooyeD2cDlK1/8w9d28VzsRjbLuALbmGlp8+d7EzS6Au7lMpZ+ECMZvQmzwJ+eLOpxR+2chdUExp8ogQyq3v9l68rX4jCwjg0+PYKAEEzcU4wHFY2ZcdIHfWL1okD3SszT0GZMyKdZJrg1L2AeerB4tC0C4crp2EHGo5FYdSP7lwkeR2ocmnR+Ia8CYviUJlzOjhRZef9xuVOn3qcjow3fQgivsAmKKkg4+sA8F8/GWeDiGNhg8JM8KtFPMYWWkx5TVFX5t73kiNRJqjlIGVXtGZFCV4gzt0xcDopuZ6xz8r9Rzafpf9ywev8jh8592gHFIqpStZPuJxmDDMrNN0uBE3V+oscdoIzTJbRJ/t+sVvqnReJOgDJKk10fjisJwqyZBmnmn2BSFj8BvVtCMEbkuPOKdzw7eA11GPs04Qw8zWtkaZWwiO/wwpojqN6K0jY5RnNZA7vn4hPSul+nKCkVnVwQvg1zVxcSCtqORmB9KrJaBbssbCQivGJVJfVTt+hYxOtq4ZvWl8f4QAQZ0zGPffCgl9s6yT4vlvIdpu4YhBwA25wtQWZsc6GJYGWHyvSdeuh3mmUI9DSq13Fsp8C1MU3tqc04/df9LoTUXVXI5INOw/e8C7Hd+5CvbkMEFnnrUUmskEw=="
  )
);

const BRANCH2_ORDERS = new Uint8Array(
  unhex(
    "0f0704000908030a060b050d0e010c020f05080c0009020103070e060b0a0d04060500070c000a04080f010b0d09020e060b02050403080101070a000d0c090e0d070e0f0b0208030c0509010004060a0d0902060f0b0a040807000c0503010e0c090f07060f030e020d0405010b0a000c050a090e0802040407030f01060b000b0f0408020a0700090d06010e03050c0b060a0508020c03070f0e090d0001040906080f050800040a0b030d01020c0e090d0c0604070a03030f00080105020e01000d0f090a0b0e0402080703060c0501080a0c0f0905060b000304020e070d04080f000c0f0e0d0a01060207090503040205080d0b0a0606000e0f070c09030a08040f000b01060d0c0709030e05020a070b050f00020e0108030d0c0609040d070f08050f06040b0a0e0c090002030d0c020704010b0e0e08060f09050003"
  )
);

const BRANCH2_SV = [
  0xa7aefe20, 0x7149f1d6, 0x47e4ca07, 0xe9b58f67, 0x93b924de, 0xc614d0f5, 0x38afe0ef, 0xb2bbad73,
  0xe24444c3, 0x9d3aec9b, 0xdf7b37e4, 0xd8b16d40, 0xf8ac31b8, 0x76b9a90b, 0x31d833ee, 0x953fce64,
  0x353595a4, 0x4609c13b, 0x36925008, 0x8c6d0925, 0x5df5c177, 0x1cfbf52b, 0x8a4fa7f0, 0x114ca35e,
  0x8193f984, 0x7a7a8733, 0x316ab4d5, 0x3c20cfc9, 0xa6d84453, 0x3a18500c, 0x798ec47a, 0x97a76b28,
  0x66c4ff96, 0x51716443, 0x0dd2fc3b, 0xb5696da7, 0xbbeb3ac5, 0x5c53d204, 0xd32608ce, 0x7279b9ec,
  0xf4188ecf, 0xf7d793db, 0x332cc491, 0xab76ae15, 0x9bebe727, 0x18a01384, 0x5be9f8a7, 0x5f90a754,
  0x39b663c0, 0x36673c83, 0x7c92f514, 0x9d7d94d7, 0xe2e8d9aa, 0x5f7e9ea9, 0x7abd4551, 0x569e05da,
  0x40a25632, 0x3df5a9a5, 0xbab37d80, 0x454286dc, 0x3f5d4e78, 0x03d7b75d, 0xb1fe4af7, 0xa5ab26a3,
];

const BRANCH0_IV = [0xc4a78580, 0xb3c0fd39, 0xc58c5686, 0xc9aa3ba7, 0xf5a7adf2, 0x963c2ed1];

const BRANCH0_TT = [
  0xebb64faf, 0x07aadcc2, 0xcf3187bf, 0xe01138ff, 0x6d0bfcff, 0x5a30a3be, 0xb41ad638, 0x34180eb8,
  0xf233eb6f, 0xb1a584cc, 0xccc30dc7, 0x47d1db51, 0xd55653de, 0x70a84fa1, 0x57473c12, 0xf76f0288,
  0x2c077f0a, 0xda0dcad0, 0xfbb86f6c, 0xfdc4cf00, 0x688a020d, 0xe676c6a6, 0x8cd6338b, 0x1a3c8d0e,
  0xcce8b06b, 0x6ad0ed0b, 0xa0522717, 0xdc71ac83, 0x2285db71, 0xd5b4dda6, 0x736f8650, 0x6560306c,
  0x617ce2a6, 0xe423417e, 0x0a40e143, 0x544e4032, 0x88dffb2a, 0x716c1ae0, 0x4c467a88, 0x05b23bb3,
  0xe1d0b866, 0xbaa3dcb8, 0xae3374d3, 0xc3381a50, 0x1702f75b, 0xfe6da368, 0xf0b4cf48, 0x4e0ffbb8,
  0x72aad10d, 0x26c53a3d, 0xf2bce0f6, 0xb4557581, 0x4a257fdd, 0x8c3182a2, 0xab0b3b86, 0x3d5dfb14,
  0x4f103634, 0xd37b52d7, 0x444eff16, 0xeb0a33d1, 0x6ca86f6e, 0x00284ba7, 0x08387cfa, 0x5fb37586,
];

const BRANCH0_INIT = [
  0x7aba4fc8, 0x67166507, 0x6403fa00, 0x340f512f,
  984304912, 3005047866, 2874125293, 2152413264,
];

const BRANCH0_ROUNDS = [
  [101, 5, 7, 6, 3, 2, 1, 0, 5, 4, 3],
  [96, 0, 6, 7, 5, 3, 2, 1, 5, 4, 4],
  [96, 7, 6, 2, 1, 4, 0, 5, 4, 3, 5],
  [99, 3, 6, 2, 4, 5, 1, 0, 0, 7, 6],
  [96, 0, 5, 6, 7, 3, 1, 2, 5, 4, 4],
  [100, 2, 0, 3, 5, 4, 6, 7, 2, 1, 5],
];

const MEDUSA_AES_CON2 = [
  [1, 0, 2, 3],
  [2, 0, 3, 1],
  [0, 1, 3, 2],
  [1, 0, 2, 3],
];

const MEDUSA_AES_ORDER = [
  [0, 9, 14, 11, 4, 13, 2, 7, 8, 1, 6, 15, 12, 5, 10, 3],
  [0, 9, 14, 15, 4, 13, 2, 7, 8, 1, 6, 3, 12, 5, 10, 11],
  [0, 9, 14, 7, 4, 13, 2, 11, 8, 1, 6, 3, 12, 5, 10, 15],
  [0, 9, 14, 11, 4, 13, 2, 7, 8, 1, 6, 15, 12, 5, 10, 3],
];

const MEDUSA_AES_INIT_WORD = [0xca025ddc, 0x823dc546, 0xc9420583, 0xc298225f];

function medusaGetIv(iv, data) {
  let value = iv >>> 0;
  for (let i = 0; i < data.length; i++) {
    const b = data[i] & 0xff;
    if ((i & 1) === 0) {
      value = ((value >>> 4) ^ value ^ ((value << 6) >>> 0) ^ b) >>> 0;
    } else {
      const inner = ((value >>> 7) ^ value ^ (b | ((value << 12) >>> 0))) >>> 0;
      value = (~inner) >>> 0;
    }
  }
  return value;
}

function medusaSumMd5(data) {
  let check = 0x20220420;
  for (let i = 0; i < 12; i++) {
    let temp;
    if ((i & 1) === 0) {
      temp = ((check >>> 3) ^ check) >>> 0;
      check = (data[i] ^ ((check << 7) >>> 0)) >>> 0;
    } else {
      temp = ((check >>> 5) ^ check) >>> 0;
      check = (~(data[i] | ((check << 11) >>> 0))) >>> 0;
    }
    check = (check ^ temp) >>> 0;
  }
  return ((check | 4) ^ 0x01000000) >>> 0;
}
function medusaBranchOf(querySm3, bodyMd5, tsLe32) {
  let iv = medusaGetIv(0x20230928, querySm3);
  iv = medusaGetIv(iv, bodyMd5);
  iv = medusaGetIv(iv, tsLe32);
  const low = iv & 15;
  return (low - (((low * 171) >>> 9) * 3)) >>> 0;
}

function rc4Gorgon(data, key) {
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) s[i] = i;
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % key.length]) & 255;
    s[i] = s[j];
  }
  const out = new Uint8Array(data.length);
  let i = 0;
  j = 0;
  for (let n = 0; n < data.length; n++) {
    i = (i + 1) & 255;
    const x = s[i];
    j = (j + x) & 255;
    const y = s[j];
    s[i] = y;
    out[n] = data[n] ^ s[(y + y) & 255];
  }
  return out;
}
async function getGorgon(query, bodyMd5Bytes, khronos, rand) {
  const queryMd5 = new Uint8Array(await hash.md5bytes(query));
  const bodyMd5 = bodyMd5Bytes && bodyMd5Bytes.length === 16 ? bodyMd5Bytes : new Uint8Array(16);
  const payload = concatBytes(
    queryMd5.subarray(0, 4),
    bodyMd5.subarray(0, 4),
    new Uint8Array(4),
    le32(GORGON_SDK_VERSION),
    be32(khronos)
  );
  const r = rand >>> 0;
  const key = new Uint8Array([0x4a, 0x40, 0x16, (r >>> 8) & 255, 0x47, 0x6c, 0x01, r & 255]);
  const out = rc4Gorgon(payload, key);
  const n = out.length;
  for (let i = 0; i < n; i++) {
    const value = out[i];
    const swapped = ((value >>> 4) | (value << 4)) & 0xff;
    const nxt = i + 1 < n ? out[i + 1] : out[0];
    out[i] = (~(bitReverse8(nxt ^ swapped) ^ 20)) & 0xff;
  }
  const result = concatBytes(
    new Uint8Array([0x84, 0x04, r & 255, (r >>> 8) & 255, 0x40, 0x01]),
    out
  );
  return hex(result);
}

function heliosDiffuse(words) {
  const table = [words[0]];
  let b0 = words[0];
  let b8 = words[1];
  const queue = words.slice(2);
  for (let i = 0; i < 34; i++) {
    let x8 = ((ror64(b8, 8) + b0) & MASK64) ^ BigInt(i);
    queue.push(x8);
    x8 = (x8 ^ ror64(b0, 61)) & MASK64;
    table.push(x8);
    b0 = x8;
    b8 = queue.shift();
  }
  return table;
}
async function getHelios(khronos, rand, config = defaultSignConfig) {
  const r = rand >>> 0;
  const aid = config.aid || "1967";
  const channelId = config.medusaChannelId || MEDUSA_CHANNEL_ID;
  const seed = concatBytes(le32(r), new TextEncoder().encode(aid));
  const digestHex = await hash.md5(seed);
  const asciiHex = new TextEncoder().encode(digestHex);
  const asciiView = new DataView(asciiHex.buffer, asciiHex.byteOffset, asciiHex.byteLength);
  const words = [
    asciiView.getBigUint64(0, true),
    asciiView.getBigUint64(8, true),
    asciiView.getBigUint64(16, true),
    asciiView.getBigUint64(24, true),
  ];
  const table = heliosDiffuse(words);
  const text = new TextEncoder().encode(`${khronos >>> 0}-${channelId}-${aid}`);
  const padded = pkcs7Pad(text, 16);
  const out = new Uint8Array(4 + padded.length);
  out.set(le32(r), 0);
  const inView = new DataView(padded.buffer, padded.byteOffset, padded.byteLength);
  const outView = new DataView(out.buffer);
  for (let off = 0; off < padded.length; off += 16) {
    let a = inView.getBigUint64(off, true);
    let b = inView.getBigUint64(off + 8, true);
    for (let i = 0; i < 34; i++) {
      b = (table[i] ^ ((a + ror64(b, 8)) & MASK64)) & MASK64;
      a = (b ^ ror64(a, 61)) & MASK64;
    }
    outView.setBigUint64(4 + off, a, true);
    outView.setBigUint64(4 + off + 8, b, true);
  }
  return b64encode(out.buffer);
}

// Custom 4-table AES used by x-medusa
function medusaExpandAes(key, word) {
  const init = MEDUSA_AES_INIT_WORD[word];
  const box = MEDUSA_SBOX.subarray(word * 256, (word + 1) * 256);
  const initLe = le32(init);
  const expanded = new Uint8Array(48);
  for (let i = 0; i < 16; i++) {
    expanded[i] = initLe[i & 3] ^ key[i];
  }
  let rounds = 8;
  for (let i = 4; i < 12; i++) {
    const at = 4 * (i - 1);
    let a = expanded[at];
    let b = expanded[at + 1];
    let c = expanded[at + 2];
    let d = expanded[at + 3];
    if ((i & 3) === 0) {
      const t = ((init >>> (rounds & 24)) ^ box[b]) & 255;
      b = box[c];
      c = box[d];
      d = box[a];
      a = t;
    }
    rounds = (rounds + 2) >>> 0;
    expanded[at + 4] = a ^ expanded[at - 12];
    expanded[at + 5] = b ^ expanded[at - 11];
    expanded[at + 6] = c ^ expanded[at - 10];
    expanded[at + 7] = d ^ expanded[at - 9];
  }
  const out = [];
  for (let i = 0; i < 12; i++) {
    out.push([expanded[i * 4], expanded[i * 4 + 1], expanded[i * 4 + 2], expanded[i * 4 + 3]]);
  }
  return out;
}

function medusaAesBlock(box, con2, order, keys, value) {
  const state = [
    [value[0], value[1], value[2], value[3]],
    [value[4], value[5], value[6], value[7]],
    [value[8], value[9], value[10], value[11]],
    [value[12], value[13], value[14], value[15]],
  ];
  const addCon = (kOff) => {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        state[i][j] ^= keys[kOff + i][con2[j]];
      }
    }
  };
  const xt = (x) => (((x << 1) & 0xff) ^ (x & 128 ? 0x1b : 0));

  addCon(0);
  for (let round = 1; round <= 2; round++) {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) state[i][j] = box[state[i][j]];
    }
    const oldSub = state.map((r) => r.slice());
    for (let i = 0; i < 4; i++) state[i] = oldSub[con2[i]].slice();

    const flat = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) flat.push(state[i][j]);
    for (let i = 0; i < 16; i++) state[i >> 2][i & 3] = flat[order[i]];

    if (round === 1) {
      const oldShift = state.map((r) => r.slice());
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) state[i][j] = oldShift[i][con2[j]];
      }
      for (let i = 0; i < 4; i++) {
        const t = state[0][i] ^ state[1][i] ^ state[2][i] ^ state[3][i];
        const u = state[0][i];
        state[0][i] ^= t ^ xt(state[0][i] ^ state[1][i]);
        state[1][i] ^= t ^ xt(state[1][i] ^ state[2][i]);
        state[2][i] ^= t ^ xt(state[2][i] ^ state[3][i]);
        state[3][i] ^= t ^ xt(state[3][i] ^ u);
      }
    }
    addCon(round * 4);
  }
  const out = new Uint8Array(16);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      out[i * 4 + j] = (state[i][j] ^ keys[4 + i][j]) & 0xff;
    }
  }
  return out;
}

function medusaEncryptAes(data, iv, khronos) {
  const source = new Uint8Array(data);
  const plaintext = new Uint8Array(32);
  for (let i = 0; i < 31; i++) {
    const at = i * 8;
    const n0 = (source[at] >>> 4) & 2;
    const n1 = n0 | (source[at + 1] & 64);
    const n2 = n1 | ((source[at + 2] >>> 2) & 1);
    const n3 = n2 | (((source[at + 3] << 3) & 0xff) & 128);
    const n4 = n3 | ((source[at + 4] >>> 1) & 4);
    const n5 = n4 | (((source[at + 5] << 3) & 0xff) & 16);
    const n6 = n5 | (((source[at + 6] << 5) & 0xff) & 32);
    plaintext[i] = (n6 | ((source[at + 7] >>> 4) & 8)) & 0xff;
  }
  plaintext[31] = 1;

  const word = khronos & 3;
  const box = MEDUSA_SBOX.subarray(word * 256, (word + 1) * 256);
  const con2 = MEDUSA_AES_CON2[word];
  const order = MEDUSA_AES_ORDER[word];
  const keys = medusaExpandAes(MEDUSA_AES_KEY, word);

  let previous = iv;
  const blockBytes = new Uint8Array(32);
  for (const off of [0, 16]) {
    const xored = new Uint8Array(16);
    for (let i = 0; i < 16; i++) xored[i] = plaintext[off + i] ^ previous[i];
    const value = medusaAesBlock(box, con2, order, keys, xored);
    blockBytes.set(value, off);
    previous = value;
  }

  for (let i = 0; i < 31; i++) {
    const at = i * 8;
    const k = blockBytes[i];
    source[at] = (source[at] & 0xdf) | ((k << 4) & 32);
    source[at + 1] = (source[at + 1] & 0xbf) | (k & 64);
    source[at + 2] = (source[at + 2] & 0xfb) | ((k << 2) & 4);
    source[at + 3] = (source[at + 3] & 0xef) | ((k >>> 3) & 16);
    source[at + 4] = (source[at + 4] & 0xf7) | (((k + k) & 0xff) & 8);
    source[at + 5] = (source[at + 5] & 0xfd) | ((k >>> 3) & 2);
    source[at + 6] = (source[at + 6] & 0xfe) | ((k >>> 5) & 1);
    source[at + 7] = (source[at + 7] & 0x7f) | ((k << 4) & 128);
  }
  const out = new Uint8Array(1 + source.length);
  out[0] = blockBytes[31];
  out.set(source, 1);
  return out;
}

// f13 hash for x-medusa
function f13Branch0(querySm3, bodyMd5, tsLe32, khronos, ivV0) {
  const ivV1 = BRANCH0_IV[Math.min(ivV0, BRANCH0_IV.length - 1)];
  const countV1 = (ivV1 + khronos + 1) & 255;
  const countV2 = (ivV1 + khronos) >>> 0;
  const tt = BRANCH0_TT.map((v) => ror32(v, countV1));
  const n0 = (countV2 + 2) & 7;
  const seed = [0xfa, 0x45, 0x61, 0xd7];
  const pad = new Uint8Array(seed.map((s) => ((s | (s << 8)) >>> n0) & 255));
  const data = concatBytes(
    querySm3,
    bodyMd5,
    tsLe32,
    pad,
    new Uint8Array([0, 0, 0, 0, 0, 0, 0x01, 0xa0])
  );

  const di = [];
  const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  for (let off = 0; off <= data.length - 4; off += 4) {
    di.push(dv.getUint32(off, false));
  }
  let di0 = di[0];
  for (let i = 0; i < 112; i++) {
    const di1 = di[i + 1];
    const di14 = di[i + 14];
    const r1 = (rol32(di1, 14) ^ rol32(di1, 25) ^ (di1 >>> 3)) >>> 0;
    const r2 = (rol32(di14, 13) ^ rol32(di14, 15) ^ (di14 >>> 10)) >>> 0;
    di.push((di0 + di[i + 9] + r1 + r2) >>> 0);
    di0 = di1;
  }

  const init = BRANCH0_INIT.map((v) => ror32(v, countV2 & 31));
  let state = init.slice();
  const rounds = BRANCH0_ROUNDS[ivV0];
  for (let i = 0; i < rounds[0]; i++) {
    const base = (ivV1 + i) >>> 0;
    const w = di[base & 127];
    const n1 = (((state[rounds[3]] ^ state[rounds[4]]) & state[rounds[1]]) ^ state[rounds[3]]) >>> 0;
    const n2 = (rol32(state[rounds[1]], 26) ^ rol32(state[rounds[1]], 21) ^ rol32(state[rounds[1]], 7)) >>> 0;
    const n4 = (w + n1 + n2 + tt[base & 63] + state[rounds[5]]) >>> 0;
    const n5 = (rol32(state[rounds[2]], 30) ^ rol32(state[rounds[2]], 19) ^ rol32(state[rounds[2]], 10)) >>> 0;
    const n6 = ((state[rounds[2]] & state[rounds[6]]) | ((state[rounds[2]] | state[rounds[6]]) & state[rounds[7]])) >>> 0;
    const n7 = (n5 + n6) >>> 0;
    const old = state[rounds[9]];
    const last = state[state.length - 1];
    state = [last, ...state.slice(0, -1)];
    state[rounds[10]] = (n7 + n4) >>> 0;
    state[rounds[8]] = (old + n4) >>> 0;
  }

  const ret = new Uint8Array(32);
  const rv = new DataView(ret.buffer);
  for (let i = 0; i < 8; i++) {
    rv.setUint32(i * 4, (state[i] + init[i]) >>> 0, false);
  }
  for (let i = 0; i < 16; i++) ret[i] ^= ret[16 + i];
  const head16 = ret.subarray(0, 16);
  return concatBytes(head16, le32(medusaSumMd5(head16)));
}

function f13Md5V3Step(kind, a, b, c, d, m, shift, constant) {
  let f;
  if (kind === 0) f = ((b & c) | ((~b >>> 0) & d)) >>> 0;
  else if (kind === 1) f = ((b & d) | (c & (~d >>> 0))) >>> 0;
  else if (kind === 2) f = (b ^ c ^ d) >>> 0;
  else f = (c ^ (b | (~d >>> 0))) >>> 0;
  return (b + rol32((a + f + m + constant) >>> 0, shift)) >>> 0;
}

function f13Branch2(iv, querySm3, bodyMd5, tsLe32, khronos) {
  const v = (iv & 13) * 86;
  const ivV0 = (((v >>> 15) & 255) + ((v >>> 8) & 255)) >>> 0;
  const n1s = [0x8980f29b, 0xeb549c7f, 0xb08726db, 0xd40cb5e6, 0xe8f559e4];
  const n1 = n1s[Math.min(ivV0, n1s.length - 1)];
  const countV1 = (n1 + khronos + 1) & 255;
  const countV2 = (n1 + khronos) >>> 0;
  const shift = (countV2 + 5) & 7;
  const seed = [0x84, 0x96, 0x77, 0x9d, 0xd4, 0x15, 0x0b, 0xf8];
  const pad = new Uint8Array(seed.map((s) => ((s | (s << 8)) >>> shift) & 255));
  const data = concatBytes(querySm3, bodyMd5, tsLe32, pad, new Uint8Array([0xa0, 0x01, 0x00, 0x00]));
  const begin = ivV0 << 6;
  const orders = BRANCH2_ORDERS.subarray(begin, begin + 64);

  const sv = BRANCH2_SV.map((val) => ror32(val, countV1));
  const start = [
    ror32(0x79e0f2fb, countV2),
    ror32(0xc8b52570, countV2),
    ror32(0xebc2f8cd, countV2),
    ror32(0x7c104d93, countV2),
  ];
  const endCount = (countV2 + 6) & 255;
  const end = [
    ror32(0x19be4866, endCount),
    ror32(0xe85986b4, endCount),
    ror32(0xe19b326e, endCount),
    ror32(0x71d1d7d4, endCount),
  ];
  const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const m = [];
  for (let i = 0; i < 16; i++) m.push(dv.getUint32(i * 4, true));
  let [a, b, c, d] = start;

  const run = (kind, shifts, offset) => {
    for (let i = 0; i < 16; i++) {
      const phase = i & 3;
      const w = m[orders[offset + i]];
      const k = sv[offset + i];
      if (phase === 0) a = f13Md5V3Step(kind, a, b, c, d, w, shifts[i], k);
      else if (phase === 1) d = f13Md5V3Step(kind, d, a, b, c, w, shifts[i], k);
      else if (phase === 2) c = f13Md5V3Step(kind, c, d, a, b, w, shifts[i], k);
      else b = f13Md5V3Step(kind, b, c, d, a, w, shifts[i], k);
    }
  };
  run(0, [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22], 0);
  run(1, [5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20], 16);
  run(2, [4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23], 32);
  run(3, [6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21], 48);

  const words = concatBytes(
    le32(((start[0] + a) >>> 0) ^ end[0]),
    le32(((start[1] + b) >>> 0) ^ end[1]),
    le32(((start[2] + c) >>> 0) ^ end[2]),
    le32(((start[3] + d) >>> 0) ^ end[3])
  );
  return concatBytes(words, le32(medusaSumMd5(words)));
}

function hashF13(querySm3, bodyMd5, tsLe32, khronos) {
  let iv = medusaGetIv(0x20230928, querySm3);
  iv = medusaGetIv(iv, bodyMd5);
  iv = medusaGetIv(iv, tsLe32);
  const low = iv & 15;
  const ivV0 = (low * 171) >>> 9;
  const branch = (low - ivV0 * 3) >>> 0;
  if (branch === 2) {
    return f13Branch2(iv, querySm3, bodyMd5, tsLe32, khronos >>> 0);
  }
  if (branch !== 0) {
    const summed = concatBytes(querySm3, bodyMd5);
    return concatBytes(querySm3.subarray(0, 16), bodyMd5, le32(medusaSumMd5(summed)));
  }
  return f13Branch0(querySm3, bodyMd5, tsLe32, khronos >>> 0, ivV0);
}

function medusaXmxor(data, key) {
  const n = data.length;
  const encoded = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const at = (i * 4) & 28;
    const d0 = key[at];
    const d1 = key[at + 1];
    let d2 = ((((data[i] << 4) | (data[i] >>> 4)) & 0xff) + d0) & 0xff;
    d2 = (~d2 & 0xff) ^ d1;
    d2 = ((d2 << 3) | (d2 >>> 5)) & 0xff;
    d2 = (d2 + d1) & 0xff;
    d2 ^= d0;
    encoded[n - i - 1] = ~d2 & 0xff;
  }
  const last = encoded[n - 1] ^ encoded[n - 2];
  const first = encoded[0];
  encoded[0] = (~last + first) & 0xff;
  encoded[1] = ((encoded[0] ^ encoded[n - 1] ^ 254) + encoded[1]) & 0xff;
  const shifted = ((encoded[1] << 3) | (encoded[1] >>> 5)) & 0xff;
  const fix2 = ((last - first) ^ (shifted ^ 2)) & 0xff;
  encoded[2] = (encoded[2] + fix2) & 0xff;
  for (let i = 0; i < n - 4; i++) {
    const sh = ((encoded[i + 2] << 3) | (encoded[i + 2] >>> 5)) & 0xff;
    const temp = sh ^ encoded[i + 1] ^ ((i + 3) & 0xff);
    encoded[i + 3] = (~temp + encoded[i + 3]) & 0xff;
  }
  encoded[n - 1] ^= encoded[n - 2];
  let sum = 0;
  for (let i = 1; i < n; i++) sum = (sum + encoded[i]) >>> 0;
  encoded[0] = ((encoded[0] ^ encoded[1]) + (sum & 0xff)) & 0xff;
  return encoded;
}

function medusaKeyHash(signKey, rand) {
  const r = rand >>> 0;
  const h = sm3(concatBytes(signKey, le32(r), signKey));
  const d1 = (r >>> 16) & 255;
  let d2 = ((d1 << 11) | (r >>> 24)) >>> 0;
  d2 = (d2 ^ (d1 >>> 5)) >>> 0;
  d2 = (d2 ^ d1) >>> 0;
  d2 = (~d2) >>> 0;
  return { h, seed: le32(d2) };
}

function drawMedusaEntropy(nowSecs) {
  const buf = randomBytes(16);
  const dv = new DataView(buf.buffer);
  const n = dv.getBigUint64(0, true);
  return {
    envLaunch: 100 + Number(n % 21n),
    envPid: 10001 + (dv.getUint16(8, true) % 2000),
    nowSecs: nowSecs >>> 0,
    messageRandom: dv.getUint32(0, true),
    random: dv.getUint32(4, true),
    packedRandom: dv.getUint32(8, true),
    gorgonRandom: dv.getUint16(12, true),
    heliosRandom: dv.getUint32(12, true),
  };
}
function getMedusa(rawQuery, bodyMd5Bytes, khronos, entropy, config = defaultSignConfig) {
  const params = new URLSearchParams(rawQuery);
  const deviceId = params.get("device_id") ?? "";
  const versionName = params.get("version_name") || "7.0.1.32";
  const aid = config.aid || "1967";
  const channelId = config.medusaChannelId || MEDUSA_CHANNEL_ID;
  const bodyMd5 = bodyMd5Bytes && bodyMd5Bytes.length === 16 ? bodyMd5Bytes : new Uint8Array(16);
  const queryBytes = new TextEncoder().encode(rawQuery);
  const querySm3 = sm3(queryBytes);
  const ts = le32(khronos);
  const queryBodyTs = hashF13(querySm3, bodyMd5, ts, khronos);
  const check = (((querySm3[0] & 63) << 14) | 0x18000001 | ((queryBodyTs[0] & 63) << 8)) >>> 0;

  const deviceProto = new ProtobufWriter()
    .sint64(1, 1)
    .sint64(2, 2)
    .string(3, aid, true)
    .string(4, deviceId, true)
    .string(5, "Ai6svO3PyrwDOUSmO6ZcResxu", true)
    .string(6, "!noperm!", true)
    .sint64(7, -888888)
    .sint64(8, -888888)
    .sint64(9, 3)
    .sint64(10, -888888)
    .string(11, "!notset!", true)
    .string(12, "Asia/Shanghai,8", true)
    .string(13, "zh_CN", true)
    .sint64(14, 4)
    .float32(16, 255.24993896484375)
    .float32(17, 35.58599090576172)
    .float32(18, 3.467449188232422)
    .float32(19, 3.467449188232422)
    .float32(20, 255.1754913330078)
    .float32(21, 42.17544174194336)
    .string(22, "16", true)
    .sint64(23, 41)
    .sint64(24, 36)
    .sint64(25, 1728388016635)
    .sint64(26, 1728388016635)
    .sint64(27, 1728388016635)
    .sint64(28, 1728388016637)
    .sint64(29, -1)
    .string(30, "25053RT47C", true)
    .string(31, "Redmi", true)
    .string(32, "25053RT47C", true)
    .string(33, "25053RT47C", true)
    .string(34, "Xiaomi", true)
    .string(35, "Redmi", true)
    .string(36, "Redmi", true)
    .sint64(38, 31)
    .toBytes();

  const nested = new ProtobufWriter()
    .sint64(1, 111)
    .sint64(2, 10)
    .sint64(3, 694367)
    .sint64(5, 586952199)
    .toBytes();

  const nested13 = new ProtobufWriter()
    .sint64(1, entropy.nowSecs)
    .sint64(2, -2)
    .sint64(4, 200)
    .toBytes();

  const env = new ProtobufWriter()
    .sint64(1, entropy.envLaunch)
    .sint64(2, 146331399)
    .sint64(3, 146331396)
    .sint64(5, 7)
    .string(6, "v04.06.04.03-bugfix", true)
    .sint64(7, entropy.envPid)
    .bytes(12, deviceProto, true)
    .bytes(13, nested13, true)
    .string(14, versionName, true)
    .toBytes();

  const queryHash = sm3(concatBytes(queryBytes, bodyMd5, new TextEncoder().encode("none")));
  const fixed1 = new Uint8Array(unhex("f7e85ffad7d7dc3bd62ac87057cf6118"));
  const fixed2 = new Uint8Array(unhex("4001000000000000"));

  const message = new ProtobufWriter()
    .bytes(1, fixed1, true)
    .sint64(2, 3)
    .sint64(3, entropy.messageRandom >>> 0)
    .string(4, aid, true)
    .string(5, deviceId, true)
    .string(6, channelId, true)
    .string(7, versionName, true)
    .string(8, "v04.06.04-ml-android", true)
    .sint64(9, 67503104)
    .bytes(10, fixed2, true)
    .sint64(12, khronos >>> 0)
    .bytes(13, queryBodyTs, true)
    .bytes(14, querySm3.subarray(0, 6), true)
    .bytes(15, nested, true)
    .string(16, "AXYQOS6n2m60x1fVZHIrH3iol", true)
    .sint64(17, khronos >>> 0)
    .bytes(19, queryHash, true)
    .string(20, "none", true)
    .sint64(21, 312)
    .bytes(23, env, true)
    .string(
      24,
      '{"cmr":16777216,"cmr2":16777216,"un_h":1879194040,"vpn":0,"kd":0,"fkd":3672518972,"pd":-1872573247,"dyn":"","do":0,"tk":true}',
      true
    )
    .toBytes();

  const randU32 = entropy.random >>> 0;
  const { h, seed } = medusaKeyHash(MEDUSA_SIGN_KEY, randU32);
  const transformed = concatBytes(fixed2, medusaXmxor(message, h));
  transformed.reverse();
  for (let i = 0; i < transformed.length; i++) {
    transformed[i] ^= seed[3 - (i & 3)];
  }

  const packed = concatBytes(
    new Uint8Array([0x35]),
    le32(entropy.packedRandom >>> 0),
    le32(check),
    transformed,
    new Uint8Array([(randU32 >>> 16) & 255, (randU32 >>> 24) & 255])
  );
  const encrypted = medusaEncryptAes(packed, MEDUSA_AES_IV, khronos >>> 0);

  const version = new Uint8Array(unhex("03000000f7e85ffad7d7dc3bd62ac87057cf6118"));
  const vView = new DataView(version.buffer);
  const prefix = new Uint8Array(20);
  const pView = new DataView(prefix.buffer);
  for (let i = 0; i < 5; i++) {
    pView.setUint32(i * 4, (vView.getUint32(i * 4, true) ^ (khronos >>> 0)) >>> 0, true);
  }
  const out = concatBytes(
    prefix,
    new Uint8Array([randU32 & 255, (randU32 >>> 8) & 255, 0, 1]),
    encrypted
  );
  return b64encode(out.buffer);
}

// ----------------------------- Public Sign API -----------------------------
const defaultSignConfig = {
  signKey: new Uint8Array(
    unhex("ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c")
  ),
  aid: "1967",
  licenseId: "1611921764",
  medusaChannelId: MEDUSA_CHANNEL_ID,
  sdkVersion: "v04.04.05-ov-android",
  sdkVersionInt: 134744640,
  callType: 738,
};

function chooseSafeKhronos(rawQuery, bodyMd5, baseSecs) {
  const querySm3 = sm3(new TextEncoder().encode(rawQuery));
  const offsets = [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5];
  for (const d of offsets) {
    const cand = (baseSecs + d) >>> 0;
    if (medusaBranchOf(querySm3, bodyMd5, le32(cand)) !== 1) {
      return cand;
    }
  }
  return baseSecs >>> 0;
}
async function generateHeaders(
  rawQuery,
  xssStub = "",
  timestamp = Math.floor(Date.now() / 1000),
  config = defaultSignConfig
) {
  const bodyMd5 = xssStub ? decodeStub(xssStub) : new Uint8Array(16);
  const khronos = chooseSafeKhronos(rawQuery, bodyMd5, timestamp >>> 0);
  const entropy = drawMedusaEntropy(khronos);

  const [argus, ladon, gorgon, helios] = await Promise.all([
    getArgus(rawQuery, xssStub, khronos, config),
    getLadon(khronos, config),
    getGorgon(rawQuery, bodyMd5, khronos, entropy.gorgonRandom),
    getHelios(khronos, entropy.heliosRandom, config),
  ]);
  const medusa = getMedusa(rawQuery, bodyMd5, khronos, entropy, config);

  return {
    "x-argus": argus,
    "x-ladon": ladon,
    "x-gorgon": gorgon,
    "x-helios": helios,
    "x-medusa": medusa,
    "x-khronos": String(khronos),
  };
}
async function signRequest(url, body, config = defaultSignConfig) {
  const rawQuery = new URL(url).search.replace(/^\?/, "");
  const hasBody = typeof body === "string" ? body.length > 0 : (body?.byteLength ?? 0) > 0;
  const xssStub = hasBody ? await hash.md5(body) : "";
  const now = Date.now();
  const headers = await generateHeaders(rawQuery, xssStub, Math.floor(now / 1000), config);
  const khronosNum = Number(headers["x-khronos"]);
  headers["x-ss-req-ticket"] = String(khronosNum * 1000 + (now % 1000));
  if (hasBody) {
    headers["X-SS-STUB"] = xssStub;
  }
  return headers;
}

// ==================== src/cenc.js ====================
/**
 * Pure-JS / WebCrypto CENC (AES-128-CTR) in-place MP4 decryptor & HTTP Range helper.
 * Preserves all MP4 container sizes and chunk offsets (stco/co64) by rewriting
 * protected sample entries (encv/enca -> frma format), neutralizing sinf/senc/saiz/saio
 * boxes to "free", and decrypting mdat samples in place.
 */

const cencTe = new TextEncoder();

const MP4_CONTAINERS = new Set([
  "moov", "trak", "mdia", "minf", "stbl", "edts", "dinf", "udta",
  "sinf", "schi", "moof", "traf",
]);

function cencFourcc(buf, off) {
  return String.fromCharCode(buf[off], buf[off + 1], buf[off + 2], buf[off + 3]);
}

function cencU16be(buf, off) {
  return (buf[off] << 8) | buf[off + 1];
}

function cencU32be(buf, off) {
  return ((buf[off] << 24) | (buf[off + 1] << 16) | (buf[off + 2] << 8) | buf[off + 3]) >>> 0;
}

function cencI32be(buf, off) {
  return new DataView(buf.buffer, buf.byteOffset + off, 4).getInt32(0, false);
}

function cencU64be(buf, off) {
  return Number(new DataView(buf.buffer, buf.byteOffset + off, 8).getBigUint64(0, false));
}

function cencBe32(v) {
  return Uint8Array.from([(v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff]);
}

function cencBe64(v) {
  const b = new Uint8Array(8);
  new DataView(b.buffer).setBigUint64(0, BigInt(v), false);
  return b;
}

function cencConcat(...arrs) {
  const total = arrs.reduce((s, a) => s + a.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const a of arrs) {
    out.set(a, o);
    o += a.length;
  }
  return out;
}

function cencBox(type, ...parts) {
  const payload = parts.length === 1 ? parts[0] : cencConcat(...parts);
  return cencConcat(cencBe32(8 + payload.length), cencTe.encode(type), payload);
}

function readBox(buf, off, end) {
  if (off + 8 > end) return null;
  let size = cencU32be(buf, off);
  const type = cencFourcc(buf, off + 4);
  let header = 8;
  if (size === 1) {
    if (off + 16 > end) return null;
    size = cencU64be(buf, off + 8);
    header = 16;
  } else if (size === 0) {
    size = end - off;
  }
  if (size < header || off + size > end) return null;
  return { type, offset: off, size, header, end: off + size };
}

function collectBoxes(buf, start, end, out = []) {
  let off = start;
  while (off + 8 <= end) {
    const b = readBox(buf, off, end);
    if (!b) break;
    out.push(b);
    if (MP4_CONTAINERS.has(b.type)) {
      collectBoxes(buf, b.offset + b.header, b.end, out);
    }
    off = b.end;
  }
  return out;
}

/**
 * Inspect `stsd` sample entries (`encv` / `enca`), locate `sinf -> frma`,
 * restore the unencrypted FourCC (`hvc1`/`avc1`/`mp4a`/`fLaC`), and return box list.
 */
function stripStsdProtection(stsdBox, buf) {
  if (!stsdBox || stsdBox.size < 16) return null;
  const entryCount = cencU32be(buf, stsdBox.offset + 12);
  let off = stsdBox.offset + 16;
  let originalFmt = null;
  const toFree = [];

  for (let i = 0; i < entryCount && off + 8 <= stsdBox.end; i++) {
    const entry = readBox(buf, off, stsdBox.end);
    if (!entry) break;
    const isVisual = entry.type === "encv" || entry.type === "avc1" || entry.type === "hvc1" || entry.type === "hev1";
    const childStart = entry.offset + (entry.type === "encv" ? 86 : entry.type === "enca" ? 36 : isVisual ? 86 : 36);
    if (childStart < entry.end) {
      const children = collectBoxes(buf, childStart, entry.end);
      const frma = children.find((b) => b.type === "frma");
      const sinf = children.find((b) => b.type === "sinf");
      if (frma && frma.offset + 12 <= frma.end) {
        originalFmt = cencFourcc(buf, frma.offset + 8);
        if (entry.type === "encv" || entry.type === "enca") {
          buf.set(cencTe.encode(originalFmt), entry.offset + 4);
        }
      }
      if (sinf) toFree.push(sinf);
    }
    off = entry.end;
  }

  for (const box of toFree) {
    buf.set(cencTe.encode("free"), box.offset + 4);
  }
  return originalFmt;
}

function parseSampleLocations(stblBoxes, buf) {
  const stsz = stblBoxes.find((b) => b.type === "stsz");
  const stsc = stblBoxes.find((b) => b.type === "stsc");
  const stco = stblBoxes.find((b) => b.type === "stco");
  const co64 = stblBoxes.find((b) => b.type === "co64");
  if (!stsz || !stsc || (!stco && !co64)) {
    throw new Error("CENC MP4 缺少 stsz/stsc/stco");
  }

  const fixedSize = cencU32be(buf, stsz.offset + 12);
  const sampleCount = cencU32be(buf, stsz.offset + 16);
  const sizes = new Uint32Array(sampleCount);
  if (fixedSize !== 0) {
    sizes.fill(fixedSize);
  } else {
    for (let i = 0; i < sampleCount; i++) {
      sizes[i] = cencU32be(buf, stsz.offset + 20 + i * 4);
    }
  }

  const chunkCount = stco ? cencU32be(buf, stco.offset + 12) : cencU32be(buf, co64.offset + 12);
  const chunkOffsets = new Float64Array(chunkCount);
  for (let i = 0; i < chunkCount; i++) {
    chunkOffsets[i] = stco
      ? cencU32be(buf, stco.offset + 16 + i * 4)
      : cencU64be(buf, co64.offset + 16 + i * 8);
  }

  const scEntries = cencU32be(buf, stsc.offset + 12);
  const stscList = [];
  for (let i = 0; i < scEntries; i++) {
    const base = stsc.offset + 16 + i * 12;
    stscList.push({
      firstChunk: cencU32be(buf, base),
      samplesPerChunk: cencU32be(buf, base + 4),
    });
  }

  const sampleOffsets = new Float64Array(sampleCount);
  let sampleIdx = 0;
  let stscRuleIdx = 0;
  for (let chunkIdx = 1; chunkIdx <= chunkCount && sampleIdx < sampleCount; chunkIdx++) {
    while (stscRuleIdx + 1 < stscList.length && chunkIdx >= stscList[stscRuleIdx + 1].firstChunk) {
      stscRuleIdx++;
    }
    const spc = stscList[stscRuleIdx]?.samplesPerChunk || 0;
    let off = chunkOffsets[chunkIdx - 1];
    for (let k = 0; k < spc && sampleIdx < sampleCount; k++) {
      sampleOffsets[sampleIdx] = off;
      off += sizes[sampleIdx];
      sampleIdx++;
    }
  }
  return { sampleCount, sizes, sampleOffsets };
}

function parseSenc(senc, buf, defaultIvSize = 8) {
  const flags = cencU32be(buf, senc.offset + 8) & 0xffffff;
  const count = cencU32be(buf, senc.offset + 12);
  let pos = senc.offset + 16;
  const hasSubsamples = (flags & 2) !== 0;
  const ivSize = hasSubsamples
    ? defaultIvSize
    : count > 0
      ? Math.floor((senc.end - pos) / count)
      : defaultIvSize;
  const samples = new Array(count);

  for (let i = 0; i < count; i++) {
    const iv = buf.subarray(pos, pos + ivSize);
    pos += ivSize;
    let subsamples = null;
    if (hasSubsamples) {
      const subCount = cencU16be(buf, pos);
      pos += 2;
      subsamples = new Array(subCount);
      for (let s = 0; s < subCount; s++) {
        subsamples[s] = {
          clearBytes: cencU16be(buf, pos),
          cipherBytes: cencU32be(buf, pos + 2),
        };
        pos += 6;
      }
    }
    samples[i] = { iv, subsamples };
  }
  return { count, hasSubsamples, ivSize, samples };
}

function decryptSingleSampleInPlace(subtle, cryptoKey, sampleSlice, sample) {
  const counter = new Uint8Array(16);
  counter.set(sample.iv);

  if (!sample.subsamples) {
    return subtle
      .decrypt({ name: "AES-CTR", counter, length: 64 }, cryptoKey, sampleSlice)
      .then((pt) => {
        sampleSlice.set(new Uint8Array(pt));
      });
  }

  let totalEnc = 0;
  for (const sub of sample.subsamples) totalEnc += sub.cipherBytes;
  if (totalEnc === 0) return Promise.resolve();

  return (async () => {
    const combined = new Uint8Array(totalEnc);
    let cOff = 0;
    let p = 0;
    for (const sub of sample.subsamples) {
      p += sub.clearBytes;
      if (sub.cipherBytes > 0) {
        combined.set(sampleSlice.subarray(p, p + sub.cipherBytes), cOff);
        cOff += sub.cipherBytes;
        p += sub.cipherBytes;
      }
    }
    const pt = new Uint8Array(
      await subtle.decrypt({ name: "AES-CTR", counter, length: 64 }, cryptoKey, combined)
    );
    cOff = 0;
    p = 0;
    for (const sub of sample.subsamples) {
      p += sub.clearBytes;
      if (sub.cipherBytes > 0) {
        sampleSlice.subarray(p, p + sub.cipherBytes).set(pt.subarray(cOff, cOff + sub.cipherBytes));
        cOff += sub.cipherBytes;
        p += sub.cipherBytes;
      }
    }
  })();
}

async function decryptSamplesWithSenc(buf, cryptoKey, sencParsed, sizes, sampleOffsets) {
  const subtle = getSubtle();
  const limit = Math.min(sencParsed.count, sizes.length);
  const CONCURRENCY = 64;

  for (let base = 0; base < limit; base += CONCURRENCY) {
    const end = Math.min(base + CONCURRENCY, limit);
    const tasks = [];
    for (let i = base; i < end; i++) {
      const sOff = sampleOffsets[i];
      const sSize = sizes[i];
      if (!sSize || sOff + sSize > buf.length) continue;
      tasks.push(
        decryptSingleSampleInPlace(subtle, cryptoKey, buf.subarray(sOff, sOff + sSize), sencParsed.samples[i])
      );
    }
    await Promise.all(tasks);
  }
}

function parseMoofTrackSamples(moofBox, trafBox, buf) {
  const boxes = collectBoxes(buf, trafBox.offset + trafBox.header, trafBox.end);
  const tfhd = boxes.find((b) => b.type === "tfhd");
  const trun = boxes.find((b) => b.type === "trun");
  const senc = boxes.find((b) => b.type === "senc");
  if (!tfhd || !trun || !senc) return null;

  const tfhdFlags = cencU32be(buf, tfhd.offset + 8) & 0xffffff;
  const trackId = cencU32be(buf, tfhd.offset + 12);
  let tOff = tfhd.offset + 16;
  let baseDataOffset = moofBox.offset;
  if (tfhdFlags & 0x000001) {
    baseDataOffset = cencU64be(buf, tOff);
    tOff += 8;
  }
  if (tfhdFlags & 0x000002) tOff += 4;
  let defaultSampleSize = 0;
  if (tfhdFlags & 0x000008) tOff += 4;
  if (tfhdFlags & 0x000010) {
    defaultSampleSize = cencU32be(buf, tOff);
    tOff += 4;
  }

  const trunFlags = cencU32be(buf, trun.offset + 8) & 0xffffff;
  const sampleCount = cencU32be(buf, trun.offset + 12);
  let rOff = trun.offset + 16;
  const dataOffset = trunFlags & 0x000001 ? new DataView(buf.buffer, buf.byteOffset + rOff, 4).getInt32(0, false) : 0;
  if (trunFlags & 0x000001) rOff += 4;
  if (trunFlags & 0x000004) rOff += 4;

  const sizes = new Uint32Array(sampleCount);
  const sampleOffsets = new Float64Array(sampleCount);
  let curOff = baseDataOffset + dataOffset;
  for (let i = 0; i < sampleCount; i++) {
    if (trunFlags & 0x000100) rOff += 4;
    const sz = trunFlags & 0x000200 ? cencU32be(buf, rOff) : defaultSampleSize;
    if (trunFlags & 0x000200) rOff += 4;
    if (trunFlags & 0x000400) rOff += 4;
    if (trunFlags & 0x000800) rOff += 4;
    sizes[i] = sz;
    sampleOffsets[i] = curOff;
    curOff += sz;
  }

  return { trackId, sizes, sampleOffsets, senc, boxes };
}

/**
 * Decrypt a CENC AES-CTR MP4 (`moov` + `mdat`, or fragmented `moof` + `mdat`) in place.
 * If the buffer is already an unencrypted MP4, returns it untouched.
 */
async function decryptCencMp4InPlace(inputBuffer, hexKey) {
  const buf = inputBuffer instanceof Uint8Array ? inputBuffer : new Uint8Array(inputBuffer);
  if (!hexKey) return buf;
  if (buf.length < 16 || cencFourcc(buf, 4) !== "ftyp") {
    return buf;
  }

  const top = collectBoxes(buf, 0, buf.length);
  const moov = top.find((b) => b.type === "moov");
  if (!moov) return buf;

  const traks = [];
  let off = moov.offset + moov.header;
  while (off + 8 <= moov.end) {
    const b = readBox(buf, off, moov.end);
    if (!b) break;
    if (b.type === "trak") traks.push(b);
    off = b.end;
  }

  const keyBytes = new Uint8Array(unhex(hexKey));
  if (keyBytes.length !== 16) {
    throw new Error("CENC AES-128 密钥长度必须是 32 位 hex");
  }
  const cryptoKey = await getSubtle().importKey("raw", keyBytes, { name: "AES-CTR" }, false, ["decrypt"]);
  const ivSizeByTrack = new Map();

  for (const trak of traks) {
    const boxes = collectBoxes(buf, trak.offset + trak.header, trak.end);
    const tkhd = boxes.find((b) => b.type === "tkhd");
    const trackId = tkhd && tkhd.offset + 24 <= tkhd.end
      ? cencU32be(buf, tkhd.offset + (buf[tkhd.offset + 8] === 1 ? 28 : 20))
      : 1;
    const stsd = boxes.find((b) => b.type === "stsd");
    const senc = boxes.find((b) => b.type === "senc");
    const tenc = boxes.find((b) => b.type === "tenc");
    const stbl = boxes.find((b) => b.type === "stbl");

    const defaultIvSize = tenc && tenc.offset + 16 <= tenc.end ? buf[tenc.offset + 15] || 8 : 8;
    ivSizeByTrack.set(trackId, defaultIvSize);

    stripStsdProtection(stsd, buf);

    if (senc) {
      const stblBoxes = stbl ? collectBoxes(buf, stbl.offset + stbl.header, stbl.end) : boxes;
      const { sizes, sampleOffsets } = parseSampleLocations(stblBoxes, buf);
      const sencParsed = parseSenc(senc, buf, defaultIvSize);
      await decryptSamplesWithSenc(buf, cryptoKey, sencParsed, sizes, sampleOffsets);
    }

    for (const b of boxes) {
      if (b.type === "senc" || b.type === "saiz" || b.type === "saio") {
        buf.set(cencTe.encode("free"), b.offset + 4);
      }
    }
  }

  // Handle fragmented fMP4 (`moof` boxes), if any
  const moofs = top.filter((b) => b.type === "moof");
  for (const moof of moofs) {
    let mOff = moof.offset + moof.header;
    while (mOff + 8 <= moof.end) {
      const child = readBox(buf, mOff, moof.end);
      if (!child) break;
      if (child.type === "traf") {
        const info = parseMoofTrackSamples(moof, child, buf);
        if (info) {
          const defaultIv = ivSizeByTrack.get(info.trackId) || 8;
          const sencParsed = parseSenc(info.senc, buf, defaultIv);
          await decryptSamplesWithSenc(buf, cryptoKey, sencParsed, info.sizes, info.sampleOffsets);
          for (const b of info.boxes) {
            if (b.type === "senc" || b.type === "saiz" || b.type === "saio") {
              buf.set(cencTe.encode("free"), b.offset + 4);
            }
          }
        }
      }
      mOff = child.end;
    }
  }

  return buf;
}

/**
 * Build an HTTP 200 or 206 Partial Content response for binary audio/video payloads,
 * enabling smooth seeking in ExoPlayer / Android Media3 / browsers.
 */
function buildRangeResponse(bytes, contentType, rangeHeader = "", extraHeaders = {}) {
  const total = bytes.byteLength;
  const baseHeaders = {
    "Content-Type": contentType || "application/octet-stream",
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    ...extraHeaders,
  };

  if (rangeHeader) {
    const m = /^bytes=(\d*)-(\d*)$/i.exec(String(rangeHeader).trim());
    if (m) {
      let start = m[1] === "" ? 0 : parseInt(m[1], 10);
      let end = m[2] === "" ? total - 1 : parseInt(m[2], 10);
      if (m[1] === "" && m[2] !== "") {
        // suffix range: last N bytes
        const suffixLen = parseInt(m[2], 10);
        start = Math.max(0, total - suffixLen);
        end = total - 1;
      }
      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total || end < start) {
        return new Response(null, {
          status: 416,
          headers: {
            ...baseHeaders,
            "Content-Range": `bytes */${total}`,
          },
        });
      }
      end = Math.min(end, total - 1);
      const slice = bytes.subarray(start, end + 1);
      return new Response(slice, {
        status: 206,
        headers: {
          ...baseHeaders,
          "Content-Length": String(slice.byteLength),
          "Content-Range": `bytes ${start}-${end}/${total}`,
        },
      });
    }
  }

  return new Response(bytes, {
    status: 200,
    headers: {
      ...baseHeaders,
      "Content-Length": String(total),
    },
  });
}

// ----------------------------- On-Demand HLS fMP4 Segmenter -----------------------------

/**
 * Check from initial bytes of an MP4 where `moov` ends.
 * Returns `{ complete, moovEnd }` so callers with only a 256KB Range prefix know if more header bytes are needed.
 */
function inspectMp4MoovEnd(headBytes) {
  const buf = headBytes instanceof Uint8Array ? headBytes : new Uint8Array(headBytes);
  let off = 0;
  while (off + 8 <= buf.length) {
    let size = cencU32be(buf, off);
    const type = cencFourcc(buf, off + 4);
    if (size === 1) {
      if (off + 16 > buf.length) return { complete: false, moovEnd: off + 65536 };
      size = cencU64be(buf, off + 8);
    } else if (size === 0) {
      return { complete: false, moovEnd: 0 };
    }
    if (type === "moov") {
      const moovEnd = off + size;
      return { complete: buf.length >= moovEnd, moovEnd };
    }
    off += size;
  }
  return { complete: false, moovEnd: 0 };
}

function cleanStsdForInit(stsdBox, buf) {
  const entryCount = cencU32be(buf, stsdBox.offset + 12);
  let off = stsdBox.offset + 16;
  const entries = [];
  for (let i = 0; i < entryCount && off + 8 <= stsdBox.end; i++) {
    const entry = readBox(buf, off, stsdBox.end);
    if (!entry) break;
    const copy = Uint8Array.from(buf.subarray(entry.offset, entry.end));
    const fixedHdr =
      entry.type === "encv" || entry.type === "avc1" || entry.type === "hvc1" || entry.type === "hev1"
        ? 86
        : 36;
    if (fixedHdr < copy.length) {
      const children = collectBoxes(copy, fixedHdr, copy.length);
      const frma = children.find((b) => b.type === "frma");
      const sinf = children.find((b) => b.type === "sinf");
      if (frma && frma.offset + 12 <= frma.end && (entry.type === "encv" || entry.type === "enca")) {
        copy.set(copy.subarray(frma.offset + 8, frma.offset + 12), 4);
      }
      if (sinf) {
        copy.set(cencTe.encode("free"), sinf.offset + 4);
      }
    }
    entries.push(copy);
    off = entry.end;
  }
  return cencBox("stsd", cencBe32(0), cencBe32(entries.length), ...entries);
}

function parseHlsTrack(trakBox, buf) {
  const boxes = collectBoxes(buf, trakBox.offset + trakBox.header, trakBox.end);
  const tkhd = boxes.find((b) => b.type === "tkhd");
  const mdhd = boxes.find((b) => b.type === "mdhd");
  const hdlr = boxes.find((b) => b.type === "hdlr");
  const minf = boxes.find((b) => b.type === "minf");
  if (!tkhd || !mdhd || !hdlr || !minf) {
    throw new Error("MP4 trak 缺少关键头盒");
  }

  const tkhdCopy = Uint8Array.from(buf.subarray(tkhd.offset, tkhd.end));
  if (tkhdCopy[8] === 1) tkhdCopy.fill(0, 36, 44);
  else tkhdCopy.fill(0, 28, 32);
  const trackId = cencU32be(buf, tkhd.offset + (buf[tkhd.offset + 8] === 1 ? 28 : 20));

  const mdhdCopy = Uint8Array.from(buf.subarray(mdhd.offset, mdhd.end));
  const timescale = cencU32be(buf, mdhd.offset + (buf[mdhd.offset + 8] === 1 ? 28 : 20)) || 1;
  if (mdhdCopy[8] === 1) mdhdCopy.fill(0, 32, 40);
  else mdhdCopy.fill(0, 24, 28);

  const handler = cencFourcc(buf, hdlr.offset + 16);
  const minfChildren = [];
  let mOff = minf.offset + minf.header;
  while (mOff + 8 <= minf.end) {
    const b = readBox(buf, mOff, minf.end);
    if (!b) break;
    if (b.type === "stbl") {
      const stblBoxes = collectBoxes(buf, b.offset + b.header, b.end);
      const stsd = stblBoxes.find((x) => x.type === "stsd");
      minfChildren.push(
        cencBox(
          "stbl",
          cleanStsdForInit(stsd, buf),
          cencBox("stts", cencBe32(0), cencBe32(0)),
          cencBox("stsc", cencBe32(0), cencBe32(0)),
          cencBox("stsz", cencBe32(0), cencBe32(0), cencBe32(0)),
          cencBox("stco", cencBe32(0), cencBe32(0))
        )
      );
    } else {
      minfChildren.push(buf.subarray(b.offset, b.end));
    }
    mOff = b.end;
  }

  const trakParts = [tkhdCopy];
  const edts = boxes.find((b) => b.type === "edts");
  if (edts) {
    const edtsCopy = Uint8Array.from(buf.subarray(edts.offset, edts.end));
    const elst = collectBoxes(edtsCopy, 8, edtsCopy.length).find((b) => b.type === "elst");
    if (elst && elst.offset + 24 <= elst.end) {
      const elstVer = edtsCopy[elst.offset + 8];
      if (elstVer === 1 && elst.offset + 32 <= elst.end) {
        edtsCopy.fill(0, elst.offset + 16, elst.offset + 24);
      } else {
        edtsCopy.fill(0, elst.offset + 16, elst.offset + 20);
      }
    }
    trakParts.push(edtsCopy);
  }
  trakParts.push(cencBox("mdia", mdhdCopy, buf.subarray(hdlr.offset, hdlr.end), cencBox("minf", ...minfChildren)));
  const cleanTrak = cencBox("trak", ...trakParts);

  const stbl = boxes.find((b) => b.type === "stbl");
  const stblBoxes = stbl ? collectBoxes(buf, stbl.offset + stbl.header, stbl.end) : boxes;
  const { sampleCount, sizes, sampleOffsets } = parseSampleLocations(stblBoxes, buf);

  const stts = boxes.find((b) => b.type === "stts");
  const durations = new Uint32Array(sampleCount);
  if (stts) {
    const sttsN = cencU32be(buf, stts.offset + 12);
    let di = 0;
    for (let i = 0; i < sttsN; i++) {
      const c = cencU32be(buf, stts.offset + 16 + i * 8);
      const d = cencU32be(buf, stts.offset + 20 + i * 8);
      for (let k = 0; k < c && di < sampleCount; k++) durations[di++] = d;
    }
  }
  const dts = new Float64Array(sampleCount + 1);
  for (let i = 0; i < sampleCount; i++) dts[i + 1] = dts[i] + durations[i];

  const ctts = boxes.find((b) => b.type === "ctts");
  let cto = null;
  let hasNegCto = false;
  if (ctts) {
    cto = new Int32Array(sampleCount);
    const ver = buf[ctts.offset + 8];
    const cn = cencU32be(buf, ctts.offset + 12);
    let ci = 0;
    for (let i = 0; i < cn; i++) {
      const c = cencU32be(buf, ctts.offset + 16 + i * 8);
      const val = ver === 0 ? cencU32be(buf, ctts.offset + 20 + i * 8) : cencI32be(buf, ctts.offset + 20 + i * 8);
      if (val < 0) hasNegCto = true;
      for (let k = 0; k < c && ci < sampleCount; k++) cto[ci++] = val;
    }
  }

  const stss = boxes.find((b) => b.type === "stss");
  let syncSet = null;
  if (stss) {
    syncSet = new Set();
    const sn = cencU32be(buf, stss.offset + 12);
    for (let i = 0; i < sn; i++) {
      syncSet.add(cencU32be(buf, stss.offset + 16 + i * 4) - 1);
    }
  }

  const senc = boxes.find((b) => b.type === "senc");
  const tenc = boxes.find((b) => b.type === "tenc");
  const defaultIv = tenc && tenc.offset + 16 <= tenc.end ? buf[tenc.offset + 15] || 8 : 8;
  const sencParsed = senc ? parseSenc(senc, buf, defaultIv) : null;

  return {
    trackId,
    handler,
    timescale,
    count: sampleCount,
    sizes,
    offsets: sampleOffsets,
    durations,
    dts,
    cto,
    hasNegCto,
    syncSet,
    sencParsed,
    cleanTrak,
  };
}

function trackByteSum(tr, start, end) {
  let tot = 0;
  for (let i = start; i < end; i++) tot += tr.sizes[i];
  return tot;
}

function segmentRawSpan(tracksData) {
  let minOff = Infinity;
  let maxEnd = 0;
  for (const { tr, start, end } of tracksData) {
    if (end <= start) continue;
    for (let i = start; i < end; i++) {
      const o = tr.offsets[i];
      const e = o + tr.sizes[i];
      if (o < minOff) minOff = o;
      if (e > maxEnd) maxEnd = e;
    }
  }
  return { minOff, maxEnd };
}

/**
 * Parse MP4 `ftyp + moov` header into an fMP4 `initMp4` and HLS VOD segment plan
 * bounded cleanly to <= ~1.2 MB per segment (well below EdgeOne's ~5 MB limit).
 */
function parseMp4ForHls(headBytes) {
  const buf = headBytes instanceof Uint8Array ? headBytes : new Uint8Array(headBytes);
  const top = collectBoxes(buf, 0, buf.length);
  const ftyp = top.find((b) => b.type === "ftyp");
  const moov = top.find((b) => b.type === "moov");
  if (!ftyp || !moov) {
    throw new Error("MP4 缺少 ftyp/moov");
  }

  const mvhd = collectBoxes(buf, moov.offset + moov.header, moov.end).find((b) => b.type === "mvhd");
  if (!mvhd) throw new Error("MP4 缺少 mvhd");
  const mvhdCopy = Uint8Array.from(buf.subarray(mvhd.offset, mvhd.end));
  if (mvhdCopy[8] === 1) mvhdCopy.fill(0, 32, 40);
  else mvhdCopy.fill(0, 24, 28);

  const tracks = [];
  let off = moov.offset + moov.header;
  while (off + 8 <= moov.end) {
    const b = readBox(buf, off, moov.end);
    if (!b) break;
    if (b.type === "trak") {
      const tr = parseHlsTrack(b, buf);
      if (tr.handler === "vide" || tr.handler === "soun") {
        tracks.push(tr);
      }
    }
    off = b.end;
  }
  if (tracks.length === 0) {
    throw new Error("MP4 中未找到音频或视频轨道");
  }

  const mvex = cencBox(
    "mvex",
    ...tracks.map((t) =>
      cencBox("trex", cencBe32(0), cencBe32(t.trackId), cencBe32(1), cencBe32(0), cencBe32(0), cencBe32(0))
    )
  );
  const initMp4 = cencConcat(
    buf.subarray(ftyp.offset, ftyp.end),
    cencBox("moov", mvhdCopy, ...tracks.map((t) => t.cleanTrak), mvex)
  );

  const vTrak = tracks.find((t) => t.handler === "vide");
  const aTrak = tracks.find((t) => t.handler === "soun");
  const segments = [];
  const TARGET_BYTES = 1_100_000;
  const TARGET_SEC = 10;
  const MAX_SEC = 15;

  if (vTrak) {
    const syncList = vTrak.syncSet && vTrak.syncSet.size > 0
      ? [...vTrak.syncSet].sort((a, b) => a - b)
      : [0];
    if (syncList[0] !== 0) syncList.unshift(0);
    const boundaries = [...syncList.slice(1), vTrak.count];

    let vStart = 0;
    let aStart = 0;
    let prevCandEnd = 0;

    for (let bi = 0; bi < boundaries.length; bi++) {
      const candEnd = boundaries[bi];
      const isLast = bi === boundaries.length - 1;
      const durSec = (vTrak.dts[candEnd] - vTrak.dts[vStart]) / vTrak.timescale;
      const vBytes = trackByteSum(vTrak, vStart, candEnd);

      if (!isLast && durSec < TARGET_SEC && vBytes < TARGET_BYTES) {
        prevCandEnd = candEnd;
        continue;
      }
      const useEnd =
        (durSec > MAX_SEC || vBytes > TARGET_BYTES * 1.25) && prevCandEnd > vStart
          ? prevCandEnd
          : candEnd;
      const segDur = (vTrak.dts[useEnd] - vTrak.dts[vStart]) / vTrak.timescale;

      let aEnd = aTrak ? aStart : 0;
      if (aTrak) {
        if (useEnd === vTrak.count) {
          aEnd = aTrak.count;
        } else {
          const targetSec = vTrak.dts[useEnd] / vTrak.timescale;
          while (aEnd < aTrak.count && aTrak.dts[aEnd] / aTrak.timescale < targetSec) {
            aEnd++;
          }
        }
      }

      const vSpan = segmentRawSpan([{ tr: vTrak, start: vStart, end: useEnd }]);
      const aSpan = aTrak && aEnd > aStart ? segmentRawSpan([{ tr: aTrak, start: aStart, end: aEnd }]) : null;
      const combinedMin = Math.min(vSpan.minOff, aSpan ? aSpan.minOff : Infinity);
      const combinedMax = Math.max(vSpan.maxEnd, aSpan ? aSpan.maxEnd : 0);
      const ranges =
        combinedMax - combinedMin <= 1_800_000
          ? [{ start: combinedMin, end: combinedMax - 1 }]
          : [
              { start: vSpan.minOff, end: vSpan.maxEnd - 1 },
              ...(aSpan ? [{ start: aSpan.minOff, end: aSpan.maxEnd - 1 }] : []),
            ];

      segments.push({
        idx: segments.length,
        durSec: Math.max(0.04, Number(segDur.toFixed(3))),
        ranges,
        slices: [
          { handler: "vide", start: vStart, end: useEnd },
          ...(aTrak && aEnd > aStart ? [{ handler: "soun", start: aStart, end: aEnd }] : []),
        ],
      });

      vStart = useEnd;
      aStart = aEnd;
      prevCandEnd = candEnd;
      if (useEnd < candEnd) bi--;
    }
  } else if (aTrak) {
    let aStart = 0;
    while (aStart < aTrak.count) {
      let aEnd = aStart;
      let bytes = 0;
      while (aEnd < aTrak.count) {
        const dur = (aTrak.dts[aEnd + 1] - aTrak.dts[aStart]) / aTrak.timescale;
        if (aEnd > aStart && (dur >= TARGET_SEC || bytes + aTrak.sizes[aEnd] > TARGET_BYTES)) break;
        bytes += aTrak.sizes[aEnd];
        aEnd++;
      }
      const span = segmentRawSpan([{ tr: aTrak, start: aStart, end: aEnd }]);
      segments.push({
        idx: segments.length,
        durSec: Math.max(0.04, Number(((aTrak.dts[aEnd] - aTrak.dts[aStart]) / aTrak.timescale).toFixed(3))),
        ranges: [{ start: span.minOff, end: span.maxEnd - 1 }],
        slices: [{ handler: "soun", start: aStart, end: aEnd }],
      });
      aStart = aEnd;
    }
  }

  return { initMp4, moovEnd: moov.end, tracks, segments };
}
function renderHlsPlaylist(segments, initUrl, segUrlBuilder) {
  const maxDur = Math.max(1, Math.ceil(Math.max(...segments.map((s) => s.durSec), 1)));
  const lines = [
    "#EXTM3U",
    "#EXT-X-VERSION:7",
    `#EXT-X-TARGETDURATION:${maxDur}`,
    "#EXT-X-MEDIA-SEQUENCE:0",
    "#EXT-X-PLAYLIST-TYPE:VOD",
    `#EXT-X-MAP:URI="${initUrl}"`,
  ];
  for (const seg of segments) {
    lines.push(`#EXTINF:${seg.durSec.toFixed(3)},`);
    lines.push(segUrlBuilder(seg.idx));
  }
  lines.push("#EXT-X-ENDLIST");
  return lines.join("\n") + "\n";
}

function buildFmp4Traf(tr, start, end, seqDataOffset) {
  const n = end - start;
  const isVideo = tr.handler === "vide";
  const hasCto = isVideo && Boolean(tr.cto);
  const trunVer = hasCto && tr.hasNegCto ? 1 : 0;
  const flags = isVideo ? 0x000301 | 0x000400 | (hasCto ? 0x000800 : 0) : 0x000301;
  const stride = isVideo ? (hasCto ? 16 : 12) : 8;
  const rows = new Uint8Array(n * stride);
  const dv = new DataView(rows.buffer);

  for (let i = 0; i < n; i++) {
    const idx = start + i;
    const base = i * stride;
    dv.setUint32(base, tr.durations[idx], false);
    dv.setUint32(base + 4, tr.sizes[idx], false);
    if (isVideo) {
      const isSync = tr.syncSet ? tr.syncSet.has(idx) : i === 0;
      dv.setUint32(base + 8, isSync ? 0x02000000 : 0x01010000, false);
      if (hasCto) dv.setInt32(base + 12, tr.cto[idx], false);
    }
  }

  const tfhd = cencBox("tfhd", cencBe32(0x020000), cencBe32(tr.trackId));
  const tfdt = cencBox("tfdt", cencBe32(0x01000000), cencBe64(Math.round(tr.dts[start])));
  const trun = cencBox("trun", cencBe32(((trunVer & 0xff) << 24) | flags), cencBe32(n), cencBe32(seqDataOffset), rows);
  return cencBox("traf", tfhd, tfdt, trun);
}

/**
 * Build a single decrypted fMP4 HLS media segment (`styp + moof + mdat`) from
 * CDN Byte-Range buffers matching `seg.ranges`.
 */
async function buildHlsSegment(parsedMeta, segIndex, fetchedRangeBuffers, hexKey = "") {
  const seg = parsedMeta.segments[segIndex];
  if (!seg) throw new Error(`无效的分片索引: ${segIndex}`);

  const subtle = getSubtle();
  const keyBytes = hexKey ? new Uint8Array(unhex(hexKey)) : null;
  const cryptoKey =
    keyBytes && keyBytes.length === 16
      ? await subtle.importKey("raw", keyBytes, { name: "AES-CTR" }, false, ["decrypt"])
      : null;

  const findSlice = (offset, size) => {
    for (let r = 0; r < seg.ranges.length; r++) {
      const rg = seg.ranges[r];
      if (offset >= rg.start && offset + size - 1 <= rg.end) {
        const rel = offset - rg.start;
        return Uint8Array.from(fetchedRangeBuffers[r].subarray(rel, rel + size));
      }
    }
    throw new Error(`分片字节范围越界 (${offset}+${size})`);
  };

  const trackPayloads = [];
  for (const sl of seg.slices) {
    const tr = parsedMeta.tracks.find((t) => t.handler === sl.handler);
    if (!tr) continue;
    const samples = new Array(sl.end - sl.start);
    const CONCURRENCY = 64;
    for (let b = sl.start; b < sl.end; b += CONCURRENCY) {
      const lim = Math.min(b + CONCURRENCY, sl.end);
      const jobs = [];
      for (let i = b; i < lim; i++) {
        const sampleBuf = findSlice(tr.offsets[i], tr.sizes[i]);
        const localIdx = i - sl.start;
        samples[localIdx] = sampleBuf;
        if (cryptoKey && tr.sencParsed && tr.sencParsed.samples[i]) {
          jobs.push(decryptSingleSampleInPlace(subtle, cryptoKey, sampleBuf, tr.sencParsed.samples[i]));
        }
      }
      if (jobs.length) await Promise.all(jobs);
    }
    trackPayloads.push({ tr, start: sl.start, end: sl.end, payload: cencConcat(...samples) });
  }

  const styp = cencBox("styp", cencTe.encode("msdh"), cencBe32(0), cencTe.encode("msdhmsix"));
  const mfhd = cencBox("mfhd", cencBe32(0), cencBe32(segIndex + 1));
  const dummyMoof = cencBox(
    "moof",
    mfhd,
    ...trackPayloads.map((tp) => buildFmp4Traf(tp.tr, tp.start, tp.end, 0))
  );

  let runningOffset = dummyMoof.length + 8;
  const realTrefs = trackPayloads.map((tp) => {
    const traf = buildFmp4Traf(tp.tr, tp.start, tp.end, runningOffset);
    runningOffset += tp.payload.length;
    return traf;
  });
  const realMoof = cencBox("moof", mfhd, ...realTrefs);
  const mdat = cencBox("mdat", ...trackPayloads.map((tp) => tp.payload));
  return cencConcat(styp, realMoof, mdat);
}

// ==================== src/hongguo.js ====================
/**
 * Pure-JS / WebCrypto anonymous Hongguo (com.phoenix.read / aid=8662) short drama protocol client.
 * Zero Node-only dependencies; compatible with Tencent Cloud EdgeOne Pages Edge Functions.
 */

const PACKAGE = "com.phoenix.read";
const VERSION_NAME = "7.3.9.32";
const VERSION_CODE = "73932";
const AID = "8662";
const APP_NAME = "novelread";
const DEVICE_PLATFORM = "android";

const API_ORIGIN = "https://api5-normal-sinfonlinea.fqnovel.com";
const REGISTER_ORIGIN = "https://log5-applog-lq.fqnovel.com";
const PATH_REGISTER = "/service/2/device_register/";
const PATH_SERIES = "/novel/player/video_detail/v1/";
const PATH_PLAYBACK_MODEL = "/novel/player/video_model/v1/";
const SITE_ORIGIN = "https://hongguoduanju.com";
const PUBLIC_FALLBACK_PLAY_URL = `${SITE_ORIGIN}/api/video/protected/fallback-play-info`;
const WEB_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const HONGGUO_KV_KEY = "fqedge:hongguo_device:v1";

const HG_DEFAULT_DEVICE = {
  brand: "Xiaomi",
  model: "23127PN0CC",
  os_version: "14",
  os_api: 34,
  build: "UKQ1.230804.001",
  resolution: "1200*2670",
  dpi: 460,
  channel: "xiaomi_8662_64",
};

const u8hex = (s) => new Uint8Array(unhex(s));
const u8md5 = (b) => new Uint8Array(unhex(md5(b)));

const _PLAYBACK_LICENSE_ID = "1611921764";
const _ARGUS_SIGN_KEY = u8hex("fc78e0a9657a0c748ce51559903ccf03510e51d3cff232d71343e88a321c5304");
const _ARGUS_AES_KEY = u8hex("d31e3718288a1027baab59f146a09a9c");
const _ARGUS_AES_IV = u8hex("ea180a0336ed352fcd24e4d50018ae54");
const _ARGUS_MASK = Uint8Array.from([0xf2, 0xf7, 0xfc, 0xff, 0xf2, 0xf7, 0xfc, 0xff]);
const _ARGUS_TAIL = Uint8Array.from([0xea, 0xfb, 0x2c, 0xfe, 0x85, 0x68, 0x51, 0x91, 0x54]);

const _TT_ENCRYPT_CONSTANT = u8hex(
  "4dd4c2e6b83162090e52b3c7a6733ba41cb2462b829ab58a196b39db57177524" +
    "f49baf7f08e8d68d26a72e37c1a95a2f1f05a51892aef2949732b62a38aadd58"
);
const _TT_ENCRYPT_PREFIX = u8hex(
  "3176c9b6d71579d7e82179c9e7cbde787b54d541bad3b15f2e8fed92293fa25a"
);

const _PLAYBACK_V5_LICENSE = "646637794";
const _PLAYBACK_V5_MAGIC = u8hex("2d4b4fca49750d433fb5ae2c226dcc56");
const _PLAYBACK_V5_SIGN_KEY = u8hex(
  "b23c2a470a20d105dc3f8c4438f8272ed46d6c89ffdcdedd5108698d26e9489d"
);
const _PLAYBACK_V5_SBOX = u8hex(
  "53290fe9e51f316f90f74a7e034d367784ab49237cd0135cdc632c322fd3be0e2624a417ecd9151a7ff64f60730a87f9445ec6ada2f865d22b696c4188f24c0d" +
    "f37b75510b939f6bc2fe6883e68bc8c722181ba0bdb08c9871b50c9a16b46eea8eed20ba4b8a14e0fcf1468dbbef05a93e5a9d7dcf06898635c1fd99f5de287a" +
    "80c594daaab19b6279fbd75070cb52eb2555c456e39e7839853874e2f0013ac0b64742d8ca10e4b79c955de8b843ce4ed464a6a72ed508091c92e7b3eedd1e1d" +
    "d12afac321618fa3d65f9167c982f43d66a53c6a1997585b346dbf9672ff37cdbc073b2dae11453304df00815476b2a13fccdb30b957a8acafe1274002485912" +
    "38922563e36406d37a24100b7902a028044e218453c2a399199c9d13dc40c55ba67e502273850ebdc1a2e2188b8f2d9e3cb909b8c46a2a9f4a6dd93007eafa65" +
    "b7b3a881aa908cc74f0ad76bbbb58617c37012ca05a469fd44e62eecf1e4272ce860c0ae5eadf99b20d8f0234174006f3f110d7657d01645d4eff8f71471cbfe" +
    "1cb2f52648727bf3c9de55153e031b4d61757db63dbf7782eeafe9018a8891362fb14759ac32bab03b349aeb5a377c5156be4c8dfbe13a684bda39cf836697c8" +
    "94545fe0f2491acea9fc6252f4ff1e0fe72bd2df6e67a7f635e5bcc6d1a5dd951d89960887a18eb40c785cdb1f80ed42299333ab98cdd67f316cd54346585dcc" +
    "d759fb722789b08807cc0fda293f7e5e1819bb0353517020b31d3d00374952bea2c421e862040a9ec892a05b266b7a0d0cc316f483b81af39715657ffe32ad8d" +
    "e0c13077646035236ee5363e5f900e9a7cf850a81cd9960b6df73317226f99eaa6fff15cec34acb98246639b918ab2851466a7cdfc4ad1b52c2ae95a58d3734e" +
    "47ddd5b7560193f644ef9c408b7dee39b4d6aabf4de761e3252d4c7ba3843187745d55e6a5db05d42b45caed43c0c5d0b64bfa9d94a4a9d8f2f0e1a108dcfd28" +
    "8fd2bc1fc7bd675412138169cb09249875ba3b68cfb11180afae104fc9789571c6dfce02413886796ae21e3c488cc21b9f423a066c2eabf98e2fdeeb5776e4f5" +
    "d09a515ba58cbbab3e37b09fd4f6d9244df80512e84cd7956be301cf64f1429d58577cc241f3a2c655144f81aaf95a4e108da894b38970561ae9002619fbbac9" +
    "1fa922ed202bfc62cb08e0de2a7f3631435f8b47c8a3c563b4db4071ce74c46da6fa696a9e282d1e825d663b93bfd56c48dce1884bb10fccea063929f746443f" +
    "d830a4232e53da21a1f2d1bdfebc3a02c10a1b8ad31d04fd616590d272ac737e98eb33af60528716bee78ec0ee8699031177277d9cff32542c67caf5f4459168" +
    "1335ae0e178f3409a7803db83892dde5b9b7f0c750e24aef077badd678a09b850b84ec1597e4963cb5e675df1c0d6fb618496ecd76c35c798325590c2fb27a5e"
);

const _MEDUSA_V5_VERSION = 5;
const _MEDUSA_V5_SDK_VERSION = "v04.10.03-ml-android";
const _MEDUSA_V5_SDK_CODE = 0x040a0300;
const _MEDUSA_V5_ENV_VERSION = "v04.10.03.04-bugfix";
const _MEDUSA_V5_PACKED_HEAD = 0xca;
const _MEDUSA_DEVICE_STATUS = 369;
const _MEDUSA_DEVICE_FLAGS = Uint8Array.from([0x04, 0x05, 0, 0, 0, 0, 0, 0]);
const _MEDUSA_INSTALL_ANCHOR = 1795440816000;
const _NOT_SET = "!notset!";
const _NO_PERM = "!noperm!";
const _NO_PERM_INT = -888888;

const _F13_V5_IV = [0x79e0f2fb, 0xc8b52570, 0xebc2f8cd, 0x7c104d93];
const _F13_V5_FINAL = [0x19be4866, 0xe85986b4, 0xe19b326e, 0x71d1d7d4];
const _F13_V5_PAD = [0x84, 0x96, 0x77, 0x9d, 0xd4, 0x15, 0x0b, 0xf8];
const _F13_V5_K = [
  0xa7aefe20, 0x7149f1d6, 0x47e4ca07, 0xe9b58f67, 0x93b924de, 0xc614d0f5, 0x38afe0ef, 0xb2bbad73,
  0xe24444c3, 0x9d3aec9b, 0xdf7b37e4, 0xd8b16d40, 0xf8ac31b8, 0x76b9a90b, 0x31d833ee, 0x953fce64,
  0x6a6b2b48, 0x8c138276, 0x6d24a010, 0x18da124b, 0xbbeb82ee, 0x39f7ea56, 0x149f4fe1, 0x229946bc,
  0x0327f309, 0xf4f50e66, 0x62d569aa, 0x78419f92, 0x4db088a7, 0x7430a018, 0xf31d88f4, 0x2f4ed651,
  0x9b13fe59, 0x45c5910d, 0x374bf0ec, 0xd5a5b69e, 0xefaceb16, 0x714f4811, 0x4c98233b, 0xc9e6e7b1,
  0xd0623b3f, 0xdf5e4f6f, 0xccb31244, 0xaddab856, 0x6faf9c9e, 0x62804e10, 0x6fa7e29d, 0x7e429d51,
  0xcdb31e01, 0xb339e419, 0xe497a8a3, 0xebeca6bc, 0x1746cd57, 0xfbf4f54a, 0xd5ea2a8b, 0xb4f02ed2,
  0x0512b192, 0xefad4d29, 0xd59bec05, 0x2a1436e2, 0xfaea73c1, 0x1ebdbae8, 0x8ff257bd, 0x2d59351d,
];
const _F13_V5_ORDER = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
  0, 10, 5, 14, 3, 4, 15, 13, 6, 1, 12, 8, 9, 7, 11, 2,
  8, 10, 3, 1, 14, 3, 7, 2, 5, 0, 13, 9, 11, 4, 15, 12,
  8, 9, 15, 10, 2, 6, 5, 13, 13, 1, 7, 3, 11, 14, 4, 12,
];
const _F13_V5_SHIFT = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];
const _BRANCH0_TT = [
  0xebb64faf, 0x07aadcc2, 0xcf3187bf, 0xe01138ff, 0x6d0bfcff, 0x5a30a3be, 0xb41ad638, 0x34180eb8,
  0xf233eb6f, 0xb1a584cc, 0xccc30dc7, 0x47d1db51, 0xd55653de, 0x70a84fa1, 0x57473c12, 0xf76f0288,
  0x2c077f0a, 0xda0dcad0, 0xfbb86f6c, 0xfdc4cf00, 0x688a020d, 0xe676c6a6, 0x8cd6338b, 0x1a3c8d0e,
  0xcce8b06b, 0x6ad0ed0b, 0xa0522717, 0xdc71ac83, 0x2285db71, 0xd5b4dda6, 0x736f8650, 0x6560306c,
  0x617ce2a6, 0xe423417e, 0x0a40e143, 0x544e4032, 0x88dffb2a, 0x716c1ae0, 0x4c467a88, 0x05b23bb3,
  0xe1d0b866, 0xbaa3dcb8, 0xae3374d3, 0xc3381a50, 0x1702f75b, 0xfe6da368, 0xf0b4cf48, 0x4e0ffbb8,
  0x72aad10d, 0x26c53a3d, 0xf2bce0f6, 0xb4557581, 0x4a257fdd, 0x8c3182a2, 0xab0b3b86, 0x3d5dfb14,
  0x4f103634, 0xd37b52d7, 0x444eff16, 0xeb0a33d1, 0x6ca86f6e, 0x00284ba7, 0x08387cfa, 0x5fb37586,
];
const _BRANCH0_INIT = [
  0x7aba4fc8, 0x67166507, 0x6403fa00, 0x340f512f,
  984304912, 3005047866, 2874125293, 2152413264,
];

const hgTe = new TextEncoder();
const hgTd = new TextDecoder();

const hgRol32 = (v, n) => ((n &= 31) === 0 ? v >>> 0 : ((v << n) | (v >>> (32 - n))) >>> 0);
const hg_ror32 = (v, n) => ((n &= 31) === 0 ? v >>> 0 : ((v >>> n) | (v << (32 - n))) >>> 0);
const hg_ror64 = (v, n) => {
  v &= 0xffffffffffffffffn;
  n = BigInt(n & 63);
  return n === 0n ? v : ((v >> n) | (v << (64n - n))) & 0xffffffffffffffffn;
};
const rol64 = (v, n) => {
  v &= 0xffffffffffffffffn;
  n = BigInt(n & 63);
  return n === 0n ? v : ((v << n) | (v >> (64n - n))) & 0xffffffffffffffffn;
};
const ror8 = (v, n) => ((n &= 7) === 0 ? v & 0xff : (((v & 0xff) >> n) | ((v & 0xff) << (8 - n))) & 0xff);
const hg_le32 = (v) => Uint8Array.from([v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff]);
const u32le = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
const u32be = (b, o) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
const putU32le = (b, o, v) => {
  b[o] = v & 0xff;
  b[o + 1] = (v >>> 8) & 0xff;
  b[o + 2] = (v >>> 16) & 0xff;
  b[o + 3] = (v >>> 24) & 0xff;
};
const putU32be = (b, o, v) => {
  b[o] = (v >>> 24) & 0xff;
  b[o + 1] = (v >>> 16) & 0xff;
  b[o + 2] = (v >>> 8) & 0xff;
  b[o + 3] = v & 0xff;
};
const u64le = (b, o) => new DataView(b.buffer, b.byteOffset + o, 8).getBigUint64(0, true);
const putU64le = (b, o, v) =>
  new DataView(b.buffer, b.byteOffset + o, 8).setBigUint64(0, v & 0xffffffffffffffffn, true);

function hg_concatBytes(...arrs) {
  return new Uint8Array(concatArrayBuffers(...arrs));
}

async function aesCbcEncryptPkcs7(keyBytes, ivBytes, plainBytes) {
  const subtle = getSubtle();
  const key = await subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, ["encrypt"]);
  const out = await subtle.encrypt({ name: "AES-CBC", iv: ivBytes }, key, plainBytes);
  return new Uint8Array(out);
}

async function aesCbcDecryptPkcs7(keyBytes, ivBytes, cipherBytes) {
  const subtle = getSubtle();
  const key = await subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, ["decrypt"]);
  const out = await subtle.decrypt({ name: "AES-CBC", iv: ivBytes }, key, cipherBytes);
  return new Uint8Array(out);
}

function varint(val) {
  let v = BigInt(val) & 0xffffffffffffffffn;
  const out = [];
  while (v > 127n) {
    out.push(Number(v & 127n) | 128);
    v >>= 7n;
  }
  out.push(Number(v));
  return Uint8Array.from(out);
}

const zigzag = (val) => {
  const v = BigInt(val);
  return v >= 0n ? (v << 1n) & 0xffffffffffffffffn : ((v << 1n) ^ -1n) & 0xffffffffffffffffn;
};
const protoBytes = (tag, body) =>
  body && body.length ? hg_concatBytes(varint((tag << 3) | 2), varint(body.length), body) : new Uint8Array(0);
const protoEmpty = (tag) => hg_concatBytes(varint((tag << 3) | 2), Uint8Array.from([0]));
const protoString = (tag, s) => protoBytes(tag, hgTe.encode(s));
const protoSint = (tag, v) => hg_concatBytes(varint((tag << 3) | 0), varint(zigzag(v)));
const protoVarint = (tag, v) => hg_concatBytes(varint((tag << 3) | 0), varint(v));
const protoFloat = (tag, v) => {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setFloat32(0, v, true);
  return hg_concatBytes(varint((tag << 3) | 5), b);
};

function getIv(iv, data) {
  let val = iv >>> 0;
  for (let i = 0; i < data.length; i++) {
    const b = data[i];
    if ((i & 1) === 0) val = ((val >>> 4) ^ val ^ (val << 6) ^ b) >>> 0;
    else val = (~((val >>> 7) ^ val ^ (b | (val << 12)))) >>> 0;
  }
  return val >>> 0;
}

const _UNRESERVED = new Set("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.!~*'()");
function encodeComp(s) {
  let out = "";
  for (const ch of hgTe.encode(s)) {
    const c = String.fromCharCode(ch);
    out += _UNRESERVED.has(c) ? c : "%" + ch.toString(16).toUpperCase().padStart(2, "0");
  }
  return out;
}
const encodeQuery = (pairs) => pairs.map(([k, v]) => `${encodeComp(k)}=${encodeComp(v)}`).join("&");

function queryValue(q, name) {
  for (const p of q.split("&")) {
    const idx = p.indexOf("=");
    if (idx > -1 && decodeURIComponent(p.slice(0, idx)) === name) {
      return decodeURIComponent(p.slice(idx + 1));
    }
  }
  return "";
}

function f13Tail(head) {
  let h = 0x20220420;
  for (let i = 0; i < 8; i++) {
    const cb = head[i];
    if ((i & 1) === 0) h = ((h << 7) ^ cb ^ (h >>> 3) ^ h) >>> 0;
    else h = (~(((h << 11) | cb) ^ (h >>> 5) ^ h)) >>> 0;
  }
  const out = hg_le32(h);
  out[0] &= 0xdb;
  out[3] ^= 1;
  return out;
}

function f13HeadMd5(querySm3, bodyMd5, ts) {
  const buf = hg_concatBytes(querySm3, bodyMd5, hg_le32(ts));
  const w = (at) => u32le(buf, at);
  const pad = Uint8Array.from(_F13_V5_PAD.map((b) => ror8(b, (ts - 1) & 7)));
  const m = [
    w(36), w(32), u32le(pad, 0), w(24),
    w(40), w(28), u32le(pad, 4), w(44),
    w(0), w(4), w(8), 0x1a0,
    w(48), w(16), w(20), w(12),
  ];
  const iv = _F13_V5_IV.map((v) => hg_ror32(v, (ts + 2) & 31));
  let [a, b, c, d] = iv;
  for (let i = 0; i < 64; i++) {
    const q = (i / 16) | 0;
    let f;
    if (q === 0) f = (d ^ (b & (c ^ d))) >>> 0;
    else if (q === 1) f = (c ^ (d & (b ^ c))) >>> 0;
    else if (q === 2) f = (b ^ c ^ d) >>> 0;
    else f = (c ^ (b | ~d)) >>> 0;
    const k = hg_ror32(_F13_V5_K[i], (ts + 3 + q) & 31);
    const x = (a + f + m[_F13_V5_ORDER[i]] + k) >>> 0;
    const nb = (b + hgRol32(x, _F13_V5_SHIFT[i])) >>> 0;
    a = d;
    d = c;
    c = b;
    b = nb;
  }
  const out = new Uint8Array(16);
  [a, b, c, d].forEach((st, idx) => {
    const val = (((iv[idx] + st) >>> 0) ^ hg_ror32(_F13_V5_FINAL[idx], (ts + 8) & 31)) >>> 0;
    putU32le(out, idx * 4, val);
  });
  return out;
}

function f13HeadSha(querySm3, bodyMd5, ts) {
  const seed = 0x9d4a97c2;
  const count = (seed + ts) >>> 0;
  const table = _BRANCH0_TT.map((v) => hg_ror32(v, count + 1));
  const shift = (count + 2) & 7;
  const pad = Uint8Array.from([0xfa, 0x45, 0x61, 0xd7].map((v) => ((v | (v << 8)) >> shift) & 0xff));
  const data = hg_concatBytes(querySm3, bodyMd5, hg_le32(ts), pad, u8hex("00000000000001a0"));
  const di = [];
  for (let i = 0; i < data.length; i += 4) di.push(u32be(data, i));
  let di0 = di[0];
  for (let i = 0; i < 112; i++) {
    const di1 = di[i + 1];
    const di14 = di[i + 14];
    const r1 = (hgRol32(di1, 14) ^ hgRol32(di1, 25) ^ (di1 >>> 3)) >>> 0;
    const r2 = (hgRol32(di14, 13) ^ hgRol32(di14, 15) ^ (di14 >>> 10)) >>> 0;
    di.push((di0 + di[i + 9] + r1 + r2) >>> 0);
    di0 = di1;
  }
  const initial = _BRANCH0_INIT.map((v) => hg_ror32(v, count));
  let st = [...initial];
  const [r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10] = [96, 1, 3, 4, 0, 6, 5, 2, 0, 7, 7];
  for (let i = 0; i < r0; i++) {
    const base = (seed + i) >>> 0;
    const w = di[base & 127];
    const n1 = (((st[r3] ^ st[r4]) & st[r1]) ^ st[r3]) >>> 0;
    const n2 = (hgRol32(st[r1], 26) ^ hgRol32(st[r1], 21) ^ hgRol32(st[r1], 7)) >>> 0;
    const n4 = (w + n1 + n2 + table[base & 63] + st[r5]) >>> 0;
    const n5 = (hgRol32(st[r2], 30) ^ hgRol32(st[r2], 19) ^ hgRol32(st[r2], 10)) >>> 0;
    const n6 = ((st[r2] & st[r6]) | ((st[r2] | st[r6]) & st[r7])) >>> 0;
    const n7 = (n5 + n6) >>> 0;
    const old = st[r9];
    st = [st[st.length - 1], ...st.slice(0, -1)];
    st[r10] = (n7 + n4) >>> 0;
    st[r8] = (old + n4) >>> 0;
  }
  const result = new Uint8Array(32);
  st.forEach((v, i) => putU32be(result, i * 4, (v + initial[i]) >>> 0));
  const out = new Uint8Array(16);
  for (let i = 0; i < 16; i++) out[i] = result[i] ^ result[i + 16];
  return out;
}

function f13V5(querySm3, bodyMd5, ts) {
  const variant = getIv(getIv(getIv(0x20230928, querySm3), bodyMd5), hg_le32(ts)) & 15;
  let head;
  if (variant === 5) head = f13HeadMd5(querySm3, bodyMd5, ts);
  else if (variant === 12) head = f13HeadSha(querySm3, bodyMd5, ts);
  else return null;
  return hg_concatBytes(head, f13Tail(head));
}

function heliosV5(ts, randU32) {
  const seed = u8md5(hg_concatBytes(hg_le32(randU32), hgTe.encode(AID)));
  const asciiHex = hgTe.encode(Array.from(seed, (b) => b.toString(16).padStart(2, "0")).join(""));
  const words = [0, 8, 16, 24].map((o) => u64le(asciiHex, o));
  const table = [words[0]];
  let b0 = words[0];
  let b8 = words[1];
  const queue = words.slice(2);
  for (let i = 0; i < 34; i++) {
    let x8 = (hg_ror64(b8, 8) + b0) & 0xffffffffffffffffn;
    x8 ^= BigInt(i);
    queue.push(x8);
    x8 ^= hg_ror64(b0, 61);
    table.push(x8);
    b0 = x8;
    b8 = queue.shift();
  }
  const raw = hgTe.encode(`${ts}-${_PLAYBACK_V5_LICENSE}-${AID}`);
  const padLen = 16 - (raw.length % 16);
  const text = hg_concatBytes(raw, new Uint8Array(padLen).fill(padLen));
  const out = new Uint8Array(4 + text.length);
  out.set(hg_le32(randU32), 0);
  for (let at = 0; at < text.length; at += 16) {
    let a = u64le(text, at);
    let b = u64le(text, at + 8);
    for (let i = 0; i < 34; i++) {
      b = table[i] ^ ((a + hg_ror64(b, 8)) & 0xffffffffffffffffn);
      a = b ^ hg_ror64(a, 61);
    }
    putU64le(out, 4 + at, a);
    putU64le(out, 4 + at + 8, b);
  }
  return b64encode(out);
}

function xmxor(data, key) {
  const n = data.length;
  const enc = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const at = (i * 4) & 28;
    const d0 = key[at];
    const d1 = key[at + 1];
    let d2 = ((((data[i] << 4) | (data[i] >> 4)) & 0xff) + d0) & 0xff;
    d2 = (~d2 ^ d1) & 0xff;
    d2 = ((d2 << 3) | (d2 >> 5)) & 0xff;
    d2 = (d2 + d1) & 0xff;
    d2 ^= d0;
    enc[n - i - 1] = ~d2 & 0xff;
  }
  const last = enc[n - 1] ^ enc[n - 2];
  const first = enc[0];
  enc[0] = ((~last & 0xff) + first) & 0xff;
  enc[1] = ((enc[0] ^ enc[n - 1] ^ 254) + enc[1]) & 0xff;
  const shifted = ((enc[1] << 3) | (enc[1] >> 5)) & 0xff;
  const fix2 = (((last - first) & 0xff) ^ (shifted ^ 2)) & 0xff;
  enc[2] = (enc[2] + fix2) & 0xff;
  for (let i = 0; i < n - 4; i++) {
    const sh = ((enc[i + 2] << 3) | (enc[i + 2] >> 5)) & 0xff;
    const temp = sh ^ enc[i + 1] ^ ((i + 3) & 0xff);
    enc[i + 3] = ((~temp & 0xff) + enc[i + 3]) & 0xff;
  }
  enc[n - 1] ^= enc[n - 2];
  let total = 0;
  for (let i = 1; i < n; i++) total = (total + enc[i]) & 0xff;
  enc[0] = ((enc[0] ^ enc[1]) + total) & 0xff;
  return enc;
}

function keyHash(signKey, randU32) {
  const digest = sm3(hg_concatBytes(signKey, hg_le32(randU32), signKey));
  const d1 = (randU32 >>> 16) & 0xff;
  let d2 = (((d1 << 11) | (randU32 >>> 24)) ^ (d1 >>> 5) ^ d1) >>> 0;
  d2 = ~d2 >>> 0;
  return [digest, hg_le32(d2)];
}

function encryptPlaybackV5(data, key, iv, ts) {
  const word = ts & 3;
  const box = _PLAYBACK_V5_SBOX.slice(word * 256, (word + 1) * 256);
  const initial = [0xbbb5de72, 0xd4638d5b, 0x92a5f73b, 0x89f8a1c9][word];
  const con2 = [[2, 0, 3, 1], [1, 3, 2, 0], [3, 2, 1, 0], [2, 3, 1, 0]][word];
  const order = [
    [0, 9, 14, 15, 4, 13, 2, 7, 8, 1, 6, 3, 12, 5, 10, 11],
    [0, 9, 14, 11, 4, 13, 2, 3, 8, 1, 6, 15, 12, 5, 10, 7],
    [0, 9, 14, 3, 4, 13, 2, 15, 8, 1, 6, 11, 12, 5, 10, 7],
    [0, 9, 14, 15, 4, 13, 2, 3, 8, 1, 6, 11, 12, 5, 10, 7],
  ][word];
  const initBytes = hg_le32(initial);
  const expanded = new Uint8Array(48);
  for (let i = 0; i < 16; i++) expanded[i] = initBytes[i % 4] ^ key[i % key.length];
  let rounds = 8;
  for (let i = 4; i < 12; i++) {
    const at = 4 * (i - 1);
    let a = expanded[at];
    let b = expanded[at + 1];
    let c = expanded[at + 2];
    let d = expanded[at + 3];
    if ((i & 3) === 0) {
      const t = ((initial >>> (rounds & 24)) ^ box[b]) & 255;
      [b, c, d, a] = [box[c], box[d], box[a], t];
    }
    rounds += 2;
    expanded[at + 4] = a ^ expanded[at - 12];
    expanded[at + 5] = b ^ expanded[at - 11];
    expanded[at + 6] = c ^ expanded[at - 10];
    expanded[at + 7] = d ^ expanded[at - 9];
  }
  const keys = Array.from({ length: 12 }, (_, i) => [
    expanded[i * 4],
    expanded[i * 4 + 1],
    expanded[i * 4 + 2],
    expanded[i * 4 + 3],
  ]);
  const aesV3 = (value) => {
    const state = Array.from({ length: 4 }, (_, i) => [
      value[i * 4],
      value[i * 4 + 1],
      value[i * 4 + 2],
      value[i * 4 + 3],
    ]);
    const addCon = (ks) => {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) state[i][j] ^= ks[i][con2[j]];
    };
    addCon(keys.slice(0, 4));
    for (let r = 1; r < 3; r++) {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) state[i][j] = box[state[i][j]];
      const old = state.map((row) => [...row]);
      for (let i = 0; i < 4; i++) state[i] = old[con2[i]];
      const flat = state.flat();
      for (let i = 0; i < 16; i++) state[(i / 4) | 0][i % 4] = flat[order[i]];
      if (r === 1) {
        const old2 = state.map((row) => [...row]);
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) state[i][j] = old2[i][con2[j]];
        for (let i = 0; i < 4; i++) {
          const t = state[0][i] ^ state[1][i] ^ state[2][i] ^ state[3][i];
          const u = state[0][i];
          const nxts = [state[1][i], state[2][i], state[3][i], u];
          for (let rowIdx = 0; rowIdx < 4; rowIdx++) {
            const x = state[rowIdx][i] ^ nxts[rowIdx];
            const xt = ((x << 1) ^ (x & 128 ? 0x1b : 0)) & 0xff;
            state[rowIdx][i] ^= t ^ xt;
          }
        }
      }
      addCon(keys.slice(r * 4, r * 4 + 4));
    }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) state[i][j] ^= keys[4 + i][j];
    return Uint8Array.from(state.flat());
  };

  const wire = [6, 5, 3, 4, 2, 7, 1, 0];
  const compact = [1, 7, 3, 6, 2, 0, 4, 5];
  const plain = new Uint8Array(32);
  const n = data.length;
  for (let i = 0; i < 31; i++) {
    let val = 0;
    for (let j = 0; j < 8; j++) {
      const at = i * 8 + j;
      if (at < n) val |= ((data[at] >> wire[j]) & 1) << compact[j];
    }
    plain[i] = val;
  }
  plain[31] = 1;
  const first = aesV3(plain.slice(0, 16).map((b, i) => b ^ iv[i]));
  const second = aesV3(plain.slice(16).map((b, i) => b ^ first[i]));
  const bits = hg_concatBytes(first, second);
  const out = Uint8Array.from(data);
  for (let i = 0; i < 31; i++) {
    const bval = bits[i];
    for (let j = 0; j < 8; j++) {
      const at = i * 8 + j;
      if (at < n) {
        const w = wire[j];
        out[at] = (out[at] & (~(1 << w) & 0xff)) | (((bval >> compact[j]) & 1) << w);
      }
    }
  }
  return hg_concatBytes(Uint8Array.from([bits[31]]), out);
}

function xGorgonFlags(query, body, khronos, randU16, flags) {
  const qMd5 = u8md5(hgTe.encode(query));
  const bMd5 = body ? u8md5(body) : new Uint8Array(16);
  const khBe = new Uint8Array(4);
  putU32be(khBe, 0, khronos >>> 0);
  const inp = hg_concatBytes(qMd5.slice(0, 4), bMd5.slice(0, 4), new Uint8Array(4), hg_le32(_MEDUSA_V5_SDK_CODE), khBe);
  const key = [0x4a, flags[0], 0x16, (randU16 >>> 8) & 0xff, 0x47, 0x6c, flags[1], randU16 & 0xff];
  const s = Array.from({ length: 256 }, (_, i) => i);
  let j = 0;
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % 8]) & 255;
    s[i] = s[j];
  }
  const out = new Uint8Array(inp.length);
  let i = 0;
  j = 0;
  for (let idx = 0; idx < inp.length; idx++) {
    i = (i + 1) & 255;
    const x = s[i];
    j = (j + x) & 255;
    const y = s[j];
    s[i] = y;
    out[idx] = inp[idx] ^ s[(y + y) & 255];
  }
  const revBits = (v) => {
    let r = 0;
    for (let k = 0; k < 8; k++) r = (r << 1) | ((v >> k) & 1);
    return r;
  };
  for (let idx = 0; idx < out.length; idx++) {
    const v = out[idx];
    const swapped = ((v >> 4) | (v << 4)) & 0xff;
    const nxt = idx + 1 < out.length ? out[idx + 1] : out[0];
    out[idx] = ~(revBits(nxt ^ swapped) ^ 20) & 0xff;
  }
  const prefix = Uint8Array.from([0x84, 0x04, randU16 & 0xff, (randU16 >>> 8) & 0xff, flags[0], flags[1]]);
  return Array.from(hg_concatBytes(prefix, out), (b) => b.toString(16).padStart(2, "0")).join("");
}

const _SIMON_KEYS = (() => {
  const k = [0, 8, 16, 24].map((o) => u64le(_ARGUS_SIGN_KEY, o));
  const z = 0x3dc94c3a046d678bn;
  for (let i = 4; i < 72; i++) {
    let x = hg_ror64(k[i - 1], 3) ^ k[i - 3];
    x ^= hg_ror64(x, 1);
    const bit = (z >> BigInt((i - 4) % 62)) & 1n;
    k.push((((~k[i - 4]) & 0xffffffffffffffffn) ^ x ^ bit ^ 3n) & 0xffffffffffffffffn);
  }
  return k;
})();

async function argusHeader(query, bodyMd5, ts, nonce, aid, deviceId, installId) {
  const bodyHash = sm3(bodyMd5);
  const queryHash = sm3(query ? hgTe.encode(query) : new Uint8Array(16));
  const counters = hg_concatBytes(protoVarint(1, 1), protoVarint(2, 1), protoVarint(3, 1), protoVarint(7, 0xc792eccc));
  const device = hg_concatBytes(protoString(1, "NX551J"), protoVarint(2, 8196), protoVarint(4, 0x80e0d800));
  const bean = hg_concatBytes(
    protoVarint(1, 1077940818),
    protoVarint(2, 2),
    protoVarint(3, nonce >>> 0),
    protoString(4, aid),
    protoString(5, deviceId),
    protoString(6, _PLAYBACK_LICENSE_ID),
    protoString(7, queryValue(query, "version_name")),
    protoString(8, "v04.04.05-ov-android"),
    protoVarint(9, 134744640),
    protoBytes(10, new Uint8Array(8)),
    protoVarint(11, 0),
    protoVarint(12, (ts >>> 0) * 2),
    protoBytes(13, bodyHash.slice(0, 6)),
    protoBytes(14, queryHash.slice(0, 6)),
    protoBytes(15, counters),
    protoString(16, installId),
    protoString(20, "none"),
    protoVarint(21, 738),
    protoBytes(23, device),
    protoVarint(25, 2)
  );

  // Zero-copy manual PKCS7 padding before Simon block pass
  const pad = 16 - (bean.length % 16);
  const plain = hg_concatBytes(bean, new Uint8Array(pad).fill(pad));
  for (let at = 0; at < plain.length; at += 16) {
    let a = u64le(plain, at);
    let b = u64le(plain, at + 8);
    for (const rk of _SIMON_KEYS) {
      const nb = (a ^ (rol64(b, 1) & rol64(b, 8)) ^ rol64(b, 2) ^ rk) & 0xffffffffffffffffn;
      a = b;
      b = nb;
    }
    putU64le(plain, at, a);
    putU64le(plain, at + 8, b);
  }
  const frame = hg_concatBytes(_ARGUS_MASK, plain, _ARGUS_TAIL);
  for (let i = _ARGUS_MASK.length; i < frame.length; i++) {
    frame[i] ^= _ARGUS_MASK[i % _ARGUS_MASK.length];
  }
  frame.reverse();
  const encrypted = await aesCbcEncryptPkcs7(_ARGUS_AES_KEY, _ARGUS_AES_IV, hg_concatBytes(frame, hgTe.encode("ao")));
  return b64encode(hg_concatBytes(Uint8Array.from([0xf2, 0x81]), encrypted));
}

function ladonHeader(ts, nonce, aid) {
  const seed = hg_le32(nonce);
  const hexKey = hgTe.encode(md5(hg_concatBytes(seed, hgTe.encode(aid))));
  let [k, p0, p1, p2] = [0, 8, 16, 24].map((o) => u64le(hexKey, o));
  const keys = [];
  for (let i = 0; i < 34; i++) {
    keys.push(k);
    const x = ((hg_ror64(p0, 8) + k) & 0xffffffffffffffffn) ^ BigInt(i);
    p0 = p1;
    p1 = p2;
    p2 = x;
    k = x ^ rol64(k, 3);
  }
  const raw = hgTe.encode(`${ts}-${_PLAYBACK_LICENSE_ID}-${aid}`);
  const pad = 16 - (raw.length % 16);
  const plain = hg_concatBytes(raw, new Uint8Array(pad).fill(pad));
  for (let at = 0; at < plain.length; at += 16) {
    let a = u64le(plain, at);
    let b = u64le(plain, at + 8);
    for (const rk of keys) {
      b = rk ^ ((a + hg_ror64(b, 8)) & 0xffffffffffffffffn);
      a = b ^ rol64(a, 3);
    }
    putU64le(plain, at, a);
    putU64le(plain, at + 8, b);
  }
  return b64encode(hg_concatBytes(seed, plain));
}

async function assembleMedusaV5(querySm3, digest, ts, deviceId, query, rndMsg, rndKey, rndPacked, launchMs) {
  const model = queryValue(query, "device_type");
  const brand = queryValue(query, "device_brand");
  const osVer = queryValue(query, "os_version");
  const appVerStr = queryValue(query, "version_name");
  const h = new Uint8Array(await hash.sha256bytes(hgTe.encode(`medusa-device\x00${deviceId}`)));
  const pick = (idx, mod) => u32le(h, idx * 4) % mod;
  const storageGb = [106.83, 108.57, 229.36, 233.91, 487.62][pick(0, 5)] + pick(1, 400) / 1000.0;
  const storageFreeGb = storageGb * (0.25 + pick(5, 500) / 1000.0);
  const memoryGb = [5.37, 7.42, 11.18, 15.07][pick(2, 4)] + pick(3, 90) / 1000.0;
  const memoryFreeGb = 0.35 + pick(6, 900) / 1000.0;
  const day = 86400000;
  const installMs = _MEDUSA_INSTALL_ANCHOR - day - pick(4, 20 * day);
  const uptime = Math.max(1, ts - Math.floor(launchMs / 1000));
  const nowMs = ts * 1000 + (rndMsg % 1000);
  const counters = hg_concatBytes(protoSint(1, 25), protoSint(2, 5), protoSint(3, 694367), protoSint(5, 694367));
  const devBlock = hg_concatBytes(
    protoSint(1, 1), protoString(3, AID), protoString(4, deviceId), protoString(5, _NOT_SET),
    protoString(6, _NO_PERM), protoSint(7, _NO_PERM_INT), protoSint(8, _NO_PERM_INT), protoSint(9, 2),
    protoSint(10, _NO_PERM_INT), protoString(11, _NOT_SET), protoString(12, "Asia/Shanghai,8"), protoString(13, "zh_CN"),
    protoSint(14, 8), protoFloat(16, storageGb), protoFloat(17, storageFreeGb), protoFloat(18, memoryGb),
    protoFloat(19, memoryFreeGb), protoFloat(20, storageGb * 2), protoFloat(21, storageFreeGb * 2),
    protoString(22, osVer || _NOT_SET), protoSint(23, 60), protoSint(24, 10),
    protoSint(25, installMs), protoSint(26, launchMs + 540), protoSint(27, installMs), protoSint(28, nowMs),
    protoSint(29, 1), protoString(30, model), protoString(31, brand), protoString(32, _NOT_SET),
    protoString(33, _NOT_SET), protoString(34, _NOT_SET), protoString(35, brand), protoString(36, _NOT_SET),
    protoSint(38, 3), protoSint(40, launchMs)
  );
  const envBlock = hg_concatBytes(
    protoSint(1, uptime), protoString(6, _MEDUSA_V5_ENV_VERSION), protoSint(7, 12345), protoString(8, HG_DEFAULT_DEVICE.channel),
    protoBytes(12, devBlock), protoEmpty(13), protoString(14, appVerStr), protoSint(15, 750),
    protoSint(18, ts + 766353820), protoSint(19, ts + 16), protoSint(20, ts - 1072050540)
  );
  const envJson = JSON.stringify({
    cmr: 16777216, cmr2: 16777216, un_h: 2398682137, vpn: 0, sts: 27, kd: 0, fkd: 1963693275, pd: 1442983616,
    lp: "2|520830913092|521433182354|2078052786776|1081701896",
    fl: "0|0|2523408538|2586339478|997724116|0|0|0|0|606600138",
    dyn: "", do: 0, tk: true,
  });
  const flags = _MEDUSA_DEVICE_FLAGS;
  const message = hg_concatBytes(
    protoBytes(1, _PLAYBACK_V5_MAGIC), protoSint(2, _MEDUSA_V5_VERSION), protoSint(3, rndMsg),
    protoString(4, AID), protoString(5, deviceId), protoString(6, _PLAYBACK_V5_LICENSE),
    protoString(7, appVerStr), protoString(8, _MEDUSA_V5_SDK_VERSION), protoSint(9, _MEDUSA_V5_SDK_CODE),
    protoBytes(10, flags), protoSint(12, ts), protoBytes(13, digest), protoBytes(14, querySm3.slice(0, 6)),
    protoBytes(15, counters), protoSint(17, ts), protoString(20, "none"), protoSint(21, _MEDUSA_DEVICE_STATUS),
    protoBytes(23, envBlock), protoString(24, envJson)
  );
  const [khash, seed] = keyHash(_PLAYBACK_V5_SIGN_KEY, rndKey);
  const transformed = hg_concatBytes(flags, xmxor(message, khash));
  transformed.reverse();
  for (let i = 0; i < transformed.length; i++) transformed[i] ^= seed[(~i) & 3];
  const check = (0x18000001 | ((querySm3[0] & 63) << 14) | ((digest[0] & 63) << 8)) >>> 0;
  const packed = hg_concatBytes(
    Uint8Array.from([_MEDUSA_V5_PACKED_HEAD]), hg_le32(rndPacked), hg_le32(check), transformed,
    Uint8Array.from([(rndKey >>> 16) & 0xff, (rndKey >>> 24) & 0xff])
  );
  const aesKey = u8md5(_PLAYBACK_V5_SIGN_KEY.slice(0, 16));
  const aesIv = u8md5(_PLAYBACK_V5_SIGN_KEY.slice(16));
  const encrypted = encryptPlaybackV5(packed, aesKey, aesIv, ts);
  const prefix = hg_concatBytes(hg_le32(_MEDUSA_V5_VERSION), _PLAYBACK_V5_MAGIC);
  for (let i = 0; i < prefix.length; i++) prefix[i] ^= (ts >>> ((i & 3) * 8)) & 0xff;
  const wire = hg_concatBytes(prefix, Uint8Array.from([rndKey & 0xff, (rndKey >>> 8) & 0xff, 0, 1]), encrypted);
  return b64encode(wire);
}

async function signPlaybackModelPost(pairs, nowMillis, deviceId, body, launchMs) {
  const bodyMd5Hex = md5(body);
  const bodyMd5 = u8hex(bodyMd5Hex);
  for (let offset = 0; offset < 256; offset++) {
    const ticket = nowMillis + offset;
    const ts = Math.floor(ticket / 1000) >>> 0;
    const withTicket = [...pairs, ["ts", String(ts)], ["_rticket", String(ticket)]];
    const query = encodeQuery(withTicket);
    const querySm3 = sm3(hgTe.encode(query));
    const digest = f13V5(querySm3, bodyMd5, ts);
    if (!digest) continue;

    const rnd = randomBytes(24);
    const [rndMsg, rndKey, rndPacked, rndHelios, rndArgus, rndLadon] = [0, 4, 8, 12, 16, 20].map((o) => u32le(rnd, o));
    const installId = queryValue(query, "iid");
    const [xMedusa, xArgus] = await Promise.all([
      assembleMedusaV5(querySm3, digest, ts, deviceId, query, rndMsg & 0x7fffffff, rndKey & 0x7fffffff, rndPacked & 0x7fffffff, launchMs),
      argusHeader(query, bodyMd5, ts, rndArgus, AID, deviceId, installId),
    ]);

    return {
      query,
      headers: {
        Accept: "application/json; charset=utf-8,application/x-protobuf",
        "Content-Type": "application/json; charset=UTF-8",
        "x-xs-from-web": "0",
        "x-ss-req-ticket": String(ticket),
        "x-tt-request-tag": "t=0;n=0",
        "sdk-version": "2",
        "passport-sdk-version": "50561",
        "x-vc-bdturing-sdk-version": "3.7.2.cn",
        "x-khronos": String(ts),
        "x-gorgon": xGorgonFlags(query, body, ts, rndHelios & 0xffff, _MEDUSA_DEVICE_FLAGS),
        "x-helios": heliosV5(ts, rndHelios),
        "x-medusa": xMedusa,
        "x-argus": xArgus,
        "x-ladon": ladonHeader(ts, rndLadon, AID),
        "x-tt-dt": "",
        "x-ss-stub": bodyMd5Hex.toUpperCase(),
      },
    };
  }
  throw new Error("Hongguo 签名分支不可用");
}
async function decodePlaybackUrl(value, keySeed = "") {
  if (!value || typeof value !== "string") return null;
  const s = value.trim();
  if (s.startsWith("https://") || s.startsWith("http://")) return s;
  let raw;
  try {
    raw = new Uint8Array(b64decode(s));
  } catch {
    return null;
  }
  if (!raw.length) return null;
  if (raw[0] === 0xa8) {
    if (raw.length < 20 || raw[2] !== 1 || raw[3] !== 0 || (raw.length - 4) % 16 !== 0) {
      return null;
    }
    let seedBytes;
    try {
      seedBytes = new Uint8Array(b64decode(String(keySeed || "").trim()));
    } catch {
      return null;
    }
    if (!seedBytes.length) return null;
    const first = new Uint8Array(await hash.sha512bytes(seedBytes));
    const keyIv = new Uint8Array(await hash.sha512bytes(hg_concatBytes(first, _TT_ENCRYPT_CONSTANT)));
    raw = await aesCbcDecryptPkcs7(keyIv.slice(0, 16), keyIv.slice(16, 32), raw.slice(4));
  }
  const decoded = hgTd.decode(raw).replace(/\0+$/g, "").trim();
  return decoded.startsWith("https://") || decoded.startsWith("http://") ? decoded : null;
}

function qualityScore(s, targetQuality = "") {
  const def = String(s.definition || "").toLowerCase();
  const normTarget = String(targetQuality || "").toLowerCase();
  const targetMatch = normTarget && def === normTarget ? 1 : 0;
  const unprotected = s.protected ? 0 : 1;
  const notVc2 = !s.codec.includes("bytevc2") ? 1 : 0;
  // Default streaming tier prefers 540p/480p/720p (lightweight enough for EdgeOne in-place decryption)
  const defaultPref = normTarget
    ? 0
    : def === "540p"
      ? 5
      : def === "480p"
        ? 4
        : def === "720p"
          ? 3
          : def === "360p"
            ? 2
            : 1;
  return (
    targetMatch * 1e9 +
    unprotected * 1e7 +
    notVc2 * 1e5 +
    defaultPref * 1e3 +
    Math.min(s.width || 0, s.height || 0)
  );
}

let sharedHongguoProfile = null;
class HongguoClient {
  constructor(kvStore = null, fetchImpl = globalThis.fetch.bind(globalThis)) {
    this.kv = kvStore;
    this.fetch = fetchImpl;
    this.launchMs = Date.now() - 5000;
  }

  async _loadProfile() {
    if (sharedHongguoProfile?.device_id && sharedHongguoProfile?.install_id) {
      return sharedHongguoProfile;
    }
    if (this.kv) {
      try {
        const raw = await this.kv.get(HONGGUO_KV_KEY);
        if (raw) {
          const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
          if (parsed?.device_id && parsed?.install_id && parsed?.ttreq) {
            sharedHongguoProfile = parsed;
            return parsed;
          }
        }
      } catch {
        // ignore kv read errors
      }
    }
    return null;
  }

  async _saveProfile(profile) {
    sharedHongguoProfile = profile;
    if (this.kv) {
      try {
        await this.kv.put(HONGGUO_KV_KEY, JSON.stringify(profile), { expirationTtl: 60 * 60 * 24 * 7 });
      } catch {
        // ignore kv write errors
      }
    }
  }

  _userAgent() {
    return `${PACKAGE}/${VERSION_CODE} (Linux; U; Android ${HG_DEFAULT_DEVICE.os_version}; zh_CN; ${HG_DEFAULT_DEVICE.model}; Build/${HG_DEFAULT_DEVICE.build}; Cronet/TTNetVersion:8d40f833 2026-03-03 QuicVersion:21ac1950 2025-11-18)`;
  }

  async ensureProfile(forceNew = false) {
    if (!forceNew) {
      const existing = await this._loadProfile();
      if (existing) return existing;
    } else {
      sharedHongguoProfile = null;
    }

    const nowMs = Date.now();
    const profile = {
      cdid: uuid(),
      openudid: Array.from(randomBytes(8), (b) => b.toString(16).padStart(2, "0")).join(""),
      clientudid: uuid(),
      oaid: uuid(),
      req_id: uuid(),
      device_id: "",
      install_id: "",
      ttreq: "",
      store_region: "cn-hl",
      store_region_src: "did",
    };

    const header = {
      display_name: "红果免费短剧",
      update_version_code: 73932,
      manifest_version_code: 73932,
      app_version_minor: VERSION_NAME,
      aid: 8662,
      channel: HG_DEFAULT_DEVICE.channel,
      package: PACKAGE,
      app_version: VERSION_NAME,
      version_code: 73932,
      os: "Android",
      os_version: HG_DEFAULT_DEVICE.os_version,
      os_api: HG_DEFAULT_DEVICE.os_api,
      device_model: HG_DEFAULT_DEVICE.model,
      device_brand: HG_DEFAULT_DEVICE.brand,
      device_manufacturer: HG_DEFAULT_DEVICE.brand,
      cpu_abi: "arm64-v8a",
      language: "zh",
      timezone: 8,
      access: "wifi",
      region: "CN",
      tz_name: "Asia/Shanghai",
      tz_offset: 28800,
      cdid: profile.cdid,
      openudid: profile.openudid,
      clientudid: profile.clientudid,
      ipv6_list: [],
      sim_serial_number: [],
      oaid: {
        req_id: profile.oaid,
        hw_id_version_code: "0",
        take_ms: "6",
        is_track_limited: "false",
        query_times: "1",
        id: profile.oaid,
        time: String(nowMs - 200),
      },
      oaid_may_support: true,
      req_id: profile.req_id,
      device_platform: DEVICE_PLATFORM,
      guest_mode: 0,
      is_system_app: 0,
      sdk_flavor: "china",
      device_id: "0",
      install_id: "0",
    };

    const payload = hgTe.encode(`{"magic_tag":"ss_app_log","header":${JSON.stringify(header)},"_gen_time":${nowMs}}`);
    const gzPayload = new Uint8Array(await gzip(payload));
    const prefixHash = new Uint8Array(await hash.sha512bytes(_TT_ENCRYPT_PREFIX));
    const keyIv = new Uint8Array(await hash.sha512bytes(hg_concatBytes(prefixHash, _TT_ENCRYPT_CONSTANT)));
    const digest = new Uint8Array(await hash.sha512bytes(gzPayload));
    const encrypted = await aesCbcEncryptPkcs7(keyIv.slice(0, 16), keyIv.slice(16, 32), hg_concatBytes(digest, gzPayload));
    const body = hg_concatBytes(u8hex("746305100000"), _TT_ENCRYPT_PREFIX, encrypted);

    const res = await this.fetch(`${REGISTER_ORIGIN}${PATH_REGISTER}?req_id=${profile.req_id}&tt_data=a`, {
      method: "POST",
      headers: {
        "User-Agent": this._userAgent(),
        "Content-Type": "application/octet-stream;tt-data=a",
        Accept: "application/json",
        "log-encode-type": "gzip",
        "sdk-version": "2",
        "passport-sdk-version": "5051452",
        "x-vc-bdturing-sdk-version": "4.0.3.cn",
        "x-ss-dp": AID,
        "X-SS-STUB": md5(body).toUpperCase(),
      },
      body,
    });
    if (!res.ok) {
      throw new Error(`红果设备注册失败 (HTTP ${res.status})`);
    }
    const data = await res.json();
    const did = String(data?.device_id_str || data?.device_id || "");
    const iid = String(data?.install_id_str || data?.install_id || "");
    if (!did || did === "0" || !iid || iid === "0") {
      throw new Error("红果设备注册返回无效设备 ID");
    }
    profile.device_id = did;
    profile.install_id = iid;
    const sc = res.headers.get("set-cookie") || "";
    const ttreqMatch = /ttreq=([^;\s,]+)/i.exec(sc);
    const regionMatch = /store-region=([^;\s,]+)/i.exec(sc);
    profile.ttreq = ttreqMatch ? ttreqMatch[1] : "";
    if (regionMatch) profile.store_region = regionMatch[1];

    await this._saveProfile(profile);
    return profile;
  }

  _deviceQueryPairs(profile) {
    return [
      ["iid", profile.install_id],
      ["device_id", profile.device_id],
      ["ac", "wifi"],
      ["channel", HG_DEFAULT_DEVICE.channel],
      ["aid", AID],
      ["app_name", APP_NAME],
      ["version_code", VERSION_CODE],
      ["version_name", VERSION_NAME],
      ["device_platform", DEVICE_PLATFORM],
      ["os", "android"],
      ["ssmix", "a"],
      ["device_type", HG_DEFAULT_DEVICE.model],
      ["device_brand", HG_DEFAULT_DEVICE.brand],
      ["language", "zh"],
      ["os_api", String(HG_DEFAULT_DEVICE.os_api)],
      ["os_version", HG_DEFAULT_DEVICE.os_version],
      ["manifest_version_code", VERSION_CODE],
      ["resolution", HG_DEFAULT_DEVICE.resolution],
      ["dpi", String(HG_DEFAULT_DEVICE.dpi)],
      ["update_version_code", VERSION_CODE],
      ["cdid", profile.cdid],
      ["openudid", profile.openudid],
    ];
  }

  async _signedPost(path, payloadObj) {
    const body = hgTe.encode(JSON.stringify(payloadObj));
    for (let attempt = 0; attempt < 2; attempt++) {
      const profile = await this.ensureProfile(attempt > 0);
      const nowMs = Date.now();
      const { query, headers } = await signPlaybackModelPost(
        this._deviceQueryPairs(profile),
        nowMs,
        profile.device_id,
        body,
        this.launchMs
      );
      const randSuffix = Math.floor(Math.random() * 0x7fffffff);
      const res = await this.fetch(`${API_ORIGIN}${path}?${query}`, {
        method: "POST",
        headers: {
          ...headers,
          "User-Agent": this._userAgent(),
          "x-ss-dp": AID,
          lc: "101",
          "x-reading-request": `${nowMs}-${randSuffix}`,
          Cookie: `passport_csrf_token=; passport_csrf_token_default=; store-region=${profile.store_region}; store-region-src=${profile.store_region_src}; install_id=${profile.install_id}; ttreq=${profile.ttreq}`,
        },
        body,
      });
      if (!res.ok) continue;
      const text = await res.text();
      if (!text.trim()) continue;
      let j;
      try {
        j = JSON.parse(text);
      } catch {
        continue;
      }
      if (j?.BaseResp?.StatusCode !== undefined && j.BaseResp.StatusCode !== 0) {
        continue;
      }
      return j;
    }
    throw new Error(`红果接口 ${path} 调用失败或返回空数据`);
  }

  async resolvePlayback(episodeId, { quality = "" } = {}) {
    const ep = String(episodeId || "").trim();
    if (!/^\d{4,}$/.test(ep)) {
      throw new Error("缺少有效的短剧剧集 item_id / episode_id");
    }
    const raw = await this._signedPost(PATH_PLAYBACK_MODEL, {
      video_id: ep,
      biz_param: {
        video_id_type: 0,
        need_all_video_definition: true,
        video_platform: 3,
      },
    });
    if (String(raw?.code ?? "0") !== "0" || !raw?.data) {
      throw new Error(raw?.message || "短剧播放信息解析失败");
    }
    const entry = raw.data["1004"] || raw.data[ep] || raw.data;
    const vm = typeof entry?.video_model === "string" ? JSON.parse(entry.video_model) : entry?.video_model;
    if (!vm || typeof vm !== "object") {
      throw new Error("未返回 video_model 播放模型");
    }
    const keySeed = String(vm.key_seed || "");
    const rawList = vm.video_list;
    const list = Array.isArray(rawList)
      ? rawList
      : rawList && typeof rawList === "object"
        ? Object.values(rawList)
        : [];

    const streams = [];
    for (const item of list) {
      if (!item || typeof item !== "object") continue;
      const meta = item.video_meta && typeof item.video_meta === "object" ? item.video_meta : {};
      const enc = item.encrypt_info && typeof item.encrypt_info === "object" ? item.encrypt_info : {};
      const mainUrl = await decodePlaybackUrl(String(item.main_url || ""), keySeed);
      const backupUrl = await decodePlaybackUrl(String(item.backup_url_1 || item.backup_url || ""), keySeed);
      const url = mainUrl || backupUrl;
      if (!url) continue;
      const spadeA = String(enc.spade_a || item.spade_a || "").trim();
      const isEncrypted = Boolean(enc.encrypt) || Boolean(spadeA);
      const key = spadeA ? decryptSpadeA(spadeA) : "";
      streams.push({
        url,
        backup_url: backupUrl || "",
        definition: String(meta.definition || item.definition || ""),
        codec: String(meta.codec_type || item.codec_type || "").toLowerCase(),
        width: Number(meta.vwidth || item.vwidth || 0),
        height: Number(meta.vheight || item.vheight || 0),
        bitrate: Number(meta.bitrate || item.bitrate || 0),
        size: Number(meta.size || item.size || 0),
        protected: isEncrypted,
        key,
      });
    }

    if (!streams.length) {
      throw new Error("未解析出有效短剧视频流");
    }

    const sorted = [...streams].sort((a, b) => qualityScore(b, quality) - qualityScore(a, quality));
    const best = sorted[0];

    return {
      item_id: ep,
      vid: String(vm.video_id || ""),
      video_url: best.url,
      backup_url: best.backup_url,
      definition: best.definition,
      codec: best.codec,
      width: best.width,
      height: best.height,
      duration: Number(vm.video_duration || 0),
      protected: best.protected,
      key: best.key,
      streams: sorted.map(({ key: _k, ...rest }) => rest),
    };
  }

  async resolvePublicFallback(seriesId, episodeIndex = 0) {
    const sid = String(seriesId || "").trim();
    if (!/^\d{4,}$/.test(sid) || episodeIndex < 0) return null;
    try {
      const detailRes = await this.fetch(`${SITE_ORIGIN}/detail?series_id=${sid}`, {
        headers: { "User-Agent": WEB_UA, Referer: `${SITE_ORIGIN}/` },
      });
      if (!detailRes.ok) return null;
      const html = await detailRes.text();
      const mList = /"vid_list"\s*:\s*\[([^\]]+)\]/.exec(html);
      let tokens = mList
        ? Array.from(mList[1].matchAll(/"(v\d+_[A-Za-z0-9_-]{8,128})"/g), (m) => m[1])
        : [];
      if (!tokens.length) {
        tokens = Array.from(new Set(html.match(/v1_[A-Za-z0-9_-]{10,64}/g) || []));
      }
      if (episodeIndex >= tokens.length) return null;
      const fbRes = await this.fetch(PUBLIC_FALLBACK_PLAY_URL, {
        method: "POST",
        headers: {
          "User-Agent": WEB_UA,
          Referer: `${SITE_ORIGIN}/`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ item_id: tokens[episodeIndex] }),
      });
      if (!fbRes.ok) return null;
      const fbJson = await fbRes.json();
      const cand = String(fbJson?.main_url || fbJson?.backup_url || "").trim();
      if (cand.startsWith("http://") || cand.startsWith("https://")) {
        return {
          video_url: cand,
          backup_url: String(fbJson?.backup_url || ""),
          protected: false,
          key: "",
          source: "hongguo_web_fallback",
        };
      }
    } catch {
      return null;
    }
    return null;
  }

  async resolveSeriesDetail(seriesId) {
    const sid = String(seriesId || "").trim();
    if (!/^\d{4,}$/.test(sid)) return null;
    const raw = await this._signedPost(PATH_SERIES, {
      series_id: sid,
      biz_param: {
        caller_scene: "single_col",
        detail_page_version: 0,
        from_video_id: "",
        need_all_video_definition: false,
        need_mp4_align: false,
        source: 4,
        video_id_type: 1,
      },
    });
    const data = raw?.data;
    if (!data || typeof data !== "object") return null;
    const info = data.video_data && typeof data.video_data === "object" ? data.video_data : data;
    const list = Array.isArray(info.video_list || data.video_list) ? info.video_list || data.video_list : [];
    return {
      series_id: sid,
      title: String(info.series_name || info.title || info.book_name || ""),
      cover_url: String(info.series_cover || info.thumb_url || info.cover_url || ""),
      episodes: list
        .map((ep, idx) => ({
          item_id: String(ep?.vid || ep?.video_id || ep?.item_id || ""),
          title: String(ep?.title || ep?.episode_title || `第${idx + 1}集`),
          duration: Number(ep?.duration || 0),
        }))
        .filter((e) => /^\d+$/.test(e.item_id)),
    };
  }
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
// and EdgeOne KV + in-memory isolate caching.const READING_BASE = "https://reading.snssdk.com";const APP_BASE_URL = "https://reading.snssdk.com/reading";const WEB_BASE_URL = "https://fanqienovel.com/reading";const REGISTER_URL = "https://i.snssdk.com/service/2/device_register/?tt_data=a";const REGISTER_URLS = [
  REGISTER_URL,
  "https://log5-applog-lq.fqnovel.com/service/2/device_register/?tt_data=a",
  "https://log3-applog.fqnovel.com/service/2/device_register/?tt_data=a",
  "https://log.snssdk.com/service/2/device_register/?tt_data=a",
];const APP_USER_AGENT = "com.dragon.read";const DEFAULT_DEVICE = {
  install_id: "2187355326270644",
  device_id: "2187355326004404",
  device_type: "P30",
  device_brand: "realme",
};

const DEVICE_PROFILES = [
  { brand: "Xiaomi", mfg: "Xiaomi", model: "M2011K2C", os: "12", api: 31, rom: "SKQ1.211006.001 release-keys" },
  { brand: "Xiaomi", mfg: "Xiaomi", model: "MI 9", os: "11", api: 30, rom: "RKQ1.200826.002 release-keys" },
  { brand: "Xiaomi", mfg: "Xiaomi", model: "Mi 10 Pro", os: "12", api: 31, rom: "SKQ1.211006.001 release-keys" },
  { brand: "Redmi", mfg: "Xiaomi", model: "Redmi K20 Pro", os: "11", api: 30, rom: "RKQ1.200826.002 release-keys" },
  { brand: "Redmi", mfg: "Xiaomi", model: "Redmi Note 7", os: "10", api: 29, rom: "QKQ1.190910.002 release-keys" },
  { brand: "samsung", mfg: "samsung", model: "SM-G9750", os: "12", api: 31, rom: "RP1A.200720.012 release-keys" },
  { brand: "samsung", mfg: "samsung", model: "SM-N9760", os: "12", api: 31, rom: "SP1A.210812.016 release-keys" },
  { brand: "OnePlus", mfg: "OnePlus", model: "HD1910", os: "11", api: 30, rom: "RKQ1.201022.002 release-keys" },
  { brand: "OnePlus", mfg: "OnePlus", model: "GM1900", os: "11", api: 30, rom: "RKQ1.201022.002 release-keys" },
  { brand: "google", mfg: "Google", model: "Pixel 6", os: "13", api: 33, rom: "TP1A.221005.002 release-keys" },
  { brand: "google", mfg: "Google", model: "Pixel 6a", os: "13", api: 33, rom: "TQ1A.230205.002 release-keys" },
  { brand: "google", mfg: "Google", model: "Pixel 7 Pro", os: "14", api: 34, rom: "UP1A.231005.007 release-keys" },
  { brand: "HUAWEI", mfg: "HUAWEI", model: "VOG-TL00", os: "10", api: 29, rom: "HUAWEIVOG-TL00 10.1.0 release-keys" },
  { brand: "HUAWEI", mfg: "HUAWEI", model: "LIO-AN00", os: "10", api: 29, rom: "HUAWEILIO-AN00 10.1.0 release-keys" },
  { brand: "OPPO", mfg: "OPPO", model: "PCLM10", os: "11", api: 30, rom: "RKQ1.200928.002 release-keys" },
  { brand: "vivo", mfg: "vivo", model: "V1921A", os: "11", api: 30, rom: "RP1A.200720.012 release-keys" },
  { brand: "realme", mfg: "realme", model: "RMX1931", os: "11", api: 30, rom: "RKQ1.200928.002 release-keys" },
  { brand: "HONOR", mfg: "HUAWEI", model: "Honor10", os: "10", api: 29, rom: "HONORCOL-AL10 10.0.0 release-keys" },
  { brand: "POCO", mfg: "Xiaomi", model: "POCO F1", os: "10", api: 29, rom: "QKQ1.190828.002 release-keys" },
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
const KV_KEYINFO_KEY = "fq:keyinfo:v1";function getEnvVar(env, key) {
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
}function resolveKV(env) {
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
  const profile = randomItem(DEVICE_PROFILES);
  const genTime = Date.now();

  return {
    magic_tag: "ss_app_log",
    header: {
      display_name: "番茄免费小说",
      aid: 1967,
      app_name: "novelapp",
      app_version: "7.0.1.32",
      version_code: 70132,
      update_version_code: 70132,
      manifest_version_code: 70132,
      channel: "43536163a",
      package: "com.dragon.read",
      sdk_version: "3.7.0-rc.25-fanqie-xiaoshuo",
      sdk_target_version: 29,
      git_hash: "711d1a7",
      density_dpi: 440,
      display_density: "xxhdpi",
      resolution: "1080x2400",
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
      custom: { host_bit: 64, dragon_device_type: 0 },
      pre_installed_channel: "",
      is_system_app: 0,
      sdk_flavor: "china",
      guest_mode: 0,
      os: "Android",
      os_version: profile.os,
      os_api: profile.api,
      device_model: profile.model,
      device_brand: profile.brand,
      device_manufacturer: profile.mfg,
      cpu_abi: "arm64-v8a",
      release_build: randomHex(7),
      cdid: uuid(),
      sig_hash: "a4a27c2633195374c15651ffc3c4a497",
      openudid: randomHex(16),
      clientudid: uuid(),
      req_id: uuid(),
      rom: randomHex(14).toUpperCase(),
      rom_version: profile.rom,
      apk_first_install_time: genTime - (30 + randomInt(300)) * 864e5,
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
}function buildAppQuery(device, extra = {}) {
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
}class DeviceManager {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis), sharedState = null) {
    this.env = env;
    this.fetch = fetchImpl;
    this._state = sharedState || {
      currentDevice: null,
      keyInfo: null, // { key: ArrayBuffer, keyver: number }
      vipExpireTime: "",
      unverified: false,
    };
    this._ensureInflight = null;
    this._replaceInflight = null;
    this._refreshKeyInflight = null;
  }

  get currentDevice() { return this._state.currentDevice; }
  set currentDevice(v) { this._state.currentDevice = v; }
  get keyInfo() { return this._state.keyInfo; }
  set keyInfo(v) { this._state.keyInfo = v; }
  get vipExpireTime() { return this._state.vipExpireTime; }
  set vipExpireTime(v) { this._state.vipExpireTime = v; }
  get unverified() { return this._state.unverified; }
  set unverified(v) { this._state.unverified = v; }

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
    let lastError = null;
    for (const regUrl of REGISTER_URLS) {
      try {
        const res = await this.fetch(regUrl, {
          method: "POST",
          headers: {
            "User-Agent": "okhttp/4.10.0",
            "Content-Type": "application/octet-stream; tt-data=a",
          },
          body: encrypted,
        });
        const text = await res.text();
        if (res.status !== 200) {
          lastError = new Error(`设备注册失败: HTTP ${res.status} ${res.statusText}`);
          continue;
        }
        const json = JSON.parse(text);
        if (!json?.device_id || !json.device_id_str || !json.install_id_str) {
          lastError = new Error(`设备注册失败: device_id 无效, 响应=${text.slice(0, 200)}`);
          continue;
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
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("设备注册失败");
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
}function getSharedDeviceManager(env = {}, fetchImpl) {
  // Share ONLY plain data across requests in the same isolate; never share in-flight I/O Promises
  // or per-request `env`/KV bindings across concurrent EdgeOne/Worker requests (which triggers HTTP 545).
  if (!globalThis.__fqDeviceState) {
    globalThis.__fqDeviceState = {
      currentDevice: null,
      keyInfo: null,
      vipExpireTime: "",
      unverified: false,
    };
  }
  return new DeviceManager(env, fetchImpl, globalThis.__fqDeviceState);
}

// ==================== src/client.js ====================
// Fanqie Novel upstream API client ported from 番茄小说助手.js
// Runs purely on Web Fetch + Web Crypto APIs (EdgeOne compatible).
const MEDIA_HLS_MEM_CACHE = new Map();
const MAX_MEDIA_CACHE_ENTRIES = 32;class UpstreamError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "UpstreamError";
    this.status = Number.isInteger(details.httpStatus) ? details.httpStatus : 502;
    const { httpStatus: _ignored, ...rest } = details;
    this.details = rest;
  }
}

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
}function isAllowedImageUrl(urlStr) {
  let parsed;
  try {
    parsed = new URL(urlStr);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
  const host = parsed.hostname.toLowerCase();
  return ALLOWED_IMAGE_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`));
}class FanqieClient {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis), deviceManager) {
    this.env = env;
    this.fetch = fetchImpl;
    this.deviceManager = deviceManager || getSharedDeviceManager(env, fetchImpl);
    this.hongguo = new HongguoClient(this.deviceManager?.kv || null, fetchImpl);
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
    const contentType = res.headers?.get?.("content-type") || "";
    const contentLength = res.headers?.get?.("content-length") || "";
    const logId = res.headers?.get?.("x-tt-logid") || res.headers?.get?.("x-request-id") || "";
    const responseBytes = new TextEncoder().encode(text).byteLength;
    return {
      status: res.status,
      ok: res.ok,
      text,
      url,
      contentType,
      contentLength,
      logId,
      responseBytes,
    };
  }

  async appGetJson(path, query = {}, extraHeaders = {}) {
    let res = await this._appRequestOnce(path, query, extraHeaders);
    let retried = false;
    if (!res.text) {
      const replaced = await this.deviceManager.replaceDevice(false);
      if (replaced) {
        retried = true;
        res = await this._appRequestOnce(path, query, extraHeaders);
      }
    }
    if (!res.text) {
      throw new UpstreamError(`上游接口 ${path} 返回空响应 (HTTP ${res.status})`, {
        type: "upstream_empty_response",
        upstream_path: path,
        upstream_status: res.status,
        content_type: res.contentType,
        content_length: res.contentLength || String(res.responseBytes),
        response_bytes: res.responseBytes,
        ...(res.logId ? { request_id: res.logId } : {}),
        retried_after_device_refresh: retried,
        reason: "上游服务端返回 0 字节空响应体，未返回错误文本；通常表示请求未通过上游网关鉴权、签名校验或被风控拦截",
      });
    }
    this.deviceManager.markHealthy();
    try {
      return JSON.parse(res.text);
    } catch {
      throw new UpstreamError(`上游接口 ${path} 返回非 JSON 内容 (HTTP ${res.status})`, {
        type: "upstream_non_json",
        upstream_path: path,
        upstream_status: res.status,
        content_type: res.contentType,
        response_bytes: res.responseBytes,
        ...(res.logId ? { request_id: res.logId } : {}),
        raw_preview: res.text.slice(0, 300),
        reason: "上游服务端返回了非 JSON 格式内容",
      });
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
    let catalogRaw = null;
    let allItemIds = null;
    let rawResp = null;
    let appErr = null;
    try {
      [catalogRaw, allItemIds, rawResp] = await this._getCatalogApp(bookId);
    } catch (err) {
      appErr = err;
    }
    if (!catalogRaw || !allItemIds) {
      try {
        [catalogRaw, allItemIds, rawResp] = await this._getCatalogWeb(bookId);
      } catch (webErr) {
        if (appErr && !raw) {
          throw new Error(`获取目录失败(${bookId}): App(${appErr.message}); Web(${webErr.message})`);
        }
        throw webErr;
      }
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
      throw new UpstreamError(`获取章节正文失败(重试超限): ${itemId}`, {
        type: "upstream_retry_exhausted",
        upstream_path: "/reader/full/v",
        item_id: String(itemId),
        reason: "多次重试后上游仍未返回有效章节数据",
      });
    }
    const keyInfo = await this.deviceManager.ensureKeyinfo();
    const resJson = await this.appGetJson("/reader/full/v", {
      item_id: String(itemId),
      req_type: "1",
    });
    const data = resJson?.data;
    if (!data) {
      if (_retry >= 4) {
        throw new UpstreamError(
          `获取章节正文失败: ${JSON.stringify(resJson).slice(0, 200)}`,
          {
            type: "upstream_business_error",
            upstream_path: "/reader/full/v",
            item_id: String(itemId),
            upstream_code: resJson?.code,
            upstream_message: resJson?.message || "",
            raw_response: resJson,
            reason: `上游接口未返回 data 字段 (code=${resJson?.code ?? "unknown"})`,
          }
        );
      }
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
      if (_retry === 0 && (resJson?.code === 110 || resJson?.code === 101009)) {
        const replaced = await this.deviceManager.replaceDevice(false);
        if (replaced) {
          return this.getChapters(ids, { bookId, format, origin }, _retry + 1);
        }
      }
      throw new UpstreamError(`批量获取章节失败: ${JSON.stringify(resJson).slice(0, 200)}`, {
        type: "upstream_business_error",
        upstream_path: "/reader/batch_full/v",
        upstream_code: resJson?.code,
        upstream_message: resJson?.message || "",
        raw_response: resJson,
        reason:
          resJson?.code === 110
            ? "上游接口返回 code=110 (ERROR)，且未附带详细错误说明；通常表示请求未通过上游网关鉴权、签名校验或被风控拒绝"
            : `上游接口未返回有效章节数据 (code=${resJson?.code ?? "unknown"})`,
      });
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

// ==================== src/clients.js ====================
// Auto-generated from clients/legado-source.json, clients/legado-direct-source.json, clients/legado-e-source.json and clients/fqweb-edge-helper.user.js
// Run `node scripts/sync-clients.mjs` (or `npm run build`) after editing files in clients/.

const DEFAULT_ORIGIN = "https://fq.smallyoung.cn";
const LEGADO_TEMPLATE_JSON = "[{\"bookSourceComment\":\"\\n基于 FQWeb EdgeOne 服务（https://fq.smallyoung.cn）定制的番茄小说书源（全接口经 EdgeOne 转发，默认走 App 端并支持自动降级 Web 端）。\\n1. 发现分类（/api/category/list）、分类书单（/api/category/books）、搜索（/api/search）、详情、目录与正文全部通过 EdgeOne 统一预处理接口获取。\\n2. 发现页保留完整筛选并严格对齐 App 端真实参数：\\n   - 性别：全部 / 男 / 女（切换即刷新列表）\\n   - 分类：全部 / 主题 / 角色 / 情节 / 主分类（切换即刷新列表）\\n   - 状态：全部 / 已完结 / 连载中 / 今日更新\\n   - 字数：不限 / 30万以内 / 30万以上 / 50万以上 / 100万以上 / 200万以上 / 300万以上\\n   - 排序：综合 / 热门 / 最新 / 评分\\n3. 点击书源右上角「登录」可一键检测后端状态、刷新虚拟设备或清除分类缓存；如后端启用 FQ_API_KEY，可在请求头（header）的 X-API-Key 中填入密钥。\\n4. 目录支持自定义分卷显示：在书源变量中可配置 {\\\"volume\\\":{\\\"status\\\":true,\\\"mode\\\":1}}（mode=1 独立卷名，mode=2 卷名前缀）。\",\"bookSourceGroup\":\"番茄\",\"bookSourceName\":\"番茄小说 (EdgeOne)\",\"bookSourceType\":0,\"bookSourceUrl\":\"https://fq.smallyoung.cn\",\"customButton\":false,\"customOrder\":0,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\r\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\r\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&limit=30\\\";\\r\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\r\\n\\r\\n// 全部筛选项严格对应 EdgeOne /api/category/books (source=app) 统一参数\\r\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},wc={'不限':'all','30万以内':'lt30','30万以上':'gt30','50万以上':'gt50','100万以上':'gt100','200万以上':'gt200','300万以上':'gt300'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',b='',c='';try{a=String(infoMap['状态']||'');b=String(infoMap['字数']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(wc[b]!=null)r+='&word_count='+wc[b];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\r\\n\\r\\n// 依次从 cache、source 变量、infoMap 读取当前性别与分类，保证切换后稳定生效\\r\\nvar genderSel = \\\"\\\";\\r\\nvar catSel = \\\"\\\";\\r\\ntry { var cg = cache.get(\\\"fq_exp_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\r\\ntry { var cc = cache.get(\\\"fq_exp_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\r\\nif (!genderSel || !catSel) {\\r\\n  try {\\r\\n    var sv = source.getVariable();\\r\\n    if (sv) {\\r\\n      var pj = JSON.parse(sv);\\r\\n      if (!genderSel && pj._gender) genderSel = String(pj._gender);\\r\\n      if (!catSel && pj._cat) catSel = String(pj._cat);\\r\\n    }\\r\\n  } catch (e) {}\\r\\n}\\r\\nif (!genderSel) { try { genderSel = String(infoMap[\\\"性别\\\"] || \\\"\\\"); } catch (e) {} }\\r\\nif (!catSel) { try { catSel = String(infoMap[\\\"分类\\\"] || \\\"\\\"); } catch (e) {} }\\r\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\r\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\r\\n\\r\\nfunction btn(title, url, pct, wrap) {\\r\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\r\\n  if (wrap) o.style.layout_wrapBefore = true;\\r\\n  return o;\\r\\n}\\r\\n\\r\\nfunction sel(title, chars, action, wrap, defVal) {\\r\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\r\\n  if (action) o.action = action;\\r\\n  if (wrap) o.style.layout_wrapBefore = true;\\r\\n  return o;\\r\\n}\\r\\n\\r\\n// 通过 EdgeOne 统一接口拉取 App 端分类列表（含 dim 映射 label），本地缓存 24 小时\\r\\nfunction getCats(gender) {\\r\\n  var key = \\\"fq_edge_app_cats_v3_\\\" + gender;\\r\\n  try {\\r\\n    var c = cache.get(key);\\r\\n    if (c) return JSON.parse(c);\\r\\n  } catch (e) {}\\r\\n  var out = [];\\r\\n  try {\\r\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\r\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\r\\n    var seen = {};\\r\\n    for (var i = 0; i < list.length; i++) {\\r\\n      var it = list[i];\\r\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\r\\n        seen[it.category_id] = 1;\\r\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\r\\n      }\\r\\n    }\\r\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\r\\n  } catch (e) {\\r\\n    java.log(\\\"分类获取失败：\\\" + e);\\r\\n  }\\r\\n  return out;\\r\\n}\\r\\n\\r\\nfunction section(gender) {\\r\\n  var arr = [];\\r\\n  var cats = getCats(gender);\\r\\n  if (cats.length === 0) {\\r\\n    arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false));\\r\\n    return arr;\\r\\n  }\\r\\n  for (var i = 0; i < cats.length; i++) {\\r\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\r\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\r\\n  }\\r\\n  return arr;\\r\\n}\\r\\n\\r\\n// 同时写入 cache、source 变量与 infoMap，再刷新发现列表\\r\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fq_exp_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fq_exp_cat',c);}catch(e){}try{var v={};var r=source.getVariable();if(r)v=JSON.parse(r);if(g&&g!=='undefined'&&g!=='null')v._gender=g;if(c&&c!=='undefined'&&c!=='null')v._cat=c;source.setVariable(JSON.stringify(v));}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\r\\n\\r\\nvar filters = [\\r\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\"], REFRESH_ACTION, false, genderSel),\\r\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\r\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, true),\\r\\n  sel(\\\"字数\\\", [\\\"不限\\\", \\\"30万以内\\\", \\\"30万以上\\\", \\\"50万以上\\\", \\\"100万以上\\\", \\\"200万以上\\\", \\\"300万以上\\\"], null, false),\\r\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\r\\n];\\r\\n\\r\\nvar quick = [\\r\\n  btn(\\\"🔥 热门搜索推荐\\\", EDGE_BASE + \\\"/api/search/landing\\\", 0.45, false)\\r\\n];\\r\\n\\r\\nvar body = [];\\r\\nif (genderSel === \\\"男\\\") {\\r\\n  body = body.concat(section(1));\\r\\n} else if (genderSel === \\\"女\\\") {\\r\\n  body = body.concat(section(0));\\r\\n} else {\\r\\n  body = body.concat(section(1), section(0));\\r\\n}\\r\\n\\r\\nif (body.length === 0) {\\r\\n  body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\r\\n} else {\\r\\n  body[0].style.layout_wrapBefore = true;\\r\\n}\\r\\n\\r\\nJSON.stringify(filters.concat(quick, body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796864400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() {\\n  checkHealth();\\n}\\nfunction checkHealth() {\\n  try {\\n    var raw = java.ajax(EDGE_BASE + '/api/health');\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      var dev = j.data.device || {};\\n      java.longToast('服务正常\\\\n设备: ' + (dev.device_id_masked || '未初始化') + '\\\\n机型: ' + (dev.device_type || '-') + '\\\\nKV缓存: ' + (dev.kv_enabled ? '已启用' : '内存模式'));\\n    } else {\\n      java.longToast('健康检查异常: ' + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) {\\n    java.longToast('请求失败: ' + e);\\n  }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var raw = java.ajax(EDGE_BASE + '/api/device/refresh,' + opt);\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      java.longToast('设备刷新成功\\\\n新设备ID: ' + (j.data.device_id || '-') + '\\\\n机型: ' + (j.data.device_type || '-') + '\\\\n密钥版本: ' + (j.data.keyver || '-'));\\n    } else {\\n      java.longToast('刷新失败: ' + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) {\\n    java.longToast('刷新请求失败: ' + e);\\n  }\\n}\\nfunction clearCatCache() {\\n  try {\\n    cache.delete('fq_edge_app_cats_v3_0');\\n    cache.delete('fq_edge_app_cats_v3_1');\\n    cache.delete('fq_edge_app_cats_v2_0');\\n    cache.delete('fq_edge_app_cats_v2_1');\\n    cache.delete('fq_edge_cats_v1_0');\\n    cache.delete('fq_edge_cats_v1_1');\\n    cache.delete('fq_exp_gender');\\n    cache.delete('fq_exp_cat');\\n    java.refreshExplore();\\n    java.toast('分类缓存已清除并刷新发现页');\\n  } catch (e) {\\n    java.toast('清除失败: ' + e);\\n  }\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"@js:\\nvar lines = [];\\nvar ut = java.getString('$.update_time');\\nif (ut) lines.push('🔖 更新时间：' + ut);\\nvar cc = Number(java.getString('$.chapter_count') || 0);\\nif (cc > 0) lines.push('📑 章节总数：' + cc + ' 章');\\nvar rc = Number(java.getString('$.read_count') || 0);\\nif (rc > 0) lines.push('📖 在读人数：' + (rc >= 10000 ? (rc / 10000).toFixed(2) + '万' : String(rc)));\\nvar roles = java.getString('$.roles[*]');\\nif (roles) lines.push('👤 主要角色：' + String(roles).replace(/\\\\n+/g, '、'));\\nvar summary = java.getString('$.summary');\\nif (summary) lines.push('🏷️ 简介：\\\\n' + summary);\\nvar cp = java.getString('$.copyright');\\nif (cp) lines.push('📍 ' + cp);\\nlines.join('\\\\n');\",\"kind\":\"@js:\\nvar tags = [];\\nvar cats = String(java.getString('$.categories[*]') || '').split('\\\\n');\\nfor (var i = 0; i < cats.length; i++) {\\n  var c = cats[i].trim();\\n  if (c) tags.push(c);\\n}\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim();\\nif (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\",\"wordCount\":\"$.word_number\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取章节内容失败');\\n}\\nvar d = json.data;\\nif (d.content_type === 'comic' && d.comic && Array.isArray(d.comic.images)) {\\n  d.comic.images.map(function(img) {\\n    return '<img src=\\\"' + (img.decrypted_url || img.url) + '\\\">';\\n  }).join('\\\\n');\\n} else if (typeof d.content === 'string' && /<img\\\\b/i.test(d.content)) {\\n  d.content;\\n} else {\\n  d.text || d.content || '';\\n}\\n</js>\",\"replaceRegex\":\"##收听有声版\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar g = String(java.getString('$.gender') || '').trim();\\nif (g === '1') tags.push('男频');\\nelse if (g === '0') tags.push('女频');\\nelse if (g === '2') tags.push('出版');\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\nvar sub = String(java.getString('$.sub_info') || '').trim();\\nif (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar defaultVariable = {\\n  volume: {\\n    status: false,\\n    mode: 1,\\n    spacer: ' | ',\\n    emptyVolumeName: {\\n      action: false,\\n      replace: '第一卷：默认'\\n    },\\n    onlyOneShow: false\\n  }\\n};\\nvar variable = defaultVariable;\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null)\\n    ? book.getVariable('custom')\\n    : source.getVariable();\\n  if (rawVar != '' && rawVar != null) {\\n    var parsed = JSON.parse(rawVar);\\n    if (parsed && parsed.volume) variable = parsed;\\n  }\\n} catch (err) {\\n  java.log(err);\\n}\\n\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取目录失败');\\n}\\nvar data = json.data;\\nvar volumes = Array.isArray(data.volume_list) ? data.volume_list : [];\\nvar chapters = [];\\nvar showVol = variable.volume && variable.volume.status === true;\\nvar volMode = variable.volume ? variable.volume.mode : 1;\\nvar onlyOneShow = variable.volume && variable.volume.onlyOneShow;\\nvar spacer = (variable.volume && variable.volume.spacer) || ' | ';\\nvar emptyRule = variable.volume && variable.volume.emptyVolumeName;\\n\\nfunction resolveVolName(name) {\\n  var v = name || '';\\n  if (v === '' && emptyRule && emptyRule.action === 'replace' && emptyRule.replace) {\\n    return String(emptyRule.replace);\\n  }\\n  return v;\\n}\\n\\nif (volumes.length > 0) {\\n  for (var i = 0; i < volumes.length; i++) {\\n    var vol = volumes[i];\\n    var volTitle = resolveVolName(vol.title);\\n    var list = Array.isArray(vol.chapter_list) ? vol.chapter_list : [];\\n    if (showVol && volMode === 1 && (volumes.length !== 1 || onlyOneShow) && volTitle) {\\n      chapters.push({ title: volTitle, isVolume: true, url: '' });\\n    }\\n    for (var j = 0; j < list.length; j++) {\\n      var c = list[j];\\n      var title = String(c.title || '');\\n      if (showVol && volMode === 2 && volTitle && (volumes.length !== 1 || onlyOneShow)) {\\n        title = volTitle + spacer + title;\\n      }\\n      var infoParts = [];\\n      if (c.update_time) infoParts.push(c.update_time);\\n      if (c.char_count > 0) infoParts.push(c.char_count + '字');\\n      chapters.push({\\n        title: title,\\n        url: EDGE_BASE + '/api/chapter/content?item_id=' + c.item_id + '&format=both',\\n        updateTime: infoParts.join(' · '),\\n        isVolume: false\\n      });\\n    }\\n  }\\n} else if (Array.isArray(data.chapter_list)) {\\n  for (var k = 0; k < data.chapter_list.length; k++) {\\n    var ch = data.chapter_list[k];\\n    chapters.push({\\n      title: String(ch.title || ''),\\n      url: EDGE_BASE + '/api/chapter/content?item_id=' + ch.item_id + '&format=both',\\n      updateTime: ch.update_time || '',\\n      isVolume: false\\n    });\\n  }\\n}\\nchapters\\n</js>\",\"chapterName\":\"title##正文卷\\\\.|正文\\\\.|VIP章节\\\\.|免费章节\\\\.|VIP卷\\\\.|默认卷\\\\.|章节目录\\\\.|最新章节\\\\.|[\\\\(（【].*?[求更谢乐发订/万架字票合补加].*?[】）\\\\)]\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&tab_type=1\",\"weight\":0}]";
const LEGADO_DIRECT_TEMPLATE_JSON = "[{\"bookSourceComment\":\"\\n【方案 2B · 本机直连签名解密版】基于 FQWeb EdgeOne（https://fq.smallyoung.cn）的混合架构番茄小说书源。\\n1. 搜索、发现分类、详情、目录继续走 EdgeOne 边缘接口（高速免风控）；\\n2. 敏感的「设备注册 / 密钥注册 / 正文拉取 / AES+Gzip 解密」100% 在手机本机纯 ES5 密码库 + Legado 官方网络接口中完成（零反射、兼容 Legado 3.0 与 legado-E 沙箱），使用手机自身宽带/4G/5G 出口 IP 直连番茄，彻底绕开 EdgeOne 机房 IP 风控！\\n3. 点击书源右上角「登录」可查看本机已注册设备、手动重新注册设备、刷新解密密钥或清除缓存；\\n4. 支持在书源变量中配置分卷 {\\\"volume\\\":{\\\"status\\\":true,\\\"mode\\\":1}}，亦可通过 {\\\"manual_device\\\":{\\\"device_id\\\":\\\"...\\\",\\\"install_id\\\":\\\"...\\\"}} 手动固定设备。\",\"bookSourceGroup\":\"番茄\",\"bookSourceName\":\"番茄小说 · 本机直连 (2B)\",\"bookSourceType\":0,\"bookSourceUrl\":\"https://fq.smallyoung.cn#direct\",\"customButton\":false,\"customOrder\":1,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&limit=30\\\";\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\n\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},wc={'不限':'all','30万以内':'lt30','30万以上':'gt30','50万以上':'gt50','100万以上':'gt100','200万以上':'gt200','300万以上':'gt300'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',b='',c='';try{a=String(infoMap['状态']||'');b=String(infoMap['字数']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(wc[b]!=null)r+='&word_count='+wc[b];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\n\\nvar genderSel = \\\"\\\";\\nvar catSel = \\\"\\\";\\ntry { var cg = cache.get(\\\"fq_exp_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\ntry { var cc = cache.get(\\\"fq_exp_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\nif (!genderSel || !catSel) {\\n  try {\\n    var sv = source.getVariable();\\n    if (sv) {\\n      var pj = JSON.parse(sv);\\n      if (!genderSel && pj._gender) genderSel = String(pj._gender);\\n      if (!catSel && pj._cat) catSel = String(pj._cat);\\n    }\\n  } catch (e) {}\\n}\\nif (!genderSel) { try { genderSel = String(infoMap[\\\"性别\\\"] || \\\"\\\"); } catch (e) {} }\\nif (!catSel) { try { catSel = String(infoMap[\\\"分类\\\"] || \\\"\\\"); } catch (e) {} }\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\n\\nfunction btn(title, url, pct, wrap) {\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\n\\nfunction sel(title, chars, action, wrap, defVal) {\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\n  if (action) o.action = action;\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\n\\nfunction getCats(gender) {\\n  var key = \\\"fq_edge_app_cats_v3_\\\" + gender;\\n  try {\\n    var c = cache.get(key);\\n    if (c) return JSON.parse(c);\\n  } catch (e) {}\\n  var out = [];\\n  try {\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\n    var seen = {};\\n    for (var i = 0; i < list.length; i++) {\\n      var it = list[i];\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\n        seen[it.category_id] = 1;\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\n      }\\n    }\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\n  } catch (e) {\\n    java.log(\\\"分类获取失败：\\\" + e);\\n  }\\n  return out;\\n}\\n\\nfunction section(gender) {\\n  var arr = [];\\n  var cats = getCats(gender);\\n  if (cats.length === 0) {\\n    arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false));\\n    return arr;\\n  }\\n  for (var i = 0; i < cats.length; i++) {\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\n  }\\n  return arr;\\n}\\n\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fq_exp_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fq_exp_cat',c);}catch(e){}try{var v={};var r=source.getVariable();if(r)v=JSON.parse(r);if(g&&g!=='undefined'&&g!=='null')v._gender=g;if(c&&c!=='undefined'&&c!=='null')v._cat=c;source.setVariable(JSON.stringify(v));}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\n\\nvar filters = [\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\"], REFRESH_ACTION, false, genderSel),\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, true),\\n  sel(\\\"字数\\\", [\\\"不限\\\", \\\"30万以内\\\", \\\"30万以上\\\", \\\"50万以上\\\", \\\"100万以上\\\", \\\"200万以上\\\", \\\"300万以上\\\"], null, false),\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\n];\\n\\nvar quick = [\\n  btn(\\\"🔥 热门搜索推荐\\\", EDGE_BASE + \\\"/api/search/landing\\\", 0.45, false)\\n];\\n\\nvar body = [];\\nif (genderSel === \\\"男\\\") {\\n  body = body.concat(section(1));\\n} else if (genderSel === \\\"女\\\") {\\n  body = body.concat(section(0));\\n} else {\\n  body = body.concat(section(1), section(0));\\n}\\n\\nif (body.length === 0) {\\n  body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\n} else {\\n  body[0].style.layout_wrapBefore = true;\\n}\\n\\nJSON.stringify(filters.concat(quick, body));\",\"header\":\"{\\n  \\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n  \\\"X-API-Key\\\": \\\"\\\"\\n}\",\"jsLib\":\"// FQWeb Option 2B (v2): Pure-ES5 Zero-Reflection Local Signing, Device Registration & Chapter Decryption\\n// Compatible with Legado 3.0 & legado-E (Mozilla Rhino 1.7.x: no BigInt, no arrow functions, no async/await,\\n// no java.lang.reflect.*, no java.lang.Thread, and explicit context passing for Legado's sealed jsLib scope).\\n\\nvar FQ_EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar FQ_READING_BASE = \\\"https://reading.snssdk.com\\\";\\nvar FQ_APP_BASE = \\\"https://reading.snssdk.com/reading\\\";\\nvar FQ_REGISTER_URL = \\\"https://i.snssdk.com/service/2/device_register/?tt_data=a\\\";\\nvar FQ_APP_UA = \\\"com.dragon.read\\\";\\n\\nvar FQ_SHARED_KEY = [\\n  172, 37, 198, 125, 221, 143, 56, 193,\\n  179, 122, 35, 72, 130, 142, 34, 46\\n];\\nvar FQ_FIXED_STR_B64 = \\\"TdTC5rgxYgkOUrPHpnM7pByyRiuCmrWKGWs521cXdST0m69/COjWjSanLjfBqVovHwWlGJKu8pSXMrYqOKrdWA==\\\";\\nvar FQ_SIGN_KEY_HEX = \\\"ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c\\\";\\nvar FQ_AID = \\\"1967\\\";\\nvar FQ_LICENSE_ID = \\\"1611921764\\\";\\nvar FQ_SDK_VERSION = \\\"v04.04.05-ov-android\\\";\\nvar FQ_SDK_VERSION_INT = 134744640;\\nvar FQ_CALL_TYPE = 738;\\n\\nvar FQ_LOW_RAND = [242, 129];\\nvar FQ_HIGH_RAND = [97, 111];\\nvar FQ_XOR_PREFIX = [242, 247, 252, 255, 242, 247, 252, 255];\\nvar FQ_ARGUS_HDR = [166, 110, 173, 159, 119, 1, 208, 12, 24];\\n\\nvar FQ_CACHE_DEV_KEY = \\\"fq_direct_device_v2\\\";\\nvar FQ_REG_COOLDOWN_MS = 5 * 60 * 1000;\\n\\nvar FQ_DEVICE_PROFILES = [\\n  { brand: \\\"Xiaomi\\\", mfg: \\\"Xiaomi\\\", model: \\\"M2011K2C\\\", os: \\\"12\\\", api: 31, rom: \\\"SKQ1.211006.001 release-keys\\\" },\\n  { brand: \\\"Xiaomi\\\", mfg: \\\"Xiaomi\\\", model: \\\"Mi 10 Pro\\\", os: \\\"12\\\", api: 31, rom: \\\"SKQ1.211006.001 release-keys\\\" },\\n  { brand: \\\"Redmi\\\", mfg: \\\"Xiaomi\\\", model: \\\"Redmi K20 Pro\\\", os: \\\"11\\\", api: 30, rom: \\\"RKQ1.200826.002 release-keys\\\" },\\n  { brand: \\\"samsung\\\", mfg: \\\"samsung\\\", model: \\\"SM-G9750\\\", os: \\\"12\\\", api: 31, rom: \\\"RP1A.200720.012 release-keys\\\" },\\n  { brand: \\\"OnePlus\\\", mfg: \\\"OnePlus\\\", model: \\\"HD1910\\\", os: \\\"11\\\", api: 30, rom: \\\"RKQ1.201022.002 release-keys\\\" },\\n  { brand: \\\"google\\\", mfg: \\\"Google\\\", model: \\\"Pixel 6\\\", os: \\\"13\\\", api: 33, rom: \\\"TP1A.221005.002 release-keys\\\" },\\n  { brand: \\\"OPPO\\\", mfg: \\\"OPPO\\\", model: \\\"PCLM10\\\", os: \\\"11\\\", api: 30, rom: \\\"RKQ1.200928.002 release-keys\\\" },\\n  { brand: \\\"vivo\\\", mfg: \\\"vivo\\\", model: \\\"V1921A\\\", os: \\\"11\\\", api: 30, rom: \\\"RP1A.200720.012 release-keys\\\" },\\n  { brand: \\\"realme\\\", mfg: \\\"realme\\\", model: \\\"RMX1931\\\", os: \\\"11\\\", api: 30, rom: \\\"RKQ1.200928.002 release-keys\\\" }\\n];\\n\\n// -------------------- Explicit Environment Resolver --------------------\\n// Legado loads jsLib in an isolated sealed prototype scope where source/cache/java are NOT lexically bound.\\n// Always resolve from explicit ctx first, then receiver `this`, then fallback globals.\\n\\nfunction fqResolveEnv(ctx, selfObj) {\\n  var s = null;\\n  var c = null;\\n  var j = null;\\n  if (ctx && typeof ctx === \\\"object\\\") {\\n    if (ctx.source) s = ctx.source;\\n    if (ctx.cache) c = ctx.cache;\\n    if (ctx.java) j = ctx.java;\\n  }\\n  if (!s && selfObj && selfObj.source) s = selfObj.source;\\n  if (!c && selfObj && selfObj.cache) c = selfObj.cache;\\n  if (!j && selfObj && selfObj.java) j = selfObj.java;\\n  if (!s && typeof source !== \\\"undefined\\\" && source) s = source;\\n  if (!c && typeof cache !== \\\"undefined\\\" && cache) c = cache;\\n  if (!j && typeof java !== \\\"undefined\\\" && java) j = java;\\n  return { source: s, cache: c, java: j };\\n}\\n\\n// -------------------- Pure-ES5 Bytes, UTF-8, Base64, Hex --------------------\\n\\nfunction fqUtf8ToBytes(str) {\\n  var s = String(str === undefined || str === null ? \\\"\\\" : str);\\n  var out = [];\\n  for (var i = 0; i < s.length; i++) {\\n    var cp = s.charCodeAt(i);\\n    if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < s.length) {\\n      var lo = s.charCodeAt(i + 1);\\n      if (lo >= 0xdc00 && lo <= 0xdfff) {\\n        cp = ((cp - 0xd800) << 10) + (lo - 0xdc00) + 0x10000;\\n        i++;\\n      }\\n    }\\n    if (cp < 0x80) {\\n      out.push(cp);\\n    } else if (cp < 0x800) {\\n      out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));\\n    } else if (cp < 0x10000) {\\n      out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));\\n    } else {\\n      out.push(\\n        0xf0 | (cp >> 18),\\n        0x80 | ((cp >> 12) & 0x3f),\\n        0x80 | ((cp >> 6) & 0x3f),\\n        0x80 | (cp & 0x3f)\\n      );\\n    }\\n  }\\n  return out;\\n}\\n\\nfunction fqBytesToUtf8(arr) {\\n  var chunks = [];\\n  var cur = \\\"\\\";\\n  var i = 0;\\n  var len = arr.length;\\n  while (i < len) {\\n    var b0 = arr[i++] & 255;\\n    if (b0 < 0x80) {\\n      cur += String.fromCharCode(b0);\\n    } else if ((b0 & 0xe0) === 0xc0 && i < len) {\\n      var b1 = arr[i++] & 63;\\n      cur += String.fromCharCode(((b0 & 31) << 6) | b1);\\n    } else if ((b0 & 0xf0) === 0xe0 && i + 1 < len) {\\n      var c1 = arr[i++] & 63;\\n      var c2 = arr[i++] & 63;\\n      cur += String.fromCharCode(((b0 & 15) << 12) | (c1 << 6) | c2);\\n    } else if ((b0 & 0xf8) === 0xf0 && i + 2 < len) {\\n      var d1 = arr[i++] & 63;\\n      var d2 = arr[i++] & 63;\\n      var d3 = arr[i++] & 63;\\n      var cp = (((b0 & 7) << 18) | (d1 << 12) | (d2 << 6) | d3) - 0x10000;\\n      cur += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));\\n    } else {\\n      cur += \\\"\\\\ufffd\\\";\\n    }\\n    if (cur.length >= 2048) {\\n      chunks.push(cur);\\n      cur = \\\"\\\";\\n    }\\n  }\\n  if (cur) chunks.push(cur);\\n  return chunks.join(\\\"\\\");\\n}\\n\\nvar FQ_B64_CHARS = \\\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/\\\";\\n\\nfunction fqB64Encode(arr) {\\n  var chunks = [];\\n  var cur = \\\"\\\";\\n  var len = arr.length;\\n  for (var i = 0; i < len; i += 3) {\\n    var b0 = arr[i] & 255;\\n    var has1 = i + 1 < len;\\n    var has2 = i + 2 < len;\\n    var b1 = has1 ? (arr[i + 1] & 255) : 0;\\n    var b2 = has2 ? (arr[i + 2] & 255) : 0;\\n    var tri = (b0 << 16) | (b1 << 8) | b2;\\n    cur += FQ_B64_CHARS.charAt((tri >>> 18) & 63);\\n    cur += FQ_B64_CHARS.charAt((tri >>> 12) & 63);\\n    cur += has1 ? FQ_B64_CHARS.charAt((tri >>> 6) & 63) : \\\"=\\\";\\n    cur += has2 ? FQ_B64_CHARS.charAt(tri & 63) : \\\"=\\\";\\n    if (cur.length >= 2048) {\\n      chunks.push(cur);\\n      cur = \\\"\\\";\\n    }\\n  }\\n  if (cur) chunks.push(cur);\\n  return chunks.join(\\\"\\\");\\n}\\n\\nfunction fqB64Decode(b64) {\\n  var s = String(b64 || \\\"\\\").replace(/[^A-Za-z0-9+/=_-]/g, \\\"\\\").replace(/-/g, \\\"+\\\").replace(/_/g, \\\"/\\\");\\n  var out = [];\\n  var i = 0;\\n  var len = s.length;\\n  while (i < len) {\\n    var c0 = FQ_B64_CHARS.indexOf(s.charAt(i++));\\n    var c1 = i < len ? FQ_B64_CHARS.indexOf(s.charAt(i++)) : -1;\\n    var ch2 = i < len ? s.charAt(i++) : \\\"=\\\";\\n    var ch3 = i < len ? s.charAt(i++) : \\\"=\\\";\\n    var c2 = ch2 === \\\"=\\\" ? -1 : FQ_B64_CHARS.indexOf(ch2);\\n    var c3 = ch3 === \\\"=\\\" ? -1 : FQ_B64_CHARS.indexOf(ch3);\\n    if (c0 < 0 || c1 < 0) break;\\n    out.push(((c0 << 2) | (c1 >>> 4)) & 255);\\n    if (c2 >= 0) {\\n      out.push((((c1 & 15) << 4) | (c2 >>> 2)) & 255);\\n      if (c3 >= 0) {\\n        out.push((((c2 & 3) << 6) | c3) & 255);\\n      }\\n    }\\n  }\\n  return out;\\n}\\n\\nfunction fqUnhex(hexStr) {\\n  var s = String(hexStr || \\\"\\\");\\n  var out = new Array(Math.floor(s.length / 2));\\n  for (var i = 0; i + 1 < s.length; i += 2) {\\n    out[i / 2] = parseInt(s.substr(i, 2), 16) & 255;\\n  }\\n  return out;\\n}\\n\\nfunction fqHex(arr) {\\n  var chars = \\\"0123456789abcdef\\\";\\n  var chunks = [];\\n  var cur = \\\"\\\";\\n  for (var i = 0; i < arr.length; i++) {\\n    var b = arr[i] & 255;\\n    cur += chars.charAt((b >>> 4) & 15) + chars.charAt(b & 15);\\n    if (cur.length >= 2048) {\\n      chunks.push(cur);\\n      cur = \\\"\\\";\\n    }\\n  }\\n  if (cur) chunks.push(cur);\\n  return chunks.join(\\\"\\\");\\n}\\n\\nfunction fqConcat(parts) {\\n  var total = 0;\\n  var i, j;\\n  for (i = 0; i < parts.length; i++) total += parts[i].length;\\n  var out = new Array(total);\\n  var pos = 0;\\n  for (i = 0; i < parts.length; i++) {\\n    var p = parts[i];\\n    for (j = 0; j < p.length; j++) out[pos++] = p[j] & 255;\\n  }\\n  return out;\\n}\\n\\nfunction fqSlice(arr, start, end) {\\n  var s = start || 0;\\n  var e = end === undefined ? arr.length : end;\\n  var out = [];\\n  for (var i = s; i < e && i < arr.length; i++) out.push(arr[i] & 255);\\n  return out;\\n}\\n\\nfunction fqZeros(n) {\\n  var a = new Array(n);\\n  for (var i = 0; i < n; i++) a[i] = 0;\\n  return a;\\n}\\n\\nfunction fqPkcs7Pad(data, blockSize) {\\n  var bs = blockSize || 16;\\n  var padLen = bs - (data.length % bs);\\n  var out = new Array(data.length + padLen);\\n  var i;\\n  for (i = 0; i < data.length; i++) out[i] = data[i] & 255;\\n  for (i = 0; i < padLen; i++) out[data.length + i] = padLen;\\n  return out;\\n}\\n\\nfunction fqRandomBytes(len) {\\n  var out = new Array(len);\\n  var seed = new Date().getTime() & 0xffffffff;\\n  for (var i = 0; i < len; i++) {\\n    seed = (seed * 1664525 + 1013904223) >>> 0;\\n    var r = Math.floor(Math.random() * 256) & 255;\\n    out[i] = (r ^ ((seed >>> 16) & 255)) & 255;\\n  }\\n  return out;\\n}\\n\\nfunction fqRandomInt(max) {\\n  var b = fqRandomBytes(4);\\n  var v = ((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) >>> 0;\\n  return v % max;\\n}\\n\\nfunction fqRandomHex(len) {\\n  var chars = \\\"0123456789abcdef\\\";\\n  var b = fqRandomBytes(len);\\n  var out = \\\"\\\";\\n  for (var i = 0; i < len; i++) out += chars.charAt(b[i] & 15);\\n  return out;\\n}\\n\\nfunction fqRandomString(len) {\\n  var chars = \\\"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\\\";\\n  var b = fqRandomBytes(len);\\n  var out = \\\"\\\";\\n  for (var i = 0; i < len; i++) out += chars.charAt(b[i] % chars.length);\\n  return out;\\n}\\n\\nfunction fqUuid() {\\n  var b = fqRandomBytes(16);\\n  b[6] = (b[6] & 15) | 64;\\n  b[8] = (b[8] & 63) | 128;\\n  var h = fqHex(b);\\n  return h.substr(0, 8) + \\\"-\\\" + h.substr(8, 4) + \\\"-\\\" + h.substr(12, 4) + \\\"-\\\" + h.substr(16, 4) + \\\"-\\\" + h.substr(20, 12);\\n}\\n\\nfunction fqIpv6Local() {\\n  var chars = \\\"0123456789abcdef\\\";\\n  var x = fqRandomInt(256);\\n  var res = \\\"fd\\\" + chars.charAt((x >>> 4) & 15) + chars.charAt(x & 15);\\n  for (var i = 0; i < 7; i++) {\\n    var v = fqRandomInt(65536);\\n    res += \\\":\\\" + chars.charAt((v >>> 12) & 15) + chars.charAt((v >>> 8) & 15) + chars.charAt((v >>> 4) & 15) + chars.charAt(v & 15);\\n  }\\n  return res;\\n}\\n\\nfunction fqDecToBytesLE(decStr, byteLen) {\\n  var s = String(decStr || \\\"0\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n  var digits = [];\\n  var i, j;\\n  for (i = 0; i < s.length; i++) {\\n    var c = s.charCodeAt(i) - 48;\\n    if (c >= 0 && c <= 9) digits.push(c);\\n  }\\n  var out = new Array(byteLen);\\n  for (i = 0; i < byteLen; i++) {\\n    var rem = 0;\\n    var next = [];\\n    for (j = 0; j < digits.length; j++) {\\n      var cur = rem * 10 + digits[j];\\n      var q = Math.floor(cur / 256);\\n      rem = cur % 256;\\n      if (next.length > 0 || q > 0) next.push(q);\\n    }\\n    out[i] = rem & 255;\\n    digits = next;\\n  }\\n  return out;\\n}\\n\\nfunction fqDecTo16BytesLE(decStr) {\\n  return fqDecToBytesLE(decStr, 16);\\n}\\n\\n// -------------------- Pure-ES5 MD5 --------------------\\n\\nfunction fqMd5Rotl(v, s) {\\n  return (v << s) | (v >>> (32 - s));\\n}\\n\\nfunction fqMd5Add(a, b) {\\n  return (a + b) >>> 0;\\n}\\n\\nfunction fqMd5FF(a, b, c, d, x, s, ac) {\\n  return fqMd5Add(fqMd5Rotl(fqMd5Add(a, fqMd5Add(fqMd5Add((b & c) | ((~b) & d), x), ac)), s), b);\\n}\\n\\nfunction fqMd5GG(a, b, c, d, x, s, ac) {\\n  return fqMd5Add(fqMd5Rotl(fqMd5Add(a, fqMd5Add(fqMd5Add((b & d) | (c & (~d)), x), ac)), s), b);\\n}\\n\\nfunction fqMd5HH(a, b, c, d, x, s, ac) {\\n  return fqMd5Add(fqMd5Rotl(fqMd5Add(a, fqMd5Add(fqMd5Add(b ^ c ^ d, x), ac)), s), b);\\n}\\n\\nfunction fqMd5II(a, b, c, d, x, s, ac) {\\n  return fqMd5Add(fqMd5Rotl(fqMd5Add(a, fqMd5Add(fqMd5Add(c ^ (b | (~d)), x), ac)), s), b);\\n}\\n\\nfunction fqMd5Bytes(bytes) {\\n  var len = bytes.length;\\n  var wordCount = Math.ceil((len + 9) / 64) * 16;\\n  var words = new Array(wordCount);\\n  var i;\\n  for (i = 0; i < wordCount; i++) words[i] = 0;\\n  for (i = 0; i < len; i++) {\\n    words[i >> 2] |= (bytes[i] & 255) << ((i & 3) * 8);\\n  }\\n  words[len >> 2] |= 128 << ((len & 3) * 8);\\n  words[wordCount - 2] = (len << 3) >>> 0;\\n  words[wordCount - 1] = (len >>> 29) >>> 0;\\n\\n  var a = 1732584193;\\n  var b = 4023233417;\\n  var c = 2562383102;\\n  var d = 271733878;\\n\\n  for (var k = 0; k < wordCount; k += 16) {\\n    var aa = a, bb = b, cc = c, dd = d;\\n\\n    a = fqMd5FF(a, b, c, d, words[k], 7, 3614090360);\\n    d = fqMd5FF(d, a, b, c, words[k + 1], 12, 3905402710);\\n    c = fqMd5FF(c, d, a, b, words[k + 2], 17, 606105819);\\n    b = fqMd5FF(b, c, d, a, words[k + 3], 22, 3250441966);\\n    a = fqMd5FF(a, b, c, d, words[k + 4], 7, 4118548399);\\n    d = fqMd5FF(d, a, b, c, words[k + 5], 12, 1200080426);\\n    c = fqMd5FF(c, d, a, b, words[k + 6], 17, 2821735955);\\n    b = fqMd5FF(b, c, d, a, words[k + 7], 22, 4249261313);\\n    a = fqMd5FF(a, b, c, d, words[k + 8], 7, 1770035416);\\n    d = fqMd5FF(d, a, b, c, words[k + 9], 12, 2336552879);\\n    c = fqMd5FF(c, d, a, b, words[k + 10], 17, 4294925233);\\n    b = fqMd5FF(b, c, d, a, words[k + 11], 22, 2304563134);\\n    a = fqMd5FF(a, b, c, d, words[k + 12], 7, 1804603682);\\n    d = fqMd5FF(d, a, b, c, words[k + 13], 12, 4254626195);\\n    c = fqMd5FF(c, d, a, b, words[k + 14], 17, 2792965006);\\n    b = fqMd5FF(b, c, d, a, words[k + 15], 22, 1236535329);\\n\\n    a = fqMd5GG(a, b, c, d, words[k + 1], 5, 4129170786);\\n    d = fqMd5GG(d, a, b, c, words[k + 6], 9, 3225465664);\\n    c = fqMd5GG(c, d, a, b, words[k + 11], 14, 643717713);\\n    b = fqMd5GG(b, c, d, a, words[k], 20, 3921069994);\\n    a = fqMd5GG(a, b, c, d, words[k + 5], 5, 3593408605);\\n    d = fqMd5GG(d, a, b, c, words[k + 10], 9, 38016083);\\n    c = fqMd5GG(c, d, a, b, words[k + 15], 14, 3634488961);\\n    b = fqMd5GG(b, c, d, a, words[k + 4], 20, 3889429448);\\n    a = fqMd5GG(a, b, c, d, words[k + 9], 5, 568446438);\\n    d = fqMd5GG(d, a, b, c, words[k + 14], 9, 3275163606);\\n    c = fqMd5GG(c, d, a, b, words[k + 3], 14, 4107603335);\\n    b = fqMd5GG(b, c, d, a, words[k + 8], 20, 1163531501);\\n    a = fqMd5GG(a, b, c, d, words[k + 13], 5, 2850285829);\\n    d = fqMd5GG(d, a, b, c, words[k + 2], 9, 4243563512);\\n    c = fqMd5GG(c, d, a, b, words[k + 7], 14, 1735328473);\\n    b = fqMd5GG(b, c, d, a, words[k + 12], 20, 2368359562);\\n\\n    a = fqMd5HH(a, b, c, d, words[k + 5], 4, 4294588738);\\n    d = fqMd5HH(d, a, b, c, words[k + 8], 11, 2272392833);\\n    c = fqMd5HH(c, d, a, b, words[k + 11], 16, 1839030562);\\n    b = fqMd5HH(b, c, d, a, words[k + 14], 23, 4259657740);\\n    a = fqMd5HH(a, b, c, d, words[k + 1], 4, 2763975236);\\n    d = fqMd5HH(d, a, b, c, words[k + 4], 11, 1272893353);\\n    c = fqMd5HH(c, d, a, b, words[k + 7], 16, 4139469664);\\n    b = fqMd5HH(b, c, d, a, words[k + 10], 23, 3200236656);\\n    a = fqMd5HH(a, b, c, d, words[k + 13], 4, 681279174);\\n    d = fqMd5HH(d, a, b, c, words[k], 11, 3936430074);\\n    c = fqMd5HH(c, d, a, b, words[k + 3], 16, 3572445317);\\n    b = fqMd5HH(b, c, d, a, words[k + 6], 23, 76029189);\\n    a = fqMd5HH(a, b, c, d, words[k + 9], 4, 3654602809);\\n    d = fqMd5HH(d, a, b, c, words[k + 12], 11, 3873151461);\\n    c = fqMd5HH(c, d, a, b, words[k + 15], 16, 530742520);\\n    b = fqMd5HH(b, c, d, a, words[k + 2], 23, 3299628645);\\n\\n    a = fqMd5II(a, b, c, d, words[k], 6, 4096336452);\\n    d = fqMd5II(d, a, b, c, words[k + 7], 10, 1126891415);\\n    c = fqMd5II(c, d, a, b, words[k + 14], 15, 2878612391);\\n    b = fqMd5II(b, c, d, a, words[k + 5], 21, 4237533241);\\n    a = fqMd5II(a, b, c, d, words[k + 12], 6, 1700485571);\\n    d = fqMd5II(d, a, b, c, words[k + 3], 10, 2399980690);\\n    c = fqMd5II(c, d, a, b, words[k + 10], 15, 4293915773);\\n    b = fqMd5II(b, c, d, a, words[k + 1], 21, 2240044497);\\n    a = fqMd5II(a, b, c, d, words[k + 8], 6, 1873313359);\\n    d = fqMd5II(d, a, b, c, words[k + 15], 10, 4264355552);\\n    c = fqMd5II(c, d, a, b, words[k + 6], 15, 2734768916);\\n    b = fqMd5II(b, c, d, a, words[k + 13], 21, 1309151649);\\n    a = fqMd5II(a, b, c, d, words[k + 4], 6, 4149444226);\\n    d = fqMd5II(d, a, b, c, words[k + 11], 10, 3174756917);\\n    c = fqMd5II(c, d, a, b, words[k + 2], 15, 718787259);\\n    b = fqMd5II(b, c, d, a, words[k + 9], 21, 3951481745);\\n\\n    a = fqMd5Add(a, aa);\\n    b = fqMd5Add(b, bb);\\n    c = fqMd5Add(c, cc);\\n    d = fqMd5Add(d, dd);\\n  }\\n\\n  return [\\n    a & 255, (a >>> 8) & 255, (a >>> 16) & 255, (a >>> 24) & 255,\\n    b & 255, (b >>> 8) & 255, (b >>> 16) & 255, (b >>> 24) & 255,\\n    c & 255, (c >>> 8) & 255, (c >>> 16) & 255, (c >>> 24) & 255,\\n    d & 255, (d >>> 8) & 255, (d >>> 16) & 255, (d >>> 24) & 255\\n  ];\\n}\\n\\nfunction fqMd5Hex(arr) {\\n  return fqHex(fqMd5Bytes(arr));\\n}\\n\\n// -------------------- Pure-ES5 SM3 --------------------\\n\\nfunction fqRotl32(val, shift) {\\n  var s = shift & 31;\\n  if (s === 0) return val >>> 0;\\n  return ((val << s) | (val >>> (32 - s))) >>> 0;\\n}\\n\\nfunction fqSm3P0(v) {\\n  return (v ^ fqRotl32(v, 9) ^ fqRotl32(v, 17)) >>> 0;\\n}\\n\\nfunction fqSm3P1(v) {\\n  return (v ^ fqRotl32(v, 15) ^ fqRotl32(v, 23)) >>> 0;\\n}\\n\\nfunction fqSm3(bytes) {\\n  var inputLen = bytes.length;\\n  var paddedLen = Math.ceil((inputLen + 9) / 64) * 64;\\n  var msg = new Array(paddedLen);\\n  var i;\\n  for (i = 0; i < paddedLen; i++) msg[i] = 0;\\n  for (i = 0; i < inputLen; i++) msg[i] = bytes[i] & 255;\\n  msg[inputLen] = 128;\\n\\n  var bitLo = (inputLen << 3) >>> 0;\\n  var bitHi = (inputLen >>> 29) >>> 0;\\n  msg[paddedLen - 8] = (bitHi >>> 24) & 255;\\n  msg[paddedLen - 7] = (bitHi >>> 16) & 255;\\n  msg[paddedLen - 6] = (bitHi >>> 8) & 255;\\n  msg[paddedLen - 5] = bitHi & 255;\\n  msg[paddedLen - 4] = (bitLo >>> 24) & 255;\\n  msg[paddedLen - 3] = (bitLo >>> 16) & 255;\\n  msg[paddedLen - 2] = (bitLo >>> 8) & 255;\\n  msg[paddedLen - 1] = bitLo & 255;\\n\\n  var state = [\\n    1937774191, 1226093241, 388252375, 3666478592,\\n    2842636476, 372324522, 3817729613, 2969243214\\n  ];\\n  var w = new Array(68);\\n  var w1 = new Array(64);\\n  var blockCount = paddedLen / 64;\\n\\n  for (var blk = 0; blk < blockCount; blk++) {\\n    var start = blk * 64;\\n    for (i = 0; i < 16; i++) {\\n      var off = start + i * 4;\\n      w[i] = ((msg[off] << 24) | (msg[off + 1] << 16) | (msg[off + 2] << 8) | msg[off + 3]) >>> 0;\\n    }\\n    for (i = 16; i < 68; i++) {\\n      w[i] = (fqSm3P1((w[i - 16] ^ w[i - 9] ^ fqRotl32(w[i - 3], 15)) >>> 0) ^ fqRotl32(w[i - 13], 7) ^ w[i - 6]) >>> 0;\\n    }\\n    for (i = 0; i < 64; i++) w1[i] = (w[i] ^ w[i + 4]) >>> 0;\\n\\n    var a = state[0], b = state[1], c = state[2], d = state[3];\\n    var e = state[4], f = state[5], g = state[6], h = state[7];\\n\\n    for (i = 0; i < 64; i++) {\\n      var t = i <= 15 ? 2043430169 : 2055708042;\\n      var a12 = fqRotl32(a, 12);\\n      var ss1 = fqRotl32((a12 + e + fqRotl32(t, i)) >>> 0, 7);\\n      var ss2 = (ss1 ^ a12) >>> 0;\\n      var ff = i <= 15 ? ((a ^ b ^ c) >>> 0) : (((a & b) | (a & c) | (b & c)) >>> 0);\\n      var gg = i <= 15 ? ((e ^ f ^ g) >>> 0) : (((e & f) | ((~e) & g)) >>> 0);\\n      var tt1 = (ff + d + ss2 + w1[i]) >>> 0;\\n      var tt2 = (gg + h + ss1 + w[i]) >>> 0;\\n      d = c;\\n      c = fqRotl32(b, 9);\\n      b = a;\\n      a = tt1;\\n      h = g;\\n      g = fqRotl32(f, 19);\\n      f = e;\\n      e = fqSm3P0(tt2);\\n    }\\n\\n    state[0] = (state[0] ^ a) >>> 0;\\n    state[1] = (state[1] ^ b) >>> 0;\\n    state[2] = (state[2] ^ c) >>> 0;\\n    state[3] = (state[3] ^ d) >>> 0;\\n    state[4] = (state[4] ^ e) >>> 0;\\n    state[5] = (state[5] ^ f) >>> 0;\\n    state[6] = (state[6] ^ g) >>> 0;\\n    state[7] = (state[7] ^ h) >>> 0;\\n  }\\n\\n  var out = new Array(32);\\n  for (i = 0; i < 8; i++) {\\n    var word = state[i];\\n    out[i * 4] = (word >>> 24) & 255;\\n    out[i * 4 + 1] = (word >>> 16) & 255;\\n    out[i * 4 + 2] = (word >>> 8) & 255;\\n    out[i * 4 + 3] = word & 255;\\n  }\\n  return out;\\n}\\n\\n// -------------------- Pure-ES5 64-bit Pair Arithmetic --------------------\\n\\nfunction fqReadU64LE(bytes, off) {\\n  var lo = (bytes[off] | (bytes[off + 1] << 8) | (bytes[off + 2] << 16) | (bytes[off + 3] << 24)) >>> 0;\\n  var hi = (bytes[off + 4] | (bytes[off + 5] << 8) | (bytes[off + 6] << 16) | (bytes[off + 7] << 24)) >>> 0;\\n  return [hi, lo];\\n}\\n\\nfunction fqWriteU64LE(bytes, off, u) {\\n  var hi = u[0] >>> 0;\\n  var lo = u[1] >>> 0;\\n  bytes[off] = lo & 255;\\n  bytes[off + 1] = (lo >>> 8) & 255;\\n  bytes[off + 2] = (lo >>> 16) & 255;\\n  bytes[off + 3] = (lo >>> 24) & 255;\\n  bytes[off + 4] = hi & 255;\\n  bytes[off + 5] = (hi >>> 8) & 255;\\n  bytes[off + 6] = (hi >>> 16) & 255;\\n  bytes[off + 7] = (hi >>> 24) & 255;\\n}\\n\\nfunction fqU64Xor(a, b) {\\n  return [(a[0] ^ b[0]) >>> 0, (a[1] ^ b[1]) >>> 0];\\n}\\n\\nfunction fqU64And(a, b) {\\n  return [(a[0] & b[0]) >>> 0, (a[1] & b[1]) >>> 0];\\n}\\n\\nfunction fqU64Not(a) {\\n  return [(~a[0]) >>> 0, (~a[1]) >>> 0];\\n}\\n\\nfunction fqU64Add(a, b) {\\n  var lo = (a[1] >>> 0) + (b[1] >>> 0);\\n  var carry = lo > 4294967295 ? 1 : 0;\\n  var hi = ((a[0] >>> 0) + (b[0] >>> 0) + carry) >>> 0;\\n  return [hi, lo >>> 0];\\n}\\n\\nfunction fqU64Rotl(a, n) {\\n  var s = n & 63;\\n  if (s === 0) return [a[0] >>> 0, a[1] >>> 0];\\n  if (s === 32) return [a[1] >>> 0, a[0] >>> 0];\\n  if (s < 32) {\\n    return [((a[0] << s) | (a[1] >>> (32 - s))) >>> 0, ((a[1] << s) | (a[0] >>> (32 - s))) >>> 0];\\n  }\\n  s -= 32;\\n  return [((a[1] << s) | (a[0] >>> (32 - s))) >>> 0, ((a[0] << s) | (a[1] >>> (32 - s))) >>> 0];\\n}\\n\\nfunction fqU64Rotr(a, n) {\\n  var s = n & 63;\\n  if (s === 0) return [a[0] >>> 0, a[1] >>> 0];\\n  if (s === 32) return [a[1] >>> 0, a[0] >>> 0];\\n  if (s < 32) {\\n    return [((a[0] >>> s) | (a[1] << (32 - s))) >>> 0, ((a[1] >>> s) | (a[0] << (32 - s))) >>> 0];\\n  }\\n  s -= 32;\\n  return [((a[1] >>> s) | (a[0] << (32 - s))) >>> 0, ((a[0] >>> s) | (a[1] << (32 - s))) >>> 0];\\n}\\n\\nfunction fqU64Shr(a, n) {\\n  if (n === 0) return [a[0] >>> 0, a[1] >>> 0];\\n  if (n < 32) {\\n    return [(a[0] >>> n) >>> 0, ((a[1] >>> n) | (a[0] << (32 - n))) >>> 0];\\n  }\\n  if (n === 32) return [0, a[0] >>> 0];\\n  return [0, (a[0] >>> (n - 32)) >>> 0];\\n}\\n\\n// -------------------- Pure-ES5 SHA-512 (FIPS 180-4) --------------------\\n\\nvar FQ_SHA512_K = [\\n  [0x428a2f98, 0xd728ae22], [0x71374491, 0x23ef65cd], [0xb5c0fbcf, 0xec4d3b2f], [0xe9b5dba5, 0x8189dbbc],\\n  [0x3956c25b, 0xf348b538], [0x59f111f1, 0xb605d019], [0x923f82a4, 0xaf194f9b], [0xab1c5ed5, 0xda6d8118],\\n  [0xd807aa98, 0xa3030242], [0x12835b01, 0x45706fbe], [0x243185be, 0x4ee4b28c], [0x550c7dc3, 0xd5ffb4e2],\\n  [0x72be5d74, 0xf27b896f], [0x80deb1fe, 0x3b1696b1], [0x9bdc06a7, 0x25c71235], [0xc19bf174, 0xcf692694],\\n  [0xe49b69c1, 0x9ef14ad2], [0xefbe4786, 0x384f25e3], [0x0fc19dc6, 0x8b8cd5b5], [0x240ca1cc, 0x77ac9c65],\\n  [0x2de92c6f, 0x592b0275], [0x4a7484aa, 0x6ea6e483], [0x5cb0a9dc, 0xbd41fbd4], [0x76f988da, 0x831153b5],\\n  [0x983e5152, 0xee66dfab], [0xa831c66d, 0x2db43210], [0xb00327c8, 0x98fb213f], [0xbf597fc7, 0xbeef0ee4],\\n  [0xc6e00bf3, 0x3da88fc2], [0xd5a79147, 0x930aa725], [0x06ca6351, 0xe003826f], [0x14292967, 0x0a0e6e70],\\n  [0x27b70a85, 0x46d22ffc], [0x2e1b2138, 0x5c26c926], [0x4d2c6dfc, 0x5ac42aed], [0x53380d13, 0x9d95b3df],\\n  [0x650a7354, 0x8baf63de], [0x766a0abb, 0x3c77b2a8], [0x81c2c92e, 0x47edaee6], [0x92722c85, 0x1482353b],\\n  [0xa2bfe8a1, 0x4cf10364], [0xa81a664b, 0xbc423001], [0xc24b8b70, 0xd0f89791], [0xc76c51a3, 0x0654be30],\\n  [0xd192e819, 0xd6ef5218], [0xd6990624, 0x5565a910], [0xf40e3585, 0x5771202a], [0x106aa070, 0x32bbd1b8],\\n  [0x19a4c116, 0xb8d2d0c8], [0x1e376c08, 0x5141ab53], [0x2748774c, 0xdf8eeb99], [0x34b0bcb5, 0xe19b48a8],\\n  [0x391c0cb3, 0xc5c95a63], [0x4ed8aa4a, 0xe3418acb], [0x5b9cca4f, 0x7763e373], [0x682e6ff3, 0xd6b2b8a3],\\n  [0x748f82ee, 0x5defb2fc], [0x78a5636f, 0x43172f60], [0x84c87814, 0xa1f0ab72], [0x8cc70208, 0x1a6439ec],\\n  [0x90befffa, 0x23631e28], [0xa4506ceb, 0xde82bde9], [0xbef9a3f7, 0xb2c67915], [0xc67178f2, 0xe372532b],\\n  [0xca273ece, 0xea26619c], [0xd186b8c7, 0x21c0c207], [0xeada7dd6, 0xcde0eb1e], [0xf57d4f7f, 0xee6ed178],\\n  [0x06f067aa, 0x72176fba], [0x0a637dc5, 0xa2c898a6], [0x113f9804, 0xbef90dae], [0x1b710b35, 0x131c471b],\\n  [0x28db77f5, 0x23047d84], [0x32caab7b, 0x40c72493], [0x3c9ebe0a, 0x15c9bebc], [0x431d67c4, 0x9c100d4c],\\n  [0x4cc5d4be, 0xcb3e42b6], [0x597f299c, 0xfc657e2a], [0x5fcb6fab, 0x3ad6faec], [0x6c44198c, 0x4a475817]\\n];\\n\\nfunction fqSha512Bytes(bytes) {\\n  var len = bytes.length;\\n  var paddedLen = Math.ceil((len + 17) / 128) * 128;\\n  var msg = new Array(paddedLen);\\n  var i;\\n  for (i = 0; i < paddedLen; i++) msg[i] = 0;\\n  for (i = 0; i < len; i++) msg[i] = bytes[i] & 255;\\n  msg[len] = 128;\\n\\n  var bitLo = (len << 3) >>> 0;\\n  var bitHi = (len >>> 29) >>> 0;\\n  msg[paddedLen - 8] = (bitHi >>> 24) & 255;\\n  msg[paddedLen - 7] = (bitHi >>> 16) & 255;\\n  msg[paddedLen - 6] = (bitHi >>> 8) & 255;\\n  msg[paddedLen - 5] = bitHi & 255;\\n  msg[paddedLen - 4] = (bitLo >>> 24) & 255;\\n  msg[paddedLen - 3] = (bitLo >>> 16) & 255;\\n  msg[paddedLen - 2] = (bitLo >>> 8) & 255;\\n  msg[paddedLen - 1] = bitLo & 255;\\n\\n  var H = [\\n    [0x6a09e667, 0xf3bcc908], [0xbb67ae85, 0x84caa73b],\\n    [0x3c6ef372, 0xfe94f82b], [0xa54ff53a, 0x5f1d36f1],\\n    [0x510e527f, 0xade682d1], [0x9b05688c, 0x2b3e6c1f],\\n    [0x1f83d9ab, 0xfb41bd6b], [0x5be0cd19, 0x137e2179]\\n  ];\\n  var W = new Array(80);\\n\\n  for (var blk = 0; blk < paddedLen; blk += 128) {\\n    for (i = 0; i < 16; i++) {\\n      var off = blk + i * 8;\\n      var hi = ((msg[off] << 24) | (msg[off + 1] << 16) | (msg[off + 2] << 8) | msg[off + 3]) >>> 0;\\n      var lo = ((msg[off + 4] << 24) | (msg[off + 5] << 16) | (msg[off + 6] << 8) | msg[off + 7]) >>> 0;\\n      W[i] = [hi, lo];\\n    }\\n    for (i = 16; i < 80; i++) {\\n      var w15 = W[i - 15];\\n      var s0 = fqU64Xor(fqU64Xor(fqU64Rotr(w15, 1), fqU64Rotr(w15, 8)), fqU64Shr(w15, 7));\\n      var w2 = W[i - 2];\\n      var s1 = fqU64Xor(fqU64Xor(fqU64Rotr(w2, 19), fqU64Rotr(w2, 61)), fqU64Shr(w2, 6));\\n      W[i] = fqU64Add(fqU64Add(W[i - 16], s0), fqU64Add(W[i - 7], s1));\\n    }\\n\\n    var a = H[0], b = H[1], c = H[2], d = H[3];\\n    var e = H[4], f = H[5], g = H[6], h = H[7];\\n\\n    for (i = 0; i < 80; i++) {\\n      var S1 = fqU64Xor(fqU64Xor(fqU64Rotr(e, 14), fqU64Rotr(e, 18)), fqU64Rotr(e, 41));\\n      var ch = fqU64Xor(fqU64And(e, f), fqU64And(fqU64Not(e), g));\\n      var t1 = fqU64Add(fqU64Add(fqU64Add(h, S1), fqU64Add(ch, FQ_SHA512_K[i])), W[i]);\\n      var S0 = fqU64Xor(fqU64Xor(fqU64Rotr(a, 28), fqU64Rotr(a, 34)), fqU64Rotr(a, 39));\\n      var maj = fqU64Xor(fqU64Xor(fqU64And(a, b), fqU64And(a, c)), fqU64And(b, c));\\n      var t2 = fqU64Add(S0, maj);\\n      h = g;\\n      g = f;\\n      f = e;\\n      e = fqU64Add(d, t1);\\n      d = c;\\n      c = b;\\n      b = a;\\n      a = fqU64Add(t1, t2);\\n    }\\n\\n    H[0] = fqU64Add(H[0], a);\\n    H[1] = fqU64Add(H[1], b);\\n    H[2] = fqU64Add(H[2], c);\\n    H[3] = fqU64Add(H[3], d);\\n    H[4] = fqU64Add(H[4], e);\\n    H[5] = fqU64Add(H[5], f);\\n    H[6] = fqU64Add(H[6], g);\\n    H[7] = fqU64Add(H[7], h);\\n  }\\n\\n  var out = new Array(64);\\n  for (i = 0; i < 8; i++) {\\n    var hi2 = H[i][0];\\n    var lo2 = H[i][1];\\n    out[i * 8] = (hi2 >>> 24) & 255;\\n    out[i * 8 + 1] = (hi2 >>> 16) & 255;\\n    out[i * 8 + 2] = (hi2 >>> 8) & 255;\\n    out[i * 8 + 3] = hi2 & 255;\\n    out[i * 8 + 4] = (lo2 >>> 24) & 255;\\n    out[i * 8 + 5] = (lo2 >>> 16) & 255;\\n    out[i * 8 + 6] = (lo2 >>> 8) & 255;\\n    out[i * 8 + 7] = lo2 & 255;\\n  }\\n  return out;\\n}\\n\\n// -------------------- Pure-ES5 AES-128-CBC (FIPS 197) --------------------\\n\\nvar FQ_AES_SBOX = [\\n  0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,\\n  0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,\\n  0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,\\n  0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,\\n  0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,\\n  0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,\\n  0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,\\n  0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,\\n  0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,\\n  0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,\\n  0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,\\n  0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,\\n  0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,\\n  0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,\\n  0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,\\n  0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16\\n];\\n\\nvar FQ_AES_INV_SBOX = (function() {\\n  var inv = new Array(256);\\n  for (var i = 0; i < 256; i++) inv[FQ_AES_SBOX[i]] = i;\\n  return inv;\\n})();\\n\\nvar FQ_AES_RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];\\n\\nfunction fqAesXtime(x) {\\n  return ((x << 1) ^ ((x & 128) ? 0x1b : 0)) & 255;\\n}\\n\\nfunction fqAesMul(a, b) {\\n  var p = 0;\\n  var aa = a & 255;\\n  var bb = b & 255;\\n  for (var i = 0; i < 8; i++) {\\n    if (bb & 1) p ^= aa;\\n    aa = fqAesXtime(aa);\\n    bb >>>= 1;\\n  }\\n  return p & 255;\\n}\\n\\nfunction fqAesExpandKey128(key16) {\\n  if (!key16 || key16.length !== 16) {\\n    throw new Error(\\\"AES-128 密钥长度必须为 16 字节 (实际=\\\" + (key16 ? key16.length : 0) + \\\")\\\");\\n  }\\n  var w = new Array(176);\\n  var i;\\n  for (i = 0; i < 16; i++) w[i] = key16[i] & 255;\\n  var rconIdx = 0;\\n  for (i = 16; i < 176; i += 4) {\\n    var t0 = w[i - 4], t1 = w[i - 3], t2 = w[i - 2], t3 = w[i - 1];\\n    if ((i & 15) === 0) {\\n      var tmp = t0;\\n      t0 = FQ_AES_SBOX[t1] ^ FQ_AES_RCON[rconIdx++];\\n      t1 = FQ_AES_SBOX[t2];\\n      t2 = FQ_AES_SBOX[t3];\\n      t3 = FQ_AES_SBOX[tmp];\\n    }\\n    w[i] = (w[i - 16] ^ t0) & 255;\\n    w[i + 1] = (w[i - 15] ^ t1) & 255;\\n    w[i + 2] = (w[i - 14] ^ t2) & 255;\\n    w[i + 3] = (w[i - 13] ^ t3) & 255;\\n  }\\n  return w;\\n}\\n\\nfunction fqAesEncryptBlock(block, rk) {\\n  var s = new Array(16);\\n  var i, r, c, t;\\n  for (i = 0; i < 16; i++) s[i] = (block[i] ^ rk[i]) & 255;\\n\\n  for (r = 1; r <= 10; r++) {\\n    for (i = 0; i < 16; i++) s[i] = FQ_AES_SBOX[s[i]];\\n\\n    t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;\\n    t = s[2]; s[2] = s[10]; s[10] = t; t = s[6]; s[6] = s[14]; s[14] = t;\\n    t = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = s[3]; s[3] = t;\\n\\n    if (r < 10) {\\n      for (c = 0; c < 16; c += 4) {\\n        var a0 = s[c], a1 = s[c + 1], a2 = s[c + 2], a3 = s[c + 3];\\n        var xr = a0 ^ a1 ^ a2 ^ a3;\\n        s[c] = (a0 ^ xr ^ fqAesXtime(a0 ^ a1)) & 255;\\n        s[c + 1] = (a1 ^ xr ^ fqAesXtime(a1 ^ a2)) & 255;\\n        s[c + 2] = (a2 ^ xr ^ fqAesXtime(a2 ^ a3)) & 255;\\n        s[c + 3] = (a3 ^ xr ^ fqAesXtime(a3 ^ a0)) & 255;\\n      }\\n    }\\n\\n    var base = r * 16;\\n    for (i = 0; i < 16; i++) s[i] = (s[i] ^ rk[base + i]) & 255;\\n  }\\n  return s;\\n}\\n\\nfunction fqAesDecryptBlock(block, rk) {\\n  var s = new Array(16);\\n  var i, r, c, t;\\n  for (i = 0; i < 16; i++) s[i] = (block[i] ^ rk[160 + i]) & 255;\\n\\n  for (r = 9; r >= 0; r--) {\\n    t = s[13]; s[13] = s[9]; s[9] = s[5]; s[5] = s[1]; s[1] = t;\\n    t = s[2]; s[2] = s[10]; s[10] = t; t = s[6]; s[6] = s[14]; s[14] = t;\\n    t = s[3]; s[3] = s[7]; s[7] = s[11]; s[11] = s[15]; s[15] = t;\\n\\n    for (i = 0; i < 16; i++) s[i] = FQ_AES_INV_SBOX[s[i]];\\n\\n    var base = r * 16;\\n    for (i = 0; i < 16; i++) s[i] = (s[i] ^ rk[base + i]) & 255;\\n\\n    if (r > 0) {\\n      for (c = 0; c < 16; c += 4) {\\n        var a0 = s[c], a1 = s[c + 1], a2 = s[c + 2], a3 = s[c + 3];\\n        s[c] = (fqAesMul(a0, 14) ^ fqAesMul(a1, 11) ^ fqAesMul(a2, 13) ^ fqAesMul(a3, 9)) & 255;\\n        s[c + 1] = (fqAesMul(a0, 9) ^ fqAesMul(a1, 14) ^ fqAesMul(a2, 11) ^ fqAesMul(a3, 13)) & 255;\\n        s[c + 2] = (fqAesMul(a0, 13) ^ fqAesMul(a1, 9) ^ fqAesMul(a2, 14) ^ fqAesMul(a3, 11)) & 255;\\n        s[c + 3] = (fqAesMul(a0, 11) ^ fqAesMul(a1, 13) ^ fqAesMul(a2, 9) ^ fqAesMul(a3, 14)) & 255;\\n      }\\n    }\\n  }\\n  return s;\\n}\\n\\nfunction fqAesCbcEncrypt(keyArr, ivArr, plainArr) {\\n  var rk = fqAesExpandKey128(keyArr);\\n  var padded = fqPkcs7Pad(plainArr, 16);\\n  var out = new Array(padded.length);\\n  var prev = fqSlice(ivArr, 0, 16);\\n  var blk = new Array(16);\\n  var off, i;\\n  for (off = 0; off < padded.length; off += 16) {\\n    for (i = 0; i < 16; i++) blk[i] = (padded[off + i] ^ prev[i]) & 255;\\n    var enc = fqAesEncryptBlock(blk, rk);\\n    for (i = 0; i < 16; i++) {\\n      out[off + i] = enc[i];\\n      prev[i] = enc[i];\\n    }\\n  }\\n  return out;\\n}\\n\\nfunction fqAesCbcDecrypt(keyArr, ivArr, cipherArr) {\\n  if (!cipherArr || cipherArr.length === 0 || (cipherArr.length % 16) !== 0) {\\n    throw new Error(\\\"AES-CBC 密文长度非法 (\\\" + (cipherArr ? cipherArr.length : 0) + \\\")\\\");\\n  }\\n  var rk = fqAesExpandKey128(keyArr);\\n  var out = new Array(cipherArr.length);\\n  var prev = fqSlice(ivArr, 0, 16);\\n  var blk = new Array(16);\\n  var off, i;\\n  for (off = 0; off < cipherArr.length; off += 16) {\\n    for (i = 0; i < 16; i++) blk[i] = cipherArr[off + i] & 255;\\n    var dec = fqAesDecryptBlock(blk, rk);\\n    for (i = 0; i < 16; i++) {\\n      out[off + i] = (dec[i] ^ prev[i]) & 255;\\n      prev[i] = blk[i];\\n    }\\n  }\\n  var pad = out[out.length - 1];\\n  if (pad < 1 || pad > 16 || pad > out.length) {\\n    throw new Error(\\\"AES-CBC 解密填充校验失败 (pad=\\\" + pad + \\\")，密钥可能已过期\\\");\\n  }\\n  for (i = out.length - pad; i < out.length; i++) {\\n    if (out[i] !== pad) {\\n      throw new Error(\\\"AES-CBC 解密填充字节不匹配，密钥可能已过期\\\");\\n    }\\n  }\\n  return fqSlice(out, 0, out.length - pad);\\n}\\n\\n// -------------------- Pure-ES5 Gzip & Gunzip (RFC 1951 / 1952) --------------------\\n\\nvar FQ_CRC32_TABLE = (function() {\\n  var table = new Array(256);\\n  for (var i = 0; i < 256; i++) {\\n    var c = i;\\n    for (var j = 0; j < 8; j++) {\\n      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);\\n    }\\n    table[i] = c >>> 0;\\n  }\\n  return table;\\n})();\\n\\nfunction fqCrc32(bytes) {\\n  var crc = 0xffffffff;\\n  for (var i = 0; i < bytes.length; i++) {\\n    crc = FQ_CRC32_TABLE[(crc ^ (bytes[i] & 255)) & 255] ^ (crc >>> 8);\\n  }\\n  return (crc ^ 0xffffffff) >>> 0;\\n}\\n\\nvar FQ_LEN_BASE = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];\\nvar FQ_LEN_EXTRA = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];\\nvar FQ_DIST_BASE = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];\\nvar FQ_DIST_EXTRA = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];\\nvar FQ_CL_ORDER = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];\\n\\nfunction fqBuildHuffTree(lengths) {\\n  var counts = fqZeros(16);\\n  var maxLen = 0;\\n  var i, l;\\n  for (i = 0; i < lengths.length; i++) {\\n    l = lengths[i];\\n    if (l > 0) {\\n      counts[l]++;\\n      if (l > maxLen) maxLen = l;\\n    }\\n  }\\n  var offsets = fqZeros(16);\\n  var total = 0;\\n  for (l = 1; l <= 15; l++) {\\n    offsets[l] = total;\\n    total += counts[l];\\n  }\\n  var symbols = fqZeros(total);\\n  for (var sym = 0; sym < lengths.length; sym++) {\\n    l = lengths[sym];\\n    if (l > 0) symbols[offsets[l]++] = sym;\\n  }\\n  return { counts: counts, symbols: symbols, maxLen: maxLen };\\n}\\n\\nvar FQ_FIXED_LIT_TREE = (function() {\\n  var lens = fqZeros(288);\\n  var i;\\n  for (i = 0; i <= 143; i++) lens[i] = 8;\\n  for (i = 144; i <= 255; i++) lens[i] = 9;\\n  for (i = 256; i <= 279; i++) lens[i] = 7;\\n  for (i = 280; i <= 287; i++) lens[i] = 8;\\n  return fqBuildHuffTree(lens);\\n})();\\n\\nvar FQ_FIXED_DIST_TREE = (function() {\\n  var lens = new Array(32);\\n  for (var i = 0; i < 32; i++) lens[i] = 5;\\n  return fqBuildHuffTree(lens);\\n})();\\n\\nfunction fqGzip(bytes) {\\n  var lenTotal = bytes.length;\\n  var blockCount = Math.max(1, Math.ceil(lenTotal / 65535));\\n  var out = new Array(10 + lenTotal + blockCount * 5 + 8);\\n  var i;\\n  for (i = 0; i < 10; i++) out[i] = 0;\\n  out[0] = 0x1f;\\n  out[1] = 0x8b;\\n  out[2] = 0x08;\\n  out[9] = 0xff;\\n\\n  var outPos = 10;\\n  var inPos = 0;\\n  for (var b = 0; b < blockCount; b++) {\\n    var len = Math.min(65535, lenTotal - inPos);\\n    var isFinal = b === blockCount - 1 ? 1 : 0;\\n    var nlen = (~len) & 0xffff;\\n    out[outPos++] = isFinal;\\n    out[outPos++] = len & 255;\\n    out[outPos++] = (len >>> 8) & 255;\\n    out[outPos++] = nlen & 255;\\n    out[outPos++] = (nlen >>> 8) & 255;\\n    for (i = 0; i < len; i++) out[outPos++] = bytes[inPos++] & 255;\\n  }\\n\\n  var checksum = fqCrc32(bytes);\\n  var isize = lenTotal >>> 0;\\n  out[outPos++] = checksum & 255;\\n  out[outPos++] = (checksum >>> 8) & 255;\\n  out[outPos++] = (checksum >>> 16) & 255;\\n  out[outPos++] = (checksum >>> 24) & 255;\\n  out[outPos++] = isize & 255;\\n  out[outPos++] = (isize >>> 8) & 255;\\n  out[outPos++] = (isize >>> 16) & 255;\\n  out[outPos++] = (isize >>> 24) & 255;\\n  return out;\\n}\\n\\nfunction fqGunzip(bytes) {\\n  if (!bytes || bytes.length < 18 || bytes[0] !== 0x1f || bytes[1] !== 0x8b || bytes[2] !== 0x08) {\\n    throw new Error(\\\"无效的 Gzip 头部\\\");\\n  }\\n  var flg = bytes[3];\\n  var pos = 10;\\n  if (flg & 0x04) {\\n    var xlen = bytes[pos] | (bytes[pos + 1] << 8);\\n    pos += 2 + xlen;\\n  }\\n  if (flg & 0x08) {\\n    while (pos < bytes.length && bytes[pos++] !== 0) {}\\n  }\\n  if (flg & 0x10) {\\n    while (pos < bytes.length && bytes[pos++] !== 0) {}\\n  }\\n  if (flg & 0x02) pos += 2;\\n\\n  var bitBuf = 0;\\n  var bitLen = 0;\\n\\n  function readBits(n) {\\n    while (bitLen < n) {\\n      if (pos >= bytes.length) throw new Error(\\\"Gzip 数据流提前结束\\\");\\n      bitBuf |= (bytes[pos++] & 255) << bitLen;\\n      bitLen += 8;\\n    }\\n    var val = bitBuf & ((1 << n) - 1);\\n    bitBuf >>>= n;\\n    bitLen -= n;\\n    return val;\\n  }\\n\\n  function decodeSym(tree) {\\n    var code = 0;\\n    var first = 0;\\n    var index = 0;\\n    for (var l = 1; l <= tree.maxLen; l++) {\\n      code |= readBits(1);\\n      var count = tree.counts[l];\\n      if (code - count < first) return tree.symbols[index + (code - first)];\\n      index += count;\\n      first = (first + count) << 1;\\n      code <<= 1;\\n    }\\n    throw new Error(\\\"Gzip Huffman 码无效\\\");\\n  }\\n\\n  var out = [];\\n  var bfinal = 0;\\n  while (!bfinal) {\\n    bfinal = readBits(1);\\n    var btype = readBits(2);\\n    if (btype === 0) {\\n      bitBuf = 0;\\n      bitLen = 0;\\n      if (pos + 4 > bytes.length) throw new Error(\\\"Gzip 块头截断\\\");\\n      var len = bytes[pos] | (bytes[pos + 1] << 8);\\n      var nlen = bytes[pos + 2] | (bytes[pos + 3] << 8);\\n      pos += 4;\\n      if ((len ^ 0xffff) !== nlen) throw new Error(\\\"Gzip 块长度校验失败\\\");\\n      for (var si = 0; si < len; si++) out.push(bytes[pos++] & 255);\\n      continue;\\n    }\\n    var litTree, distTree;\\n    if (btype === 1) {\\n      litTree = FQ_FIXED_LIT_TREE;\\n      distTree = FQ_FIXED_DIST_TREE;\\n    } else if (btype === 2) {\\n      var hlit = readBits(5) + 257;\\n      var hdist = readBits(5) + 1;\\n      var hclen = readBits(4) + 4;\\n      var clLens = fqZeros(19);\\n      for (var ci = 0; ci < hclen; ci++) clLens[FQ_CL_ORDER[ci]] = readBits(3);\\n      var clTree = fqBuildHuffTree(clLens);\\n      var totalCodes = hlit + hdist;\\n      var allLens = fqZeros(totalCodes);\\n      var idx = 0;\\n      while (idx < totalCodes) {\\n        var sym = decodeSym(clTree);\\n        if (sym < 16) {\\n          allLens[idx++] = sym;\\n        } else if (sym === 16) {\\n          var rep = readBits(2) + 3;\\n          var prev = allLens[idx - 1];\\n          for (var r1 = 0; r1 < rep && idx < totalCodes; r1++) allLens[idx++] = prev;\\n        } else if (sym === 17) {\\n          idx += readBits(3) + 3;\\n        } else if (sym === 18) {\\n          idx += readBits(7) + 11;\\n        } else {\\n          throw new Error(\\\"Gzip 码长符号无效\\\");\\n        }\\n      }\\n      litTree = fqBuildHuffTree(fqSlice(allLens, 0, hlit));\\n      distTree = fqBuildHuffTree(fqSlice(allLens, hlit, totalCodes));\\n    } else {\\n      throw new Error(\\\"Gzip 块类型无效: \\\" + btype);\\n    }\\n\\n    for (;;) {\\n      var sym2 = decodeSym(litTree);\\n      if (sym2 < 256) {\\n        out.push(sym2);\\n      } else if (sym2 === 256) {\\n        break;\\n      } else {\\n        var lenIdx = sym2 - 257;\\n        var matchLen = FQ_LEN_BASE[lenIdx] + (FQ_LEN_EXTRA[lenIdx] ? readBits(FQ_LEN_EXTRA[lenIdx]) : 0);\\n        var distSym = decodeSym(distTree);\\n        var dist = FQ_DIST_BASE[distSym] + (FQ_DIST_EXTRA[distSym] ? readBits(FQ_DIST_EXTRA[distSym]) : 0);\\n        if (dist > out.length) throw new Error(\\\"Gzip 回溯距离越界\\\");\\n        for (var mk = 0; mk < matchLen; mk++) {\\n          out.push(out[out.length - dist]);\\n        }\\n      }\\n    }\\n  }\\n  return out;\\n}\\n\\n// -------------------- Pure-ES5 Simon-128/256 (x-argus) --------------------\\n\\nvar FQ_Z4_HI = 0x3dc94c3a;\\nvar FQ_Z4_LO = 0x046d678b;\\n\\nfunction fqGetZ4Bit(pos) {\\n  if (pos < 32) return (FQ_Z4_LO >>> pos) & 1;\\n  return (FQ_Z4_HI >>> (pos - 32)) & 1;\\n}\\n\\nfunction fqSimonKeyExpansion(key4) {\\n  var k = [key4[0], key4[1], key4[2], key4[3]];\\n  for (var i = 4; i < 72; i++) {\\n    var tmp = fqU64Rotr(k[i - 1], 3);\\n    tmp = fqU64Xor(tmp, k[i - 3]);\\n    tmp = fqU64Xor(tmp, fqU64Rotr(tmp, 1));\\n    var zbit = fqGetZ4Bit((i - 4) % 62);\\n    var next = fqU64Xor(fqU64Xor(fqU64Not(k[i - 4]), tmp), [0, (zbit ^ 3) >>> 0]);\\n    k.push(next);\\n  }\\n  return k;\\n}\\n\\nfunction fqSimonEncryptBlock(pt0, pt1, ks) {\\n  var x = pt0;\\n  var y = pt1;\\n  for (var i = 0; i < 72; i++) {\\n    var tmp = y;\\n    var f = fqU64And(fqU64Rotl(y, 1), fqU64Rotl(y, 8));\\n    y = fqU64Xor(fqU64Xor(fqU64Xor(x, f), fqU64Rotl(y, 2)), ks[i]);\\n    x = tmp;\\n  }\\n  return [x, y];\\n}\\n\\n// -------------------- Pure-ES5 ProtobufWriter --------------------\\n\\nfunction FqPbWriter() {\\n  this.buf = [];\\n}\\n\\nFqPbWriter.prototype.writeVarint = function(value) {\\n  var v = value >>> 0;\\n  while (v >= 128) {\\n    this.buf.push((v & 127) | 128);\\n    v = v >>> 7;\\n  }\\n  this.buf.push(v & 127);\\n  return this;\\n};\\n\\nFqPbWriter.prototype.writeKey = function(fieldNum, wireType) {\\n  return this.writeVarint((fieldNum << 3) | wireType);\\n};\\n\\nFqPbWriter.prototype.varint = function(fieldNum, value) {\\n  return this.writeKey(fieldNum, 0).writeVarint(value);\\n};\\n\\nFqPbWriter.prototype.writeVarint64Pair = function(hi, lo) {\\n  var h = hi >>> 0;\\n  var l = lo >>> 0;\\n  while (h > 0 || l >= 128) {\\n    this.buf.push((l & 127) | 128);\\n    l = ((l >>> 7) | (h << 25)) >>> 0;\\n    h = h >>> 7;\\n  }\\n  this.buf.push(l & 127);\\n  return this;\\n};\\n\\nFqPbWriter.prototype.sint64 = function(fieldNum, value) {\\n  var zHi, zLo;\\n  if (value >= 0) {\\n    var lo = (value % 4294967296) >>> 0;\\n    var hi = Math.floor(value / 4294967296) >>> 0;\\n    zHi = ((hi << 1) | (lo >>> 31)) >>> 0;\\n    zLo = (lo << 1) >>> 0;\\n  } else {\\n    var abs = -value;\\n    var aLo = (abs % 4294967296) >>> 0;\\n    var aHi = Math.floor(abs / 4294967296) >>> 0;\\n    zHi = ((aHi << 1) | (aLo >>> 31)) >>> 0;\\n    zLo = (aLo << 1) >>> 0;\\n    if (zLo === 0) {\\n      zHi = (zHi - 1) >>> 0;\\n      zLo = 4294967295;\\n    } else {\\n      zLo = (zLo - 1) >>> 0;\\n    }\\n  }\\n  return this.writeKey(fieldNum, 0).writeVarint64Pair(zHi, zLo);\\n};\\n\\nFqPbWriter.prototype.fixed32 = function(fieldNum, value) {\\n  this.writeKey(fieldNum, 5);\\n  var v = value >>> 0;\\n  this.buf.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255);\\n  return this;\\n};\\n\\nFqPbWriter.prototype.bytes = function(fieldNum, data, skipEmpty) {\\n  if (skipEmpty && (!data || data.length === 0)) return this;\\n  this.writeKey(fieldNum, 2).writeVarint(data.length);\\n  for (var i = 0; i < data.length; i++) this.buf.push(data[i] & 255);\\n  return this;\\n};\\n\\nFqPbWriter.prototype.str = function(fieldNum, value, skipEmpty) {\\n  return this.bytes(fieldNum, fqUtf8ToBytes(value), skipEmpty);\\n};\\n\\nFqPbWriter.prototype.msg = function(fieldNum, fn) {\\n  var sub = new FqPbWriter();\\n  fn(sub);\\n  return this.bytes(fieldNum, sub.buf);\\n};\\n\\n// -------------------- Query & Signing (x-argus, x-ladon) --------------------\\n\\nfunction fqGetQueryParam(rawQuery, name) {\\n  var parts = String(rawQuery || \\\"\\\").split(\\\"&\\\");\\n  var prefix = name + \\\"=\\\";\\n  for (var i = 0; i < parts.length; i++) {\\n    if (parts[i].indexOf(prefix) === 0) {\\n      try {\\n        return decodeURIComponent(parts[i].substring(prefix.length).replace(/\\\\+/g, \\\" \\\"));\\n      } catch (e) {\\n        return parts[i].substring(prefix.length);\\n      }\\n    }\\n  }\\n  return \\\"\\\";\\n}\\n\\nfunction fqBuildQuery(params) {\\n  var pairs = [];\\n  for (var k in params) {\\n    if (Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null) {\\n      pairs.push(encodeURIComponent(k) + \\\"=\\\" + encodeURIComponent(String(params[k])).replace(/%20/g, \\\"+\\\"));\\n    }\\n  }\\n  return pairs.join(\\\"&\\\");\\n}\\n\\nfunction fqDecodeStub(xssStub) {\\n  var out = fqZeros(16);\\n  if (xssStub && xssStub.length >= 32) {\\n    for (var i = 0; i < 16; i++) out[i] = parseInt(xssStub.substr(i * 2, 2), 16) & 255;\\n  }\\n  return out;\\n}\\n\\nfunction fqGetArgus(rawQuery, xssStub, timestamp, overrideRand) {\\n  var signKey = fqUnhex(FQ_SIGN_KEY_HEX);\\n  var deviceId = fqGetQueryParam(rawQuery, \\\"device_id\\\");\\n  var versionName = fqGetQueryParam(rawQuery, \\\"version_name\\\");\\n  var bodyHash = fqSlice(fqSm3(!xssStub ? fqZeros(16) : fqDecodeStub(xssStub)), 0, 6);\\n  var queryHash = fqSlice(fqSm3(!rawQuery ? fqZeros(16) : fqUtf8ToBytes(rawQuery)), 0, 6);\\n  var rand = overrideRand !== undefined ? overrideRand : fqRandomInt(2147483647);\\n\\n  var pb = new FqPbWriter()\\n    .varint(1, 538970409 * 2)\\n    .varint(2, 2)\\n    .varint(3, rand)\\n    .str(4, FQ_AID)\\n    .str(5, deviceId)\\n    .str(6, FQ_LICENSE_ID)\\n    .str(7, versionName)\\n    .str(8, FQ_SDK_VERSION)\\n    .varint(9, FQ_SDK_VERSION_INT)\\n    .bytes(10, fqZeros(8))\\n    .varint(11, 0)\\n    .varint(12, timestamp * 2)\\n    .bytes(13, bodyHash)\\n    .bytes(14, queryHash)\\n    .msg(15, function(sub) {\\n      sub.varint(1, 1).varint(2, 1).varint(3, 1).varint(7, 3348294860);\\n    })\\n    .str(16, \\\"\\\")\\n    .str(20, \\\"none\\\")\\n    .varint(21, FQ_CALL_TYPE)\\n    .msg(23, function(sub) {\\n      sub.str(1, \\\"NX551J\\\").varint(2, 8196).varint(4, 2162219008);\\n    })\\n    .varint(25, 2)\\n    .buf;\\n\\n  var paddedPb = fqPkcs7Pad(pb, 16);\\n  var sm3Out = fqSm3(fqConcat([signKey, FQ_LOW_RAND, FQ_HIGH_RAND, signKey]));\\n  var simonKey = [\\n    fqReadU64LE(sm3Out, 0),\\n    fqReadU64LE(sm3Out, 8),\\n    fqReadU64LE(sm3Out, 16),\\n    fqReadU64LE(sm3Out, 24)\\n  ];\\n  var ks = fqSimonKeyExpansion(simonKey);\\n\\n  var encrypted = new Array(paddedPb.length);\\n  for (var off = 0; off < paddedPb.length; off += 16) {\\n    var blk = fqSimonEncryptBlock(fqReadU64LE(paddedPb, off), fqReadU64LE(paddedPb, off + 8), ks);\\n    fqWriteU64LE(encrypted, off, blk[0]);\\n    fqWriteU64LE(encrypted, off + 8, blk[1]);\\n  }\\n\\n  var data = fqConcat([FQ_XOR_PREFIX, encrypted]);\\n  for (var i = FQ_XOR_PREFIX.length; i < data.length; i++) {\\n    data[i] = (data[i] ^ data[i % 8]) & 255;\\n  }\\n  data.reverse();\\n\\n  var plaintext = fqConcat([FQ_ARGUS_HDR, data, FQ_HIGH_RAND]);\\n  var aesKey = fqMd5Bytes(fqSlice(signKey, 0, 16));\\n  var iv = fqMd5Bytes(fqSlice(signKey, 16, 32));\\n  var ciphertext = fqAesCbcEncrypt(aesKey, iv, plaintext);\\n  return fqB64Encode(fqConcat([FQ_LOW_RAND, ciphertext]));\\n}\\n\\n// -------------------- Pure-ES5 Speck-128/256 (x-ladon) --------------------\\n\\nfunction fqSpeckKeySchedule(key32) {\\n  var ks = [fqReadU64LE(key32, 0)];\\n  var ls = [fqReadU64LE(key32, 8), fqReadU64LE(key32, 16), fqReadU64LE(key32, 24)];\\n  for (var x = 0; x < 33; x++) {\\n    var rsX = fqU64Rotr(ls[x], 8);\\n    var addSxy = fqU64Add(rsX, ks[x]);\\n    var newX = fqU64Xor([0, x >>> 0], addSxy);\\n    var lsY = fqU64Rotl(ks[x], 3);\\n    ls.push(newX);\\n    ks.push(fqU64Xor(newX, lsY));\\n  }\\n  return ks;\\n}\\n\\nfunction fqSpeckEncrypt(key32, plainArr) {\\n  var padded = fqPkcs7Pad(plainArr, 16);\\n  var ks = fqSpeckKeySchedule(key32);\\n  var out = new Array(padded.length);\\n  for (var off = 0; off < padded.length; off += 16) {\\n    var y = fqReadU64LE(padded, off);\\n    var x = fqReadU64LE(padded, off + 8);\\n    for (var r = 0; r < ks.length; r++) {\\n      var rsX = fqU64Rotr(x, 8);\\n      var addSxy = fqU64Add(rsX, y);\\n      x = fqU64Xor(ks[r], addSxy);\\n      var lsY = fqU64Rotl(y, 3);\\n      y = fqU64Xor(x, lsY);\\n    }\\n    fqWriteU64LE(out, off, y);\\n    fqWriteU64LE(out, off + 8, x);\\n  }\\n  return out;\\n}\\n\\nfunction fqGetLadon(timestamp, overrideRnd4) {\\n  var rnd = overrideRnd4 !== undefined ? overrideRnd4 : fqRandomBytes(4);\\n  var plaintext = fqUtf8ToBytes(String(timestamp) + \\\"-\\\" + FQ_LICENSE_ID + \\\"-\\\" + FQ_AID);\\n  var key32 = fqUtf8ToBytes(fqMd5Hex(fqConcat([rnd, fqUtf8ToBytes(FQ_AID)])));\\n  var encrypted = fqSpeckEncrypt(key32, plaintext);\\n  return fqB64Encode(fqConcat([rnd, encrypted]));\\n}\\n\\n// -------------------- Pure-ES5 x-gorgon / x-helios / x-medusa (v04.06.04) --------------------\\n\\nvar FQ_GORGON_SDK_VERSION = 67503104;\\nvar FQ_MEDUSA_CHANNEL_ID = \\\"1588093228\\\";\\nvar FQ_MEDUSA_SIGN_KEY = fqUnhex(\\\"8ebdfa3806ecc5cee79423e6029ed82540bc2218bb7eaef71cb691f7aa8aa2f5\\\");\\nvar FQ_MEDUSA_AES_KEY = fqUnhex(\\\"f1593376766ea98d34f31b057a9d5be4\\\");\\nvar FQ_MEDUSA_AES_IV = fqUnhex(\\\"1fe109a4125283f418de9e051a969e12\\\");\\n\\nvar FQ_MEDUSA_SBOX = fqB64Decode(\\n  \\\"+n0Ia5xZs0sEXznQOEqRmQBnpiCf9U2Ccybu3xhmgzOAAxn72f6uqqmwUsYL83klTni0NqxdGieeiNu9PGPsSRXBMB/cuFbUbM3KCUPINaPvHvSW0vwOcnuUhNHqRVpiAj/TEoE0K91+5ijypUYTATsh9mE3KSoN7Yyvv51cuyR2D3XkU4nhmI2xmmVwT1RMWKtub4sjxAcRDLrPoKSO2AU9FLLadMPX577Wf95IFj6FkKFVt3dCIsmGUC4X+WQxLJvxbRxEaOPpqJOXyzJX6+Vxaq3AzMfF/WAdoi1Hp+JRaV56zgpBtpWP97mH4DoGEIq1+FvV8LyS/3wvwugbQOwb2r26mJEMsiuDQTRn+wrYdrVGBVlhI3WQhyrjUBVMrLF5667llUcEaPCGPVGLD8qO5LlO8hKCvA7V9+8oJc9bXelqVQLhM76T5/WtnT45JKji+hdX0HoNCDDWuKON/QeaxB5uImSX0h2wv0VmP2zd2yeApxHcpsVS+MC2yFwAc2B7oBkTqsk1SEvTpM2fmfMQREBUfin0Bh+iq6EvPPavhWI2IX9e3yAas7Tm/3KEj2UmlFp36kN4x0rMLBRrxuh0U/zUHM4xcAMYjJY4MonxOl/X+alpt2M3WMI7w3HLnpIBigtNiJu7T21v4P6lSd5WFgntnMEt7oF92XzRLkJbTcGmXepE/UVOG6E/0YnhfS+q26utWcuxzpooyeD2cDlK1/8w9d28VzsRjbLuALbmGlp8+d7EzS6Au7lMpZ+ECMZvQmzwJ+eLOpxR+2chdUExp8ogQyq3v9l68rX4jCwjg0+PYKAEEzcU4wHFY2ZcdIHfWL1okD3SszT0GZMyKdZJrg1L2AeerB4tC0C4crp2EHGo5FYdSP7lwkeR2ocmnR+Ia8CYviUJlzOjhRZef9xuVOn3qcjow3fQgivsAmKKkg4+sA8F8/GWeDiGNhg8JM8KtFPMYWWkx5TVFX5t73kiNRJqjlIGVXtGZFCV4gzt0xcDopuZ6xz8r9Rzafpf9ywev8jh8592gHFIqpStZPuJxmDDMrNN0uBE3V+oscdoIzTJbRJ/t+sVvqnReJOgDJKk10fjisJwqyZBmnmn2BSFj8BvVtCMEbkuPOKdzw7eA11GPs04Qw8zWtkaZWwiO/wwpojqN6K0jY5RnNZA7vn4hPSul+nKCkVnVwQvg1zVxcSCtqORmB9KrJaBbssbCQivGJVJfVTt+hYxOtq4ZvWl8f4QAQZ0zGPffCgl9s6yT4vlvIdpu4YhBwA25wtQWZsc6GJYGWHyvSdeuh3mmUI9DSq13Fsp8C1MU3tqc04/df9LoTUXVXI5INOw/e8C7Hd+5CvbkMEFnnrUUmskEw==\\\"\\n);\\n\\nvar FQ_BRANCH2_ORDERS = fqUnhex(\\n  \\\"0f0704000908030a060b050d0e010c020f05080c0009020103070e060b0a0d04060500070c000a04080f010b0d09020e060b02050403080101070a000d0c090e0d070e0f0b0208030c0509010004060a0d0902060f0b0a040807000c0503010e0c090f07060f030e020d0405010b0a000c050a090e0802040407030f01060b000b0f0408020a0700090d06010e03050c0b060a0508020c03070f0e090d0001040906080f050800040a0b030d01020c0e090d0c0604070a03030f00080105020e01000d0f090a0b0e0402080703060c0501080a0c0f0905060b000304020e070d04080f000c0f0e0d0a01060207090503040205080d0b0a0606000e0f070c09030a08040f000b01060d0c0709030e05020a070b050f00020e0108030d0c0609040d070f08050f06040b0a0e0c090002030d0c020704010b0e0e08060f09050003\\\"\\n);\\n\\nvar FQ_BRANCH2_SV = [\\n  0xa7aefe20, 0x7149f1d6, 0x47e4ca07, 0xe9b58f67, 0x93b924de, 0xc614d0f5, 0x38afe0ef, 0xb2bbad73,\\n  0xe24444c3, 0x9d3aec9b, 0xdf7b37e4, 0xd8b16d40, 0xf8ac31b8, 0x76b9a90b, 0x31d833ee, 0x953fce64,\\n  0x353595a4, 0x4609c13b, 0x36925008, 0x8c6d0925, 0x5df5c177, 0x1cfbf52b, 0x8a4fa7f0, 0x114ca35e,\\n  0x8193f984, 0x7a7a8733, 0x316ab4d5, 0x3c20cfc9, 0xa6d84453, 0x3a18500c, 0x798ec47a, 0x97a76b28,\\n  0x66c4ff96, 0x51716443, 0x0dd2fc3b, 0xb5696da7, 0xbbeb3ac5, 0x5c53d204, 0xd32608ce, 0x7279b9ec,\\n  0xf4188ecf, 0xf7d793db, 0x332cc491, 0xab76ae15, 0x9bebe727, 0x18a01384, 0x5be9f8a7, 0x5f90a754,\\n  0x39b663c0, 0x36673c83, 0x7c92f514, 0x9d7d94d7, 0xe2e8d9aa, 0x5f7e9ea9, 0x7abd4551, 0x569e05da,\\n  0x40a25632, 0x3df5a9a5, 0xbab37d80, 0x454286dc, 0x3f5d4e78, 0x03d7b75d, 0xb1fe4af7, 0xa5ab26a3\\n];\\n\\nvar FQ_BRANCH0_IV = [0xc4a78580, 0xb3c0fd39, 0xc58c5686, 0xc9aa3ba7, 0xf5a7adf2, 0x963c2ed1];\\n\\nvar FQ_BRANCH0_TT = [\\n  0xebb64faf, 0x07aadcc2, 0xcf3187bf, 0xe01138ff, 0x6d0bfcff, 0x5a30a3be, 0xb41ad638, 0x34180eb8,\\n  0xf233eb6f, 0xb1a584cc, 0xccc30dc7, 0x47d1db51, 0xd55653de, 0x70a84fa1, 0x57473c12, 0xf76f0288,\\n  0x2c077f0a, 0xda0dcad0, 0xfbb86f6c, 0xfdc4cf00, 0x688a020d, 0xe676c6a6, 0x8cd6338b, 0x1a3c8d0e,\\n  0xcce8b06b, 0x6ad0ed0b, 0xa0522717, 0xdc71ac83, 0x2285db71, 0xd5b4dda6, 0x736f8650, 0x6560306c,\\n  0x617ce2a6, 0xe423417e, 0x0a40e143, 0x544e4032, 0x88dffb2a, 0x716c1ae0, 0x4c467a88, 0x05b23bb3,\\n  0xe1d0b866, 0xbaa3dcb8, 0xae3374d3, 0xc3381a50, 0x1702f75b, 0xfe6da368, 0xf0b4cf48, 0x4e0ffbb8,\\n  0x72aad10d, 0x26c53a3d, 0xf2bce0f6, 0xb4557581, 0x4a257fdd, 0x8c3182a2, 0xab0b3b86, 0x3d5dfb14,\\n  0x4f103634, 0xd37b52d7, 0x444eff16, 0xeb0a33d1, 0x6ca86f6e, 0x00284ba7, 0x08387cfa, 0x5fb37586\\n];\\n\\nvar FQ_BRANCH0_INIT = [\\n  0x7aba4fc8, 0x67166507, 0x6403fa00, 0x340f512f,\\n  984304912, 3005047866, 2874125293, 2152413264\\n];\\n\\nvar FQ_BRANCH0_ROUNDS = [\\n  [101, 5, 7, 6, 3, 2, 1, 0, 5, 4, 3],\\n  [96, 0, 6, 7, 5, 3, 2, 1, 5, 4, 4],\\n  [96, 7, 6, 2, 1, 4, 0, 5, 4, 3, 5],\\n  [99, 3, 6, 2, 4, 5, 1, 0, 0, 7, 6],\\n  [96, 0, 5, 6, 7, 3, 1, 2, 5, 4, 4],\\n  [100, 2, 0, 3, 5, 4, 6, 7, 2, 1, 5]\\n];\\n\\nvar FQ_MEDUSA_AES_CON2 = [\\n  [1, 0, 2, 3],\\n  [2, 0, 3, 1],\\n  [0, 1, 3, 2],\\n  [1, 0, 2, 3]\\n];\\n\\nvar FQ_MEDUSA_AES_ORDER = [\\n  [0, 9, 14, 11, 4, 13, 2, 7, 8, 1, 6, 15, 12, 5, 10, 3],\\n  [0, 9, 14, 15, 4, 13, 2, 7, 8, 1, 6, 3, 12, 5, 10, 11],\\n  [0, 9, 14, 7, 4, 13, 2, 11, 8, 1, 6, 3, 12, 5, 10, 15],\\n  [0, 9, 14, 11, 4, 13, 2, 7, 8, 1, 6, 15, 12, 5, 10, 3]\\n];\\n\\nvar FQ_MEDUSA_AES_INIT_WORD = [0xca025ddc, 0x823dc546, 0xc9420583, 0xc298225f];\\n\\nfunction fqRotr32(val, shift) {\\n  var s = shift & 31;\\n  var u = val >>> 0;\\n  return s === 0 ? u : ((u >>> s) | (u << (32 - s))) >>> 0;\\n}\\n\\nfunction fqLe32(v) {\\n  var u = v >>> 0;\\n  return [u & 255, (u >>> 8) & 255, (u >>> 16) & 255, (u >>> 24) & 255];\\n}\\n\\nfunction fqBe32(v) {\\n  var u = v >>> 0;\\n  return [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255];\\n}\\n\\nfunction fqReadU32LE(arr, off) {\\n  return ((arr[off] & 255) | ((arr[off + 1] & 255) << 8) | ((arr[off + 2] & 255) << 16) | ((arr[off + 3] & 255) << 24)) >>> 0;\\n}\\n\\nfunction fqReadU32BE(arr, off) {\\n  return (((arr[off] & 255) << 24) | ((arr[off + 1] & 255) << 16) | ((arr[off + 2] & 255) << 8) | (arr[off + 3] & 255)) >>> 0;\\n}\\n\\nfunction fqBitReverse8(v) {\\n  var r = 0;\\n  for (var i = 0; i < 8; i++) {\\n    r = ((r << 1) | ((v >>> i) & 1)) & 255;\\n  }\\n  return r;\\n}\\n\\nfunction fqMedusaGetIv(iv, data) {\\n  var value = iv >>> 0;\\n  for (var i = 0; i < data.length; i++) {\\n    var b = data[i] & 255;\\n    if ((i & 1) === 0) {\\n      value = ((value >>> 4) ^ value ^ ((value << 6) >>> 0) ^ b) >>> 0;\\n    } else {\\n      var inner = ((value >>> 7) ^ value ^ (b | ((value << 12) >>> 0))) >>> 0;\\n      value = (~inner) >>> 0;\\n    }\\n  }\\n  return value;\\n}\\n\\nfunction fqMedusaSumMd5(data) {\\n  var check = 0x20220420;\\n  for (var i = 0; i < 12; i++) {\\n    var temp;\\n    if ((i & 1) === 0) {\\n      temp = ((check >>> 3) ^ check) >>> 0;\\n      check = (data[i] ^ ((check << 7) >>> 0)) >>> 0;\\n    } else {\\n      temp = ((check >>> 5) ^ check) >>> 0;\\n      check = (~(data[i] | ((check << 11) >>> 0))) >>> 0;\\n    }\\n    check = (check ^ temp) >>> 0;\\n  }\\n  return ((check | 4) ^ 0x01000000) >>> 0;\\n}\\n\\nfunction fqMedusaBranchOf(querySm3, bodyMd5, tsLe32) {\\n  var iv = fqMedusaGetIv(0x20230928, querySm3);\\n  iv = fqMedusaGetIv(iv, bodyMd5);\\n  iv = fqMedusaGetIv(iv, tsLe32);\\n  var low = iv & 15;\\n  return (low - (((low * 171) >>> 9) * 3)) >>> 0;\\n}\\n\\nfunction fqRc4Gorgon(data, key) {\\n  var s = new Array(256);\\n  var i, j, n;\\n  for (i = 0; i < 256; i++) s[i] = i;\\n  j = 0;\\n  for (i = 0; i < 256; i++) {\\n    j = (j + s[i] + key[i % key.length]) & 255;\\n    s[i] = s[j];\\n  }\\n  var out = new Array(data.length);\\n  i = 0;\\n  j = 0;\\n  for (n = 0; n < data.length; n++) {\\n    i = (i + 1) & 255;\\n    var x = s[i];\\n    j = (j + x) & 255;\\n    var y = s[j];\\n    s[i] = y;\\n    out[n] = (data[n] ^ s[(y + y) & 255]) & 255;\\n  }\\n  return out;\\n}\\n\\nfunction fqGetGorgon(rawQuery, bodyMd5Bytes, khronos, rand) {\\n  var queryMd5 = fqMd5Bytes(fqUtf8ToBytes(rawQuery));\\n  var bodyMd5 = bodyMd5Bytes && bodyMd5Bytes.length === 16 ? bodyMd5Bytes : fqZeros(16);\\n  var payload = fqConcat([\\n    fqSlice(queryMd5, 0, 4),\\n    fqSlice(bodyMd5, 0, 4),\\n    fqZeros(4),\\n    fqLe32(FQ_GORGON_SDK_VERSION),\\n    fqBe32(khronos)\\n  ]);\\n  var r = rand >>> 0;\\n  var key = [0x4a, 0x40, 0x16, (r >>> 8) & 255, 0x47, 0x6c, 0x01, r & 255];\\n  var out = fqRc4Gorgon(payload, key);\\n  var n = out.length;\\n  for (var i = 0; i < n; i++) {\\n    var value = out[i];\\n    var swapped = ((value >>> 4) | (value << 4)) & 255;\\n    var nxt = i + 1 < n ? out[i + 1] : out[0];\\n    out[i] = (~(fqBitReverse8(nxt ^ swapped) ^ 20)) & 255;\\n  }\\n  var result = fqConcat([\\n    [0x84, 0x04, r & 255, (r >>> 8) & 255, 0x40, 0x01],\\n    out\\n  ]);\\n  return fqHex(result);\\n}\\n\\nfunction fqHeliosDiffuse(words) {\\n  var table = [words[0]];\\n  var b0 = words[0];\\n  var b8 = words[1];\\n  var queue = [words[2], words[3]];\\n  for (var i = 0; i < 34; i++) {\\n    var x8 = fqU64Xor(fqU64Add(fqU64Rotr(b8, 8), b0), [0, i >>> 0]);\\n    queue.push(x8);\\n    x8 = fqU64Xor(x8, fqU64Rotr(b0, 61));\\n    table.push(x8);\\n    b0 = x8;\\n    b8 = queue.shift();\\n  }\\n  return table;\\n}\\n\\nfunction fqGetHelios(khronos, rand) {\\n  var r = rand >>> 0;\\n  var seed = fqConcat([fqLe32(r), fqUtf8ToBytes(FQ_AID)]);\\n  var asciiHex = fqUtf8ToBytes(fqMd5Hex(seed));\\n  var words = [\\n    fqReadU64LE(asciiHex, 0),\\n    fqReadU64LE(asciiHex, 8),\\n    fqReadU64LE(asciiHex, 16),\\n    fqReadU64LE(asciiHex, 24)\\n  ];\\n  var table = fqHeliosDiffuse(words);\\n  var text = fqUtf8ToBytes(String(khronos >>> 0) + \\\"-\\\" + FQ_MEDUSA_CHANNEL_ID + \\\"-\\\" + FQ_AID);\\n  var padded = fqPkcs7Pad(text, 16);\\n  var out = new Array(4 + padded.length);\\n  var rLe = fqLe32(r);\\n  out[0] = rLe[0]; out[1] = rLe[1]; out[2] = rLe[2]; out[3] = rLe[3];\\n  for (var off = 0; off < padded.length; off += 16) {\\n    var a = fqReadU64LE(padded, off);\\n    var b = fqReadU64LE(padded, off + 8);\\n    for (var i = 0; i < 34; i++) {\\n      b = fqU64Xor(table[i], fqU64Add(a, fqU64Rotr(b, 8)));\\n      a = fqU64Xor(b, fqU64Rotr(a, 61));\\n    }\\n    fqWriteU64LE(out, 4 + off, a);\\n    fqWriteU64LE(out, 4 + off + 8, b);\\n  }\\n  return fqB64Encode(out);\\n}\\n\\nfunction fqMedusaExpandAes(key, word) {\\n  var init = FQ_MEDUSA_AES_INIT_WORD[word];\\n  var boxOff = word * 256;\\n  var initLe = fqLe32(init);\\n  var expanded = new Array(48);\\n  var i;\\n  for (i = 0; i < 16; i++) {\\n    expanded[i] = (initLe[i & 3] ^ key[i]) & 255;\\n  }\\n  var rounds = 8;\\n  for (i = 4; i < 12; i++) {\\n    var at = 4 * (i - 1);\\n    var a = expanded[at];\\n    var b = expanded[at + 1];\\n    var c = expanded[at + 2];\\n    var d = expanded[at + 3];\\n    if ((i & 3) === 0) {\\n      var t = ((init >>> (rounds & 24)) ^ FQ_MEDUSA_SBOX[boxOff + b]) & 255;\\n      b = FQ_MEDUSA_SBOX[boxOff + c];\\n      c = FQ_MEDUSA_SBOX[boxOff + d];\\n      d = FQ_MEDUSA_SBOX[boxOff + a];\\n      a = t;\\n    }\\n    rounds = (rounds + 2) >>> 0;\\n    expanded[at + 4] = (a ^ expanded[at - 12]) & 255;\\n    expanded[at + 5] = (b ^ expanded[at - 11]) & 255;\\n    expanded[at + 6] = (c ^ expanded[at - 10]) & 255;\\n    expanded[at + 7] = (d ^ expanded[at - 9]) & 255;\\n  }\\n  var out = [];\\n  for (i = 0; i < 12; i++) {\\n    out.push([expanded[i * 4], expanded[i * 4 + 1], expanded[i * 4 + 2], expanded[i * 4 + 3]]);\\n  }\\n  return out;\\n}\\n\\nfunction fqMedusaAesBlock(boxOff, con2, order, keys, value) {\\n  var state = [\\n    [value[0], value[1], value[2], value[3]],\\n    [value[4], value[5], value[6], value[7]],\\n    [value[8], value[9], value[10], value[11]],\\n    [value[12], value[13], value[14], value[15]]\\n  ];\\n  var i, j;\\n  function addCon(kOff) {\\n    for (var ri = 0; ri < 4; ri++) {\\n      for (var ci = 0; ci < 4; ci++) {\\n        state[ri][ci] = (state[ri][ci] ^ keys[kOff + ri][con2[ci]]) & 255;\\n      }\\n    }\\n  }\\n  function xt(x) {\\n    return (((x << 1) & 255) ^ ((x & 128) ? 0x1b : 0)) & 255;\\n  }\\n  addCon(0);\\n  for (var round = 1; round <= 2; round++) {\\n    for (i = 0; i < 4; i++) {\\n      for (j = 0; j < 4; j++) state[i][j] = FQ_MEDUSA_SBOX[boxOff + state[i][j]];\\n    }\\n    var oldSub = [state[0].slice(), state[1].slice(), state[2].slice(), state[3].slice()];\\n    for (i = 0; i < 4; i++) state[i] = oldSub[con2[i]].slice();\\n\\n    var flat = [];\\n    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) flat.push(state[i][j]);\\n    for (i = 0; i < 16; i++) state[i >> 2][i & 3] = flat[order[i]];\\n\\n    if (round === 1) {\\n      var oldShift = [state[0].slice(), state[1].slice(), state[2].slice(), state[3].slice()];\\n      for (i = 0; i < 4; i++) {\\n        for (j = 0; j < 4; j++) state[i][j] = oldShift[i][con2[j]];\\n      }\\n      for (i = 0; i < 4; i++) {\\n        var t = state[0][i] ^ state[1][i] ^ state[2][i] ^ state[3][i];\\n        var u = state[0][i];\\n        state[0][i] = (state[0][i] ^ t ^ xt(state[0][i] ^ state[1][i])) & 255;\\n        state[1][i] = (state[1][i] ^ t ^ xt(state[1][i] ^ state[2][i])) & 255;\\n        state[2][i] = (state[2][i] ^ t ^ xt(state[2][i] ^ state[3][i])) & 255;\\n        state[3][i] = (state[3][i] ^ t ^ xt(state[3][i] ^ u)) & 255;\\n      }\\n    }\\n    addCon(round * 4);\\n  }\\n  var out = new Array(16);\\n  for (i = 0; i < 4; i++) {\\n    for (j = 0; j < 4; j++) {\\n      out[i * 4 + j] = (state[i][j] ^ keys[4 + i][j]) & 255;\\n    }\\n  }\\n  return out;\\n}\\n\\nfunction fqMedusaEncryptAes(data, iv, khronos) {\\n  var src = fqSlice(data, 0, data.length);\\n  var plaintext = fqZeros(32);\\n  var i, at;\\n  for (i = 0; i < 31; i++) {\\n    at = i * 8;\\n    var n0 = (src[at] >>> 4) & 2;\\n    var n1 = n0 | (src[at + 1] & 64);\\n    var n2 = n1 | ((src[at + 2] >>> 2) & 1);\\n    var n3 = n2 | (((src[at + 3] << 3) & 255) & 128);\\n    var n4 = n3 | ((src[at + 4] >>> 1) & 4);\\n    var n5 = n4 | (((src[at + 5] << 3) & 255) & 16);\\n    var n6 = n5 | (((src[at + 6] << 5) & 255) & 32);\\n    plaintext[i] = (n6 | ((src[at + 7] >>> 4) & 8)) & 255;\\n  }\\n  plaintext[31] = 1;\\n\\n  var word = khronos & 3;\\n  var boxOff = word * 256;\\n  var con2 = FQ_MEDUSA_AES_CON2[word];\\n  var order = FQ_MEDUSA_AES_ORDER[word];\\n  var keys = fqMedusaExpandAes(FQ_MEDUSA_AES_KEY, word);\\n\\n  var previous = iv;\\n  var blockBytes = new Array(32);\\n  var offs = [0, 16];\\n  for (var oi = 0; oi < 2; oi++) {\\n    var off = offs[oi];\\n    var xored = new Array(16);\\n    for (i = 0; i < 16; i++) xored[i] = (plaintext[off + i] ^ previous[i]) & 255;\\n    var val = fqMedusaAesBlock(boxOff, con2, order, keys, xored);\\n    for (i = 0; i < 16; i++) blockBytes[off + i] = val[i];\\n    previous = val;\\n  }\\n\\n  for (i = 0; i < 31; i++) {\\n    at = i * 8;\\n    var k = blockBytes[i];\\n    src[at] = (src[at] & 0xdf) | ((k << 4) & 32);\\n    src[at + 1] = (src[at + 1] & 0xbf) | (k & 64);\\n    src[at + 2] = (src[at + 2] & 0xfb) | ((k << 2) & 4);\\n    src[at + 3] = (src[at + 3] & 0xef) | ((k >>> 3) & 16);\\n    src[at + 4] = (src[at + 4] & 0xf7) | (((k + k) & 255) & 8);\\n    src[at + 5] = (src[at + 5] & 0xfd) | ((k >>> 3) & 2);\\n    src[at + 6] = (src[at + 6] & 0xfe) | ((k >>> 5) & 1);\\n    src[at + 7] = (src[at + 7] & 0x7f) | ((k << 4) & 128);\\n  }\\n  return fqConcat([[blockBytes[31]], src]);\\n}\\n\\nfunction fqF13Branch0(querySm3, bodyMd5, tsLe32, khronos, ivV0) {\\n  var ivV1 = FQ_BRANCH0_IV[Math.min(ivV0, FQ_BRANCH0_IV.length - 1)];\\n  var countV1 = (ivV1 + khronos + 1) & 255;\\n  var countV2 = (ivV1 + khronos) >>> 0;\\n  var tt = new Array(FQ_BRANCH0_TT.length);\\n  var i;\\n  for (i = 0; i < FQ_BRANCH0_TT.length; i++) tt[i] = fqRotr32(FQ_BRANCH0_TT[i], countV1);\\n  var n0 = (countV2 + 2) & 7;\\n  var seed = [0xfa, 0x45, 0x61, 0xd7];\\n  var pad = new Array(4);\\n  for (i = 0; i < 4; i++) pad[i] = ((seed[i] | (seed[i] << 8)) >>> n0) & 255;\\n  var data = fqConcat([querySm3, bodyMd5, tsLe32, pad, [0, 0, 0, 0, 0, 0, 0x01, 0xa0]]);\\n\\n  var di = [];\\n  for (var off = 0; off <= data.length - 4; off += 4) {\\n    di.push(fqReadU32BE(data, off));\\n  }\\n  var di0 = di[0];\\n  for (i = 0; i < 112; i++) {\\n    var di1 = di[i + 1];\\n    var di14 = di[i + 14];\\n    var r1 = (fqRotl32(di1, 14) ^ fqRotl32(di1, 25) ^ (di1 >>> 3)) >>> 0;\\n    var r2 = (fqRotl32(di14, 13) ^ fqRotl32(di14, 15) ^ (di14 >>> 10)) >>> 0;\\n    di.push((di0 + di[i + 9] + r1 + r2) >>> 0);\\n    di0 = di1;\\n  }\\n\\n  var init = new Array(8);\\n  for (i = 0; i < 8; i++) init[i] = fqRotr32(FQ_BRANCH0_INIT[i], countV2 & 31);\\n  var state = init.slice();\\n  var rounds = FQ_BRANCH0_ROUNDS[ivV0];\\n  for (i = 0; i < rounds[0]; i++) {\\n    var base = (ivV1 + i) >>> 0;\\n    var w = di[base & 127];\\n    var n1 = (((state[rounds[3]] ^ state[rounds[4]]) & state[rounds[1]]) ^ state[rounds[3]]) >>> 0;\\n    var n2 = (fqRotl32(state[rounds[1]], 26) ^ fqRotl32(state[rounds[1]], 21) ^ fqRotl32(state[rounds[1]], 7)) >>> 0;\\n    var n4 = (w + n1 + n2 + tt[base & 63] + state[rounds[5]]) >>> 0;\\n    var n5 = (fqRotl32(state[rounds[2]], 30) ^ fqRotl32(state[rounds[2]], 19) ^ fqRotl32(state[rounds[2]], 10)) >>> 0;\\n    var n6 = ((state[rounds[2]] & state[rounds[6]]) | ((state[rounds[2]] | state[rounds[6]]) & state[rounds[7]])) >>> 0;\\n    var n7 = (n5 + n6) >>> 0;\\n    var old = state[rounds[9]];\\n    var last = state[state.length - 1];\\n    state = [last].concat(state.slice(0, state.length - 1));\\n    state[rounds[10]] = (n7 + n4) >>> 0;\\n    state[rounds[8]] = (old + n4) >>> 0;\\n  }\\n\\n  var ret = new Array(32);\\n  for (i = 0; i < 8; i++) {\\n    var word = (state[i] + init[i]) >>> 0;\\n    ret[i * 4] = (word >>> 24) & 255;\\n    ret[i * 4 + 1] = (word >>> 16) & 255;\\n    ret[i * 4 + 2] = (word >>> 8) & 255;\\n    ret[i * 4 + 3] = word & 255;\\n  }\\n  for (i = 0; i < 16; i++) ret[i] = (ret[i] ^ ret[16 + i]) & 255;\\n  var head16 = fqSlice(ret, 0, 16);\\n  return fqConcat([head16, fqLe32(fqMedusaSumMd5(head16))]);\\n}\\n\\nfunction fqF13Md5V3Step(kind, a, b, c, d, m, shift, constant) {\\n  var f;\\n  if (kind === 0) f = ((b & c) | ((~b >>> 0) & d)) >>> 0;\\n  else if (kind === 1) f = ((b & d) | (c & (~d >>> 0))) >>> 0;\\n  else if (kind === 2) f = (b ^ c ^ d) >>> 0;\\n  else f = (c ^ (b | (~d >>> 0))) >>> 0;\\n  return (b + fqRotl32((a + f + m + constant) >>> 0, shift)) >>> 0;\\n}\\n\\nfunction fqF13Branch2(iv, querySm3, bodyMd5, tsLe32, khronos) {\\n  var v = (iv & 13) * 86;\\n  var ivV0 = (((v >>> 15) & 255) + ((v >>> 8) & 255)) >>> 0;\\n  var n1s = [0x8980f29b, 0xeb549c7f, 0xb08726db, 0xd40cb5e6, 0xe8f559e4];\\n  var n1 = n1s[Math.min(ivV0, n1s.length - 1)];\\n  var countV1 = (n1 + khronos + 1) & 255;\\n  var countV2 = (n1 + khronos) >>> 0;\\n  var shift = (countV2 + 5) & 7;\\n  var seed = [0x84, 0x96, 0x77, 0x9d, 0xd4, 0x15, 0x0b, 0xf8];\\n  var pad = new Array(8);\\n  var i;\\n  for (i = 0; i < 8; i++) pad[i] = ((seed[i] | (seed[i] << 8)) >>> shift) & 255;\\n  var data = fqConcat([querySm3, bodyMd5, tsLe32, pad, [0xa0, 0x01, 0x00, 0x00]]);\\n  var begin = ivV0 << 6;\\n  var orders = fqSlice(FQ_BRANCH2_ORDERS, begin, begin + 64);\\n\\n  var sv = new Array(FQ_BRANCH2_SV.length);\\n  for (i = 0; i < FQ_BRANCH2_SV.length; i++) sv[i] = fqRotr32(FQ_BRANCH2_SV[i], countV1);\\n  var start = [\\n    fqRotr32(0x79e0f2fb, countV2),\\n    fqRotr32(0xc8b52570, countV2),\\n    fqRotr32(0xebc2f8cd, countV2),\\n    fqRotr32(0x7c104d93, countV2)\\n  ];\\n  var endCount = (countV2 + 6) & 255;\\n  var end = [\\n    fqRotr32(0x19be4866, endCount),\\n    fqRotr32(0xe85986b4, endCount),\\n    fqRotr32(0xe19b326e, endCount),\\n    fqRotr32(0x71d1d7d4, endCount)\\n  ];\\n  var m = new Array(16);\\n  for (i = 0; i < 16; i++) m[i] = fqReadU32LE(data, i * 4);\\n  var a = start[0], b = start[1], c = start[2], d = start[3];\\n\\n  function run(kind, shifts, offset) {\\n    for (var ri = 0; ri < 16; ri++) {\\n      var phase = ri & 3;\\n      var w = m[orders[offset + ri]];\\n      var k = sv[offset + ri];\\n      if (phase === 0) a = fqF13Md5V3Step(kind, a, b, c, d, w, shifts[ri], k);\\n      else if (phase === 1) d = fqF13Md5V3Step(kind, d, a, b, c, w, shifts[ri], k);\\n      else if (phase === 2) c = fqF13Md5V3Step(kind, c, d, a, b, w, shifts[ri], k);\\n      else b = fqF13Md5V3Step(kind, b, c, d, a, w, shifts[ri], k);\\n    }\\n  }\\n  run(0, [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22], 0);\\n  run(1, [5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20], 16);\\n  run(2, [4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23], 32);\\n  run(3, [6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21], 48);\\n\\n  var words = fqConcat([\\n    fqLe32(((start[0] + a) >>> 0) ^ end[0]),\\n    fqLe32(((start[1] + b) >>> 0) ^ end[1]),\\n    fqLe32(((start[2] + c) >>> 0) ^ end[2]),\\n    fqLe32(((start[3] + d) >>> 0) ^ end[3])\\n  ]);\\n  return fqConcat([words, fqLe32(fqMedusaSumMd5(words))]);\\n}\\n\\nfunction fqHashF13(querySm3, bodyMd5, tsLe32, khronos) {\\n  var iv = fqMedusaGetIv(0x20230928, querySm3);\\n  iv = fqMedusaGetIv(iv, bodyMd5);\\n  iv = fqMedusaGetIv(iv, tsLe32);\\n  var low = iv & 15;\\n  var ivV0 = (low * 171) >>> 9;\\n  var branch = (low - ivV0 * 3) >>> 0;\\n  if (branch === 2) {\\n    return fqF13Branch2(iv, querySm3, bodyMd5, tsLe32, khronos >>> 0);\\n  }\\n  if (branch !== 0) {\\n    var summed = fqConcat([querySm3, bodyMd5]);\\n    return fqConcat([fqSlice(querySm3, 0, 16), bodyMd5, fqLe32(fqMedusaSumMd5(summed))]);\\n  }\\n  return fqF13Branch0(querySm3, bodyMd5, tsLe32, khronos >>> 0, ivV0);\\n}\\n\\nfunction fqMedusaXmxor(data, key) {\\n  var n = data.length;\\n  var encoded = new Array(n);\\n  var i;\\n  for (i = 0; i < n; i++) {\\n    var at = (i * 4) & 28;\\n    var d0 = key[at];\\n    var d1 = key[at + 1];\\n    var d2 = ((((data[i] << 4) | (data[i] >>> 4)) & 255) + d0) & 255;\\n    d2 = ((~d2) & 255) ^ d1;\\n    d2 = ((d2 << 3) | (d2 >>> 5)) & 255;\\n    d2 = (d2 + d1) & 255;\\n    d2 ^= d0;\\n    encoded[n - i - 1] = (~d2) & 255;\\n  }\\n  var last = encoded[n - 1] ^ encoded[n - 2];\\n  var first = encoded[0];\\n  encoded[0] = ((~last) + first) & 255;\\n  encoded[1] = ((encoded[0] ^ encoded[n - 1] ^ 254) + encoded[1]) & 255;\\n  var shifted = ((encoded[1] << 3) | (encoded[1] >>> 5)) & 255;\\n  var fix2 = ((last - first) ^ (shifted ^ 2)) & 255;\\n  encoded[2] = (encoded[2] + fix2) & 255;\\n  for (i = 0; i < n - 4; i++) {\\n    var sh = ((encoded[i + 2] << 3) | (encoded[i + 2] >>> 5)) & 255;\\n    var temp = sh ^ encoded[i + 1] ^ ((i + 3) & 255);\\n    encoded[i + 3] = ((~temp) + encoded[i + 3]) & 255;\\n  }\\n  encoded[n - 1] ^= encoded[n - 2];\\n  var sum = 0;\\n  for (i = 1; i < n; i++) sum = (sum + encoded[i]) >>> 0;\\n  encoded[0] = ((encoded[0] ^ encoded[1]) + (sum & 255)) & 255;\\n  return encoded;\\n}\\n\\nfunction fqMedusaKeyHash(signKey, rand) {\\n  var r = rand >>> 0;\\n  var h = fqSm3(fqConcat([signKey, fqLe32(r), signKey]));\\n  var d1 = (r >>> 16) & 255;\\n  var d2 = ((d1 << 11) | (r >>> 24)) >>> 0;\\n  d2 = (d2 ^ (d1 >>> 5)) >>> 0;\\n  d2 = (d2 ^ d1) >>> 0;\\n  d2 = (~d2) >>> 0;\\n  return { h: h, seed: fqLe32(d2) };\\n}\\n\\nfunction fqDrawMedusaEntropy(nowSecs) {\\n  var buf = fqRandomBytes(16);\\n  var msgRand = fqReadU32LE(buf, 0);\\n  var rand = fqReadU32LE(buf, 4);\\n  var packedRand = fqReadU32LE(buf, 8);\\n  var heliosRand = fqReadU32LE(buf, 12);\\n  var gorgonRand = (buf[12] | (buf[13] << 8)) & 0xffff;\\n  var pidLow = (buf[8] | (buf[9] << 8)) & 0xffff;\\n  return {\\n    envLaunch: 100 + (msgRand % 21),\\n    envPid: 10001 + (pidLow % 2000),\\n    nowSecs: nowSecs >>> 0,\\n    messageRandom: msgRand,\\n    random: rand,\\n    packedRandom: packedRand,\\n    gorgonRandom: gorgonRand,\\n    heliosRandom: heliosRand\\n  };\\n}\\n\\nfunction fqChooseSafeKhronos(rawQuery, bodyMd5, baseSecs) {\\n  var querySm3 = fqSm3(fqUtf8ToBytes(rawQuery));\\n  var offsets = [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5];\\n  for (var i = 0; i < offsets.length; i++) {\\n    var cand = (baseSecs + offsets[i]) >>> 0;\\n    if (fqMedusaBranchOf(querySm3, bodyMd5, fqLe32(cand)) !== 1) {\\n      return cand;\\n    }\\n  }\\n  return baseSecs >>> 0;\\n}\\n\\nfunction fqGetMedusa(rawQuery, bodyMd5Bytes, khronos, entropy) {\\n  var deviceId = fqGetQueryParam(rawQuery, \\\"device_id\\\");\\n  var versionName = fqGetQueryParam(rawQuery, \\\"version_name\\\") || \\\"7.0.1.32\\\";\\n  var bodyMd5 = bodyMd5Bytes && bodyMd5Bytes.length === 16 ? bodyMd5Bytes : fqZeros(16);\\n  var queryBytes = fqUtf8ToBytes(rawQuery);\\n  var querySm3 = fqSm3(queryBytes);\\n  var ts = fqLe32(khronos);\\n  var queryBodyTs = fqHashF13(querySm3, bodyMd5, ts, khronos);\\n  var check = (((querySm3[0] & 63) << 14) | 0x18000001 | ((queryBodyTs[0] & 63) << 8)) >>> 0;\\n\\n  var deviceProto = new FqPbWriter()\\n    .sint64(1, 1)\\n    .sint64(2, 2)\\n    .str(3, FQ_AID, true)\\n    .str(4, deviceId, true)\\n    .str(5, \\\"Ai6svO3PyrwDOUSmO6ZcResxu\\\", true)\\n    .str(6, \\\"!noperm!\\\", true)\\n    .sint64(7, -888888)\\n    .sint64(8, -888888)\\n    .sint64(9, 3)\\n    .sint64(10, -888888)\\n    .str(11, \\\"!notset!\\\", true)\\n    .str(12, \\\"Asia/Shanghai,8\\\", true)\\n    .str(13, \\\"zh_CN\\\", true)\\n    .sint64(14, 4)\\n    .fixed32(16, 0x437f3ffc)\\n    .fixed32(17, 0x420e580e)\\n    .fixed32(18, 0x405deab0)\\n    .fixed32(19, 0x405deab0)\\n    .fixed32(20, 0x437f2ced)\\n    .fixed32(21, 0x4228b3a7)\\n    .str(22, \\\"16\\\", true)\\n    .sint64(23, 41)\\n    .sint64(24, 36)\\n    .sint64(25, 1728388016635)\\n    .sint64(26, 1728388016635)\\n    .sint64(27, 1728388016635)\\n    .sint64(28, 1728388016637)\\n    .sint64(29, -1)\\n    .str(30, \\\"25053RT47C\\\", true)\\n    .str(31, \\\"Redmi\\\", true)\\n    .str(32, \\\"25053RT47C\\\", true)\\n    .str(33, \\\"25053RT47C\\\", true)\\n    .str(34, \\\"Xiaomi\\\", true)\\n    .str(35, \\\"Redmi\\\", true)\\n    .str(36, \\\"Redmi\\\", true)\\n    .sint64(38, 31)\\n    .buf;\\n\\n  var nested = new FqPbWriter()\\n    .sint64(1, 111)\\n    .sint64(2, 10)\\n    .sint64(3, 694367)\\n    .sint64(5, 586952199)\\n    .buf;\\n\\n  var nested13 = new FqPbWriter()\\n    .sint64(1, entropy.nowSecs)\\n    .sint64(2, -2)\\n    .sint64(4, 200)\\n    .buf;\\n\\n  var envProto = new FqPbWriter()\\n    .sint64(1, entropy.envLaunch)\\n    .sint64(2, 146331399)\\n    .sint64(3, 146331396)\\n    .sint64(5, 7)\\n    .str(6, \\\"v04.06.04.03-bugfix\\\", true)\\n    .sint64(7, entropy.envPid)\\n    .bytes(12, deviceProto, true)\\n    .bytes(13, nested13, true)\\n    .str(14, versionName, true)\\n    .buf;\\n\\n  var queryHash = fqSm3(fqConcat([queryBytes, bodyMd5, fqUtf8ToBytes(\\\"none\\\")]));\\n  var fixed1 = fqUnhex(\\\"f7e85ffad7d7dc3bd62ac87057cf6118\\\");\\n  var fixed2 = fqUnhex(\\\"4001000000000000\\\");\\n\\n  var message = new FqPbWriter()\\n    .bytes(1, fixed1, true)\\n    .sint64(2, 3)\\n    .sint64(3, entropy.messageRandom >>> 0)\\n    .str(4, FQ_AID, true)\\n    .str(5, deviceId, true)\\n    .str(6, FQ_MEDUSA_CHANNEL_ID, true)\\n    .str(7, versionName, true)\\n    .str(8, \\\"v04.06.04-ml-android\\\", true)\\n    .sint64(9, 67503104)\\n    .bytes(10, fixed2, true)\\n    .sint64(12, khronos >>> 0)\\n    .bytes(13, queryBodyTs, true)\\n    .bytes(14, fqSlice(querySm3, 0, 6), true)\\n    .bytes(15, nested, true)\\n    .str(16, \\\"AXYQOS6n2m60x1fVZHIrH3iol\\\", true)\\n    .sint64(17, khronos >>> 0)\\n    .bytes(19, queryHash, true)\\n    .str(20, \\\"none\\\", true)\\n    .sint64(21, 312)\\n    .bytes(23, envProto, true)\\n    .str(\\n      24,\\n      '{\\\"cmr\\\":16777216,\\\"cmr2\\\":16777216,\\\"un_h\\\":1879194040,\\\"vpn\\\":0,\\\"kd\\\":0,\\\"fkd\\\":3672518972,\\\"pd\\\":-1872573247,\\\"dyn\\\":\\\"\\\",\\\"do\\\":0,\\\"tk\\\":true}',\\n      true\\n    )\\n    .buf;\\n\\n  var randU32 = entropy.random >>> 0;\\n  var kh = fqMedusaKeyHash(FQ_MEDUSA_SIGN_KEY, randU32);\\n  var transformed = fqConcat([fixed2, fqMedusaXmxor(message, kh.h)]);\\n  transformed.reverse();\\n  var i;\\n  for (i = 0; i < transformed.length; i++) {\\n    transformed[i] = (transformed[i] ^ kh.seed[3 - (i & 3)]) & 255;\\n  }\\n\\n  var packed = fqConcat([\\n    [0x35],\\n    fqLe32(entropy.packedRandom >>> 0),\\n    fqLe32(check),\\n    transformed,\\n    [(randU32 >>> 16) & 255, (randU32 >>> 24) & 255]\\n  ]);\\n  var encrypted = fqMedusaEncryptAes(packed, FQ_MEDUSA_AES_IV, khronos >>> 0);\\n\\n  var version = fqUnhex(\\\"03000000f7e85ffad7d7dc3bd62ac87057cf6118\\\");\\n  var prefix = new Array(20);\\n  for (i = 0; i < 5; i++) {\\n    var w = (fqReadU32LE(version, i * 4) ^ (khronos >>> 0)) >>> 0;\\n    prefix[i * 4] = w & 255;\\n    prefix[i * 4 + 1] = (w >>> 8) & 255;\\n    prefix[i * 4 + 2] = (w >>> 16) & 255;\\n    prefix[i * 4 + 3] = (w >>> 24) & 255;\\n  }\\n  var out = fqConcat([\\n    prefix,\\n    [randU32 & 255, (randU32 >>> 8) & 255, 0, 1],\\n    encrypted\\n  ]);\\n  return fqB64Encode(out);\\n}\\n\\nfunction fqSignRequest(url, bodyBytes, nowMs) {\\n  var qIdx = String(url).indexOf(\\\"?\\\");\\n  var rawQuery = qIdx >= 0 ? String(url).substring(qIdx + 1) : \\\"\\\";\\n  var hashIdx = rawQuery.indexOf(\\\"#\\\");\\n  if (hashIdx >= 0) rawQuery = rawQuery.substring(0, hashIdx);\\n\\n  var hasBody = bodyBytes && bodyBytes.length > 0;\\n  var xssStub = hasBody ? fqMd5Hex(bodyBytes) : \\\"\\\";\\n  var bodyMd5 = hasBody ? fqDecodeStub(xssStub) : fqZeros(16);\\n  var now = nowMs !== undefined ? nowMs : new Date().getTime();\\n  var khronos = fqChooseSafeKhronos(rawQuery, bodyMd5, Math.floor(now / 1000) >>> 0);\\n  var entropy = fqDrawMedusaEntropy(khronos);\\n\\n  var headers = {\\n    \\\"x-argus\\\": fqGetArgus(rawQuery, xssStub, khronos),\\n    \\\"x-ladon\\\": fqGetLadon(khronos),\\n    \\\"x-gorgon\\\": fqGetGorgon(rawQuery, bodyMd5, khronos, entropy.gorgonRandom),\\n    \\\"x-helios\\\": fqGetHelios(khronos, entropy.heliosRandom),\\n    \\\"x-medusa\\\": fqGetMedusa(rawQuery, bodyMd5, khronos, entropy),\\n    \\\"x-khronos\\\": String(khronos),\\n    \\\"x-ss-req-ticket\\\": String(khronos * 1000 + (now % 1000))\\n  };\\n  if (hasBody) headers[\\\"X-SS-STUB\\\"] = xssStub;\\n  return headers;\\n}\\n\\n// -------------------- Zero-Reflection HTTP Transport --------------------\\n// Plain GET/POST use Legado's official java.get / java.post / java.ajax APIs first.\\n// Binary POST (device_register) creates byte[] via Legado's java.base64DecodeToByteArray (no reflection!)\\n// and posts via Legado's built-in OkHttp3 (with HttpURLConnection + BufferedReader fallback).\\n\\nfunction fqToJavaByteArrayNoReflect(arr, env) {\\n  var b64 = fqB64Encode(arr);\\n  if (env && env.java && typeof env.java.base64DecodeToByteArray === \\\"function\\\") {\\n    return env.java.base64DecodeToByteArray(b64);\\n  }\\n  try {\\n    if (typeof Packages !== \\\"undefined\\\" && Packages.android && Packages.android.util && Packages.android.util.Base64) {\\n      return Packages.android.util.Base64.decode(b64, 0);\\n    }\\n  } catch (e) {}\\n  if (typeof Packages !== \\\"undefined\\\" && Packages.java && Packages.java.util && Packages.java.util.Base64) {\\n    return Packages.java.util.Base64.getDecoder().decode(b64);\\n  }\\n  throw new Error(\\\"无法将二进制请求体转换为 Java byte[]\\\");\\n}\\n\\nfunction fqExtractStrResp(resp) {\\n  if (resp === null || resp === undefined) return { status: 0, text: \\\"\\\" };\\n  if (typeof resp === \\\"string\\\") return { status: 200, text: resp };\\n  var status = 200;\\n  try {\\n    if (typeof resp.code === \\\"function\\\") status = Number(resp.code());\\n    else if (typeof resp.statusCode === \\\"function\\\") status = Number(resp.statusCode());\\n  } catch (e) {}\\n  var text = \\\"\\\";\\n  try {\\n    if (typeof resp.body === \\\"function\\\") {\\n      var b = resp.body();\\n      text = b === null || b === undefined ? \\\"\\\" : String(b);\\n    } else {\\n      text = String(resp);\\n    }\\n  } catch (e) {\\n    text = String(resp || \\\"\\\");\\n  }\\n  return { status: status, text: text };\\n}\\n\\nfunction fqHttpOkHttp(url, method, headers, javaBodyBytes, contentType) {\\n  var MediaType = Packages.okhttp3.MediaType;\\n  var RequestBody = Packages.okhttp3.RequestBody;\\n  var OkHttpClient = Packages.okhttp3.OkHttpClient;\\n  var Request = Packages.okhttp3.Request;\\n\\n  var client = new OkHttpClient();\\n  var rb = new Request.Builder().url(String(url));\\n  if (headers) {\\n    for (var k in headers) {\\n      if (Object.prototype.hasOwnProperty.call(headers, k)) {\\n        rb.header(String(k), String(headers[k]));\\n      }\\n    }\\n  }\\n  if (method === \\\"POST\\\") {\\n    var ctStr = String(contentType || \\\"application/octet-stream\\\");\\n    var mt = typeof MediaType.parse === \\\"function\\\" ? MediaType.parse(ctStr) : MediaType.get(ctStr);\\n    var bodyObj;\\n    try {\\n      bodyObj = RequestBody.create(mt, javaBodyBytes);\\n    } catch (eCreate) {\\n      bodyObj = RequestBody.create(javaBodyBytes, mt);\\n    }\\n    rb.post(bodyObj);\\n  } else {\\n    rb.get();\\n  }\\n  var resp = client.newCall(rb.build()).execute();\\n  try {\\n    var status = Number(resp.code());\\n    var body = resp.body();\\n    var text = body ? String(body.string()) : \\\"\\\";\\n    return { status: status, text: text };\\n  } finally {\\n    try { resp.close(); } catch (e) {}\\n  }\\n}\\n\\nfunction fqHttpUrlConn(url, method, headers, javaBodyBytes) {\\n  var conn = new Packages.java.net.URL(String(url)).openConnection();\\n  try {\\n    conn.setRequestMethod(method || \\\"GET\\\");\\n    conn.setConnectTimeout(15000);\\n    conn.setReadTimeout(20000);\\n    conn.setDoInput(true);\\n    conn.setInstanceFollowRedirects(true);\\n    if (headers) {\\n      for (var k in headers) {\\n        if (Object.prototype.hasOwnProperty.call(headers, k)) {\\n          conn.setRequestProperty(String(k), String(headers[k]));\\n        }\\n      }\\n    }\\n    if (javaBodyBytes !== null && javaBodyBytes !== undefined) {\\n      conn.setDoOutput(true);\\n      conn.setFixedLengthStreamingMode(javaBodyBytes.length);\\n      var os = conn.getOutputStream();\\n      os.write(javaBodyBytes);\\n      os.flush();\\n      os.close();\\n    }\\n    var status = Number(conn.getResponseCode());\\n    var is = status >= 200 && status < 400 ? conn.getInputStream() : conn.getErrorStream();\\n    var text = \\\"\\\";\\n    if (is !== null && is !== undefined) {\\n      var enc = \\\"\\\";\\n      try { enc = String(conn.getContentEncoding() || \\\"\\\").toLowerCase(); } catch (e) {}\\n      var stream = enc.indexOf(\\\"gzip\\\") >= 0 ? new Packages.java.util.zip.GZIPInputStream(is) : is;\\n      var reader = new Packages.java.io.BufferedReader(new Packages.java.io.InputStreamReader(stream, \\\"UTF-8\\\"));\\n      var lines = [];\\n      var line;\\n      while ((line = reader.readLine()) !== null) {\\n        lines.push(String(line));\\n      }\\n      reader.close();\\n      text = lines.join(\\\"\\\\n\\\");\\n    }\\n    return { status: status, text: text };\\n  } finally {\\n    try { conn.disconnect(); } catch (e) {}\\n  }\\n}\\n\\nfunction fqHttpGetText(url, headers, env) {\\n  var j = env && env.java ? env.java : null;\\n  if (j && typeof j.get === \\\"function\\\") {\\n    try {\\n      return fqExtractStrResp(j.get(String(url), headers || {}));\\n    } catch (e) {}\\n  }\\n  if (j && typeof j.ajax === \\\"function\\\") {\\n    try {\\n      var opt = JSON.stringify({ headers: headers || {} });\\n      var txt = j.ajax(String(url) + \\\",\\\" + opt);\\n      return { status: 200, text: txt === null || txt === undefined ? \\\"\\\" : String(txt) };\\n    } catch (e) {}\\n  }\\n  try {\\n    if (typeof Packages !== \\\"undefined\\\" && Packages.okhttp3 && Packages.okhttp3.OkHttpClient) {\\n      return fqHttpOkHttp(url, \\\"GET\\\", headers, null, \\\"\\\");\\n    }\\n  } catch (e) {}\\n  return fqHttpUrlConn(url, \\\"GET\\\", headers, null);\\n}\\n\\nfunction fqHttpPostText(url, bodyStr, headers, env) {\\n  var j = env && env.java ? env.java : null;\\n  if (j && typeof j.post === \\\"function\\\") {\\n    try {\\n      return fqExtractStrResp(j.post(String(url), String(bodyStr), headers || {}));\\n    } catch (e) {}\\n  }\\n  if (j && typeof j.ajax === \\\"function\\\") {\\n    try {\\n      var opt = JSON.stringify({ method: \\\"POST\\\", body: String(bodyStr), headers: headers || {} });\\n      var txt = j.ajax(String(url) + \\\",\\\" + opt);\\n      return { status: 200, text: txt === null || txt === undefined ? \\\"\\\" : String(txt) };\\n    } catch (e) {}\\n  }\\n  var jb = fqToJavaByteArrayNoReflect(fqUtf8ToBytes(bodyStr), env);\\n  var ct = (headers && (headers[\\\"Content-Type\\\"] || headers[\\\"content-type\\\"])) || \\\"application/json; charset=utf-8\\\";\\n  try {\\n    if (typeof Packages !== \\\"undefined\\\" && Packages.okhttp3 && Packages.okhttp3.OkHttpClient) {\\n      return fqHttpOkHttp(url, \\\"POST\\\", headers, jb, ct);\\n    }\\n  } catch (e) {}\\n  return fqHttpUrlConn(url, \\\"POST\\\", headers, jb);\\n}\\n\\nfunction fqHttpPostBinary(url, bodyBytes, headers, env) {\\n  var jb = fqToJavaByteArrayNoReflect(bodyBytes, env);\\n  var ct = (headers && (headers[\\\"Content-Type\\\"] || headers[\\\"content-type\\\"])) || \\\"application/octet-stream\\\";\\n  var okErr = null;\\n  try {\\n    if (typeof Packages !== \\\"undefined\\\" && Packages.okhttp3 && Packages.okhttp3.OkHttpClient) {\\n      return fqHttpOkHttp(url, \\\"POST\\\", headers, jb, ct);\\n    }\\n  } catch (e) {\\n    okErr = e;\\n  }\\n  try {\\n    return fqHttpUrlConn(url, \\\"POST\\\", headers, jb);\\n  } catch (e2) {\\n    throw new Error(\\\"本机二进制 POST 失败: \\\" + (okErr ? (\\\"OkHttp=\\\" + okErr + \\\"; \\\") : \\\"\\\") + \\\"URLConn=\\\" + e2);\\n  }\\n}\\n\\n// -------------------- Local Phone Hardware Info & Registration --------------------\\n\\nfunction fqGetPhoneProfile() {\\n  try {\\n    if (typeof Packages !== \\\"undefined\\\" && Packages.android && Packages.android.os && Packages.android.os.Build) {\\n      var Build = Packages.android.os.Build;\\n      var brand = String(Build.BRAND || \\\"\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n      var mfg = String(Build.MANUFACTURER || brand || \\\"\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n      var model = String(Build.MODEL || \\\"\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n      var osVer = String(Build.VERSION.RELEASE || \\\"\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n      var sdkInt = Number(Build.VERSION.SDK_INT || 0);\\n      var display = String(Build.DISPLAY || \\\"\\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n      if (brand && model && osVer && sdkInt >= 24 && sdkInt <= 40) {\\n        return {\\n          brand: brand,\\n          mfg: mfg || brand,\\n          model: model,\\n          os: osVer,\\n          api: sdkInt,\\n          rom: display ? (display.indexOf(\\\"release-keys\\\") >= 0 ? display : (display + \\\" release-keys\\\")) : \\\"TQ1A.230205.002 release-keys\\\",\\n          real_phone: true\\n        };\\n      }\\n    }\\n  } catch (e) {}\\n  var p = FQ_DEVICE_PROFILES[fqRandomInt(FQ_DEVICE_PROFILES.length)];\\n  return {\\n    brand: p.brand,\\n    mfg: p.mfg,\\n    model: p.model,\\n    os: p.os,\\n    api: p.api,\\n    rom: p.rom,\\n    real_phone: false\\n  };\\n}\\n\\nfunction fqEncryptDeviceRegister(plainBytes) {\\n  var rnd = fqRandomBytes(32);\\n  var fixedBytes = fqB64Decode(FQ_FIXED_STR_B64);\\n  var hashBytes = fqSha512Bytes(fqConcat([fqSha512Bytes(rnd), fixedBytes]));\\n  var k = fqSlice(hashBytes, 0, 16);\\n  var iv = fqSlice(hashBytes, 16, 32);\\n  var compressed = fqGzip(plainBytes);\\n  var hashedData = fqConcat([fqSha512Bytes(compressed), compressed]);\\n  var encrypted = fqAesCbcEncrypt(k, iv, hashedData);\\n  return fqConcat([[116, 99, 5, 16, 0, 0], rnd, encrypted]);\\n}\\n\\nfunction fqBuildProvisionQuery(dev, versionCode, extra) {\\n  var params = {\\n    device_id: dev.device_id,\\n    iid: dev.install_id,\\n    device_type: dev.device_type || \\\"Pixel 6\\\",\\n    aid: FQ_AID,\\n    app_name: \\\"novelapp\\\",\\n    channel: \\\"0\\\",\\n    device_platform: \\\"android\\\",\\n    os_version: \\\"0\\\",\\n    version_code: versionCode\\n  };\\n  if (extra) {\\n    for (var k in extra) {\\n      if (Object.prototype.hasOwnProperty.call(extra, k)) params[k] = extra[k];\\n    }\\n  }\\n  return fqBuildQuery(params);\\n}\\n\\nfunction fqBuildAppQuery(dev, extra) {\\n  var params = {\\n    iid: dev.install_id,\\n    device_id: dev.device_id,\\n    ac: \\\"wifi\\\",\\n    channel: \\\"43536163a\\\",\\n    aid: FQ_AID,\\n    app_name: \\\"novelapp\\\",\\n    version_code: \\\"70132\\\",\\n    version_name: \\\"7.0.1.32\\\",\\n    device_platform: \\\"android\\\",\\n    os: \\\"android\\\",\\n    ssmix: \\\"a\\\",\\n    os_version: String(dev.os_version || \\\"12\\\"),\\n    device_type: dev.device_type || \\\"Pixel 6\\\",\\n    device_brand: dev.device_brand || \\\"google\\\",\\n    update_version_code: \\\"70132\\\",\\n    manifest_version_code: \\\"70132\\\",\\n    pv_player: \\\"70132\\\"\\n  };\\n  if (extra) {\\n    for (var k in extra) {\\n      if (Object.prototype.hasOwnProperty.call(extra, k)) params[k] = extra[k];\\n    }\\n  }\\n  return fqBuildQuery(params);\\n}\\n\\nfunction fqRegisterDeviceDirect(env) {\\n  var profile = fqGetPhoneProfile();\\n  var genTime = new Date().getTime();\\n  var bodyObj = {\\n    magic_tag: \\\"ss_app_log\\\",\\n    header: {\\n      display_name: \\\"番茄免费小说\\\",\\n      aid: 1967,\\n      app_name: \\\"novelapp\\\",\\n      app_version: \\\"7.0.1.32\\\",\\n      version_code: 70132,\\n      update_version_code: 70132,\\n      manifest_version_code: 70132,\\n      channel: \\\"43536163a\\\",\\n      \\\"package\\\": \\\"com.dragon.read\\\",\\n      sdk_version: \\\"3.7.0-rc.25-fanqie-xiaoshuo\\\",\\n      sdk_target_version: 29,\\n      git_hash: \\\"711d1a7\\\",\\n      density_dpi: 440,\\n      display_density: \\\"xxhdpi\\\",\\n      resolution: \\\"1080x2400\\\",\\n      language: \\\"zh\\\",\\n      timezone: 8,\\n      access: \\\"wifi\\\",\\n      not_request_sender: 0,\\n      carrier: \\\"CHINA MOBILE\\\",\\n      mcc_mnc: \\\"46000\\\",\\n      region: \\\"CN\\\",\\n      tz_name: \\\"Asia/Shanghai\\\",\\n      tz_offset: 28800,\\n      sim_region: \\\"cn\\\",\\n      sim_serial_number: [],\\n      oaid_may_support: false,\\n      device_platform: \\\"android\\\",\\n      custom: { host_bit: 64, dragon_device_type: 0 },\\n      pre_installed_channel: \\\"\\\",\\n      is_system_app: 0,\\n      sdk_flavor: \\\"china\\\",\\n      guest_mode: 0,\\n      os: \\\"Android\\\",\\n      os_version: profile.os,\\n      os_api: profile.api,\\n      device_model: profile.model,\\n      device_brand: profile.brand,\\n      device_manufacturer: profile.mfg,\\n      cpu_abi: \\\"arm64-v8a\\\",\\n      release_build: fqRandomHex(7),\\n      cdid: fqUuid(),\\n      sig_hash: \\\"a4a27c2633195374c15651ffc3c4a497\\\",\\n      openudid: fqRandomHex(16),\\n      clientudid: fqUuid(),\\n      req_id: fqUuid(),\\n      rom: fqRandomHex(14).toUpperCase(),\\n      rom_version: profile.rom,\\n      apk_first_install_time: genTime - (30 + fqRandomInt(300)) * 86400000,\\n      ipv6_list: [\\n        { type: \\\"client_anpi\\\", value: \\\"::1\\\" },\\n        { type: \\\"client_anpi\\\", value: fqIpv6Local() },\\n        { type: \\\"client_anpi\\\", value: fqIpv6Local() }\\n      ]\\n    },\\n    _gen_time: genTime\\n  };\\n\\n  var encrypted = fqEncryptDeviceRegister(fqUtf8ToBytes(JSON.stringify(bodyObj)));\\n  var res = fqHttpPostBinary(\\n    FQ_REGISTER_URL,\\n    encrypted,\\n    {\\n      \\\"User-Agent\\\": \\\"okhttp/4.10.0\\\",\\n      \\\"Content-Type\\\": \\\"application/octet-stream; tt-data=a\\\"\\n    },\\n    env\\n  );\\n  if (res.status !== 200 || !res.text) {\\n    throw new Error(\\\"本机注册设备失败: HTTP \\\" + res.status);\\n  }\\n  var json = JSON.parse(res.text);\\n  if (!json || !json.device_id_str || !json.install_id_str) {\\n    throw new Error(\\\"本机注册设备返回无效: \\\" + String(res.text).slice(0, 160));\\n  }\\n  return {\\n    device_id: String(json.device_id_str),\\n    install_id: String(json.install_id_str),\\n    device_type: profile.model,\\n    device_brand: profile.brand,\\n    os_version: profile.os,\\n    real_phone: profile.real_phone,\\n    registered_at: genTime,\\n    verified_ok: false,\\n    auto_retry_count: 0,\\n    key_b64: \\\"\\\",\\n    keyver: 0,\\n    vip_expire_time: \\\"\\\"\\n  };\\n}\\n\\nfunction fqActivatePremiumDirect(dev, env) {\\n  try {\\n    var url = FQ_READING_BASE + \\\"/reading/user/privilege/add/v?\\\" + fqBuildProvisionQuery(dev, \\\"63932\\\", {\\n      manifest_version_code: \\\"63932\\\",\\n      update_version_code: \\\"63932\\\"\\n    });\\n    var bodyStr = '{\\\"add_count_daily\\\":0,\\\"amount\\\":2592000,\\\"privilege_id\\\":7210376203117531962,\\\"from\\\":8,\\\"unique_key\\\":\\\"' + new Date().getTime() + '\\\"}';\\n    var headers = fqSignRequest(url, fqUtf8ToBytes(bodyStr));\\n    headers[\\\"User-Agent\\\"] = FQ_APP_UA;\\n    headers[\\\"Content-Type\\\"] = \\\"application/json; charset=utf-8\\\";\\n    var res = fqHttpPostText(url, bodyStr, headers, env);\\n    if (res.status === 200 && res.text) {\\n      var j = JSON.parse(res.text);\\n      if (j && j.code === 0 && j.data && j.data.expire_time) {\\n        return String(j.data.expire_time);\\n      }\\n    }\\n  } catch (e) {}\\n  return \\\"\\\";\\n}\\n\\nfunction fqRegisterKeyPlainDirect(dev, env) {\\n  var url = FQ_APP_BASE + \\\"/crypt/registerkey?\\\" + fqBuildAppQuery(dev);\\n  var iv = fqUtf8ToBytes(fqRandomString(16));\\n  var idBytes8 = fqDecToBytesLE(dev.device_id, 8);\\n  var encrypted = fqAesCbcEncrypt(FQ_SHARED_KEY, iv, idBytes8);\\n  var plainBody = JSON.stringify({ content: fqB64Encode(fqConcat([iv, encrypted])) });\\n  var headers = fqSignRequest(url, fqUtf8ToBytes(plainBody));\\n  headers[\\\"User-Agent\\\"] = FQ_APP_UA;\\n  headers[\\\"Content-Type\\\"] = \\\"application/json; charset=utf-8\\\";\\n\\n  var res = fqHttpPostText(url, plainBody, headers, env);\\n  if (res.status !== 200 || !res.text) {\\n    throw new Error(\\\"本机刷新密钥失败: HTTP \\\" + res.status);\\n  }\\n  var json = JSON.parse(res.text);\\n  var encKeyB64 = json && json.data ? json.data.key : \\\"\\\";\\n  if (!encKeyB64) {\\n    throw new Error(\\\"密钥响应缺少 key: \\\" + String(res.text).slice(0, 160));\\n  }\\n  var encKeyBuf = fqB64Decode(encKeyB64);\\n  var decKey = fqAesCbcDecrypt(FQ_SHARED_KEY, fqSlice(encKeyBuf, 0, 16), fqSlice(encKeyBuf, 16));\\n  return {\\n    key_b64: fqB64Encode(decKey),\\n    keyver: Number(json.data.keyver || 0)\\n  };\\n}\\n\\nfunction fqRegisterKeyGzipDirect(dev, env) {\\n  var url = FQ_READING_BASE + \\\"/reading/crypt/registerkey?\\\" + fqBuildProvisionQuery(dev, \\\"6.3.9.32\\\");\\n  var idBytes = fqDecTo16BytesLE(dev.device_id);\\n  var iv = fqRandomBytes(16);\\n  var encrypted = fqAesCbcEncrypt(FQ_SHARED_KEY, iv, idBytes);\\n  var plainBody = JSON.stringify({ content: fqB64Encode(fqConcat([iv, encrypted])) });\\n  var gzipped = fqGzip(fqUtf8ToBytes(plainBody));\\n  var headers = fqSignRequest(url, gzipped);\\n  headers[\\\"User-Agent\\\"] = FQ_APP_UA;\\n  headers[\\\"Content-Type\\\"] = \\\"application/json; charset=utf-8\\\";\\n  headers[\\\"Content-Encoding\\\"] = \\\"gzip\\\";\\n\\n  var res = fqHttpPostBinary(url, gzipped, headers, env);\\n  if (res.status !== 200 || !res.text) {\\n    throw new Error(\\\"本机注册密钥失败: HTTP \\\" + res.status);\\n  }\\n  var json = JSON.parse(res.text);\\n  var encKeyB64 = json && json.data ? json.data.key : \\\"\\\";\\n  if (!encKeyB64) {\\n    throw new Error(\\\"密钥注册响应缺少 key: \\\" + String(res.text).slice(0, 160));\\n  }\\n  var encKeyBuf = fqB64Decode(encKeyB64);\\n  var decKey = fqAesCbcDecrypt(FQ_SHARED_KEY, fqSlice(encKeyBuf, 0, 16), fqSlice(encKeyBuf, 16));\\n  return {\\n    key_b64: fqB64Encode(decKey),\\n    keyver: Number(json.data.keyver || 0)\\n  };\\n}\\n\\nfunction fqRegisterKeyDirect(dev, env, preferPlain) {\\n  if (preferPlain) {\\n    try {\\n      return fqRegisterKeyPlainDirect(dev, env);\\n    } catch (e1) {\\n      return fqRegisterKeyGzipDirect(dev, env);\\n    }\\n  }\\n  try {\\n    return fqRegisterKeyGzipDirect(dev, env);\\n  } catch (e2) {\\n    return fqRegisterKeyPlainDirect(dev, env);\\n  }\\n}\\n\\n// -------------------- Device Storage (Explicit ctx: cache + source.getVariable) --------------------\\n\\nfunction fqReadSourceVarObj(env) {\\n  try {\\n    if (env && env.source && typeof env.source.getVariable === \\\"function\\\") {\\n      var raw = env.source.getVariable();\\n      if (raw && String(raw).replace(/^\\\\s+|\\\\s+$/g, \\\"\\\") !== \\\"\\\") {\\n        var parsed = JSON.parse(String(raw));\\n        if (parsed && typeof parsed === \\\"object\\\") return parsed;\\n      }\\n    }\\n  } catch (e) {}\\n  return {};\\n}\\n\\nfunction fqWriteSourceVarObj(obj, env) {\\n  try {\\n    if (env && env.source && typeof env.source.setVariable === \\\"function\\\") {\\n      env.source.setVariable(JSON.stringify(obj));\\n    }\\n  } catch (e) {}\\n}\\n\\nfunction fqLoadDevice(ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  var sv = fqReadSourceVarObj(env);\\n  if (sv && sv.manual_device && sv.manual_device.device_id && sv.manual_device.install_id) {\\n    var md = sv.manual_device;\\n    var cachedManual = null;\\n    try {\\n      if (env.cache && typeof env.cache.get === \\\"function\\\") {\\n        var cm = env.cache.get(FQ_CACHE_DEV_KEY);\\n        if (cm) cachedManual = JSON.parse(String(cm));\\n      }\\n    } catch (e) {}\\n    return {\\n      device_id: String(md.device_id),\\n      install_id: String(md.install_id),\\n      device_type: String(md.device_type || \\\"Pixel 6\\\"),\\n      device_brand: String(md.device_brand || \\\"google\\\"),\\n      os_version: String(md.os_version || \\\"13\\\"),\\n      manual: true,\\n      registered_at: cachedManual && cachedManual.device_id === String(md.device_id) ? (cachedManual.registered_at || 0) : 0,\\n      verified_ok: cachedManual && cachedManual.device_id === String(md.device_id) ? Boolean(cachedManual.verified_ok) : false,\\n      key_b64: cachedManual && cachedManual.device_id === String(md.device_id) ? String(cachedManual.key_b64 || \\\"\\\") : String(md.key_b64 || \\\"\\\"),\\n      keyver: cachedManual && cachedManual.device_id === String(md.device_id) ? Number(cachedManual.keyver || 0) : Number(md.keyver || 0),\\n      vip_expire_time: cachedManual && cachedManual.device_id === String(md.device_id) ? String(cachedManual.vip_expire_time || \\\"\\\") : \\\"\\\"\\n    };\\n  }\\n  try {\\n    if (env.cache && typeof env.cache.get === \\\"function\\\") {\\n      var raw = env.cache.get(FQ_CACHE_DEV_KEY);\\n      if (raw) {\\n        var d = JSON.parse(String(raw));\\n        if (d && d.device_id && d.install_id) return d;\\n      }\\n    }\\n  } catch (e) {}\\n  if (sv && sv._fq_direct_device && sv._fq_direct_device.device_id && sv._fq_direct_device.install_id) {\\n    try {\\n      if (env.cache && typeof env.cache.put === \\\"function\\\") {\\n        env.cache.put(FQ_CACHE_DEV_KEY, JSON.stringify(sv._fq_direct_device), 0);\\n      }\\n    } catch (e) {}\\n    return sv._fq_direct_device;\\n  }\\n  return null;\\n}\\n\\nfunction fqSaveDevice(dev, ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  try {\\n    if (env.cache && typeof env.cache.put === \\\"function\\\") {\\n      env.cache.put(FQ_CACHE_DEV_KEY, JSON.stringify(dev), 0);\\n    }\\n  } catch (e) {}\\n  if (!dev.manual) {\\n    var sv = fqReadSourceVarObj(env);\\n    sv._fq_direct_device = dev;\\n    fqWriteSourceVarObj(sv, env);\\n  }\\n}\\n\\nfunction fqClearDevice(ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  try {\\n    if (env.cache && typeof env.cache.delete === \\\"function\\\") {\\n      env.cache.delete(FQ_CACHE_DEV_KEY);\\n    }\\n  } catch (e) {}\\n  var sv = fqReadSourceVarObj(env);\\n  if (sv && Object.prototype.hasOwnProperty.call(sv, \\\"_fq_direct_device\\\")) {\\n    delete sv._fq_direct_device;\\n    fqWriteSourceVarObj(sv, env);\\n  }\\n}\\n\\nfunction fqProvisionNewDevice(prevAutoRetry, ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  var dev = fqRegisterDeviceDirect(env);\\n  dev.auto_retry_count = Number(prevAutoRetry || 0);\\n  dev.vip_expire_time = fqActivatePremiumDirect(dev, env);\\n  var keyRes = fqRegisterKeyDirect(dev, env, false);\\n  dev.key_b64 = keyRes.key_b64;\\n  dev.keyver = keyRes.keyver;\\n  fqSaveDevice(dev, env);\\n  return dev;\\n}\\n\\nfunction fqEnsureDevice(forceNew, ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  var existing = fqLoadDevice(env);\\n  if (!forceNew && existing && existing.device_id && existing.install_id) {\\n    if (!existing.key_b64) {\\n      var kr = fqRegisterKeyDirect(existing, env, true);\\n      existing.key_b64 = kr.key_b64;\\n      existing.keyver = kr.keyver;\\n      fqSaveDevice(existing, env);\\n    }\\n    return existing;\\n  }\\n  return fqProvisionNewDevice(0, env);\\n}\\n\\nfunction fqRefreshDeviceKey(dev, ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  var kr = fqRegisterKeyDirect(dev, env, true);\\n  dev.key_b64 = kr.key_b64;\\n  dev.keyver = kr.keyver;\\n  fqSaveDevice(dev, env);\\n  return dev;\\n}\\n\\n// -------------------- Chapter Decryption & Formatting --------------------\\n\\nfunction fqDecryptChapter(encryptedB64, rawData, keyBytes) {\\n  if (!encryptedB64 || encryptedB64 === \\\"Invalid\\\") {\\n    throw new Error(\\\"章节密文无效 (Invalid)\\\");\\n  }\\n  if (!keyBytes || keyBytes.length === 0) {\\n    throw new Error(\\\"本机解密密钥缺失\\\");\\n  }\\n  var buf = fqB64Decode(encryptedB64);\\n  if (buf.length <= 16) {\\n    throw new Error(\\\"章节密文长度异常 (\\\" + buf.length + \\\")\\\");\\n  }\\n  var iv = fqSlice(buf, 0, 16);\\n  var cipher = fqSlice(buf, 16);\\n  var decrypted = fqAesCbcDecrypt(keyBytes, iv, cipher);\\n  if (rawData && Number(rawData.compress_status) === 1) {\\n    decrypted = fqGunzip(decrypted);\\n  }\\n  var plain = fqBytesToUtf8(decrypted);\\n  var trimmed = plain.replace(/^\\\\s+/, \\\"\\\");\\n  if (trimmed.indexOf(\\\"<\\\") === 0) return plain;\\n  try {\\n    return JSON.parse(plain);\\n  } catch (e) {\\n    return plain;\\n  }\\n}\\n\\nfunction fqDecodeEntities(str) {\\n  if (!str) return \\\"\\\";\\n  var map = {\\n    \\\"&nbsp;\\\": \\\" \\\", \\\"&lt;\\\": \\\"<\\\", \\\"&gt;\\\": \\\">\\\", \\\"&amp;\\\": \\\"&\\\",\\n    \\\"&quot;\\\": '\\\"', \\\"&#39;\\\": \\\"'\\\", \\\"&apos;\\\": \\\"'\\\",\\n    \\\"&mdash;\\\": \\\"—\\\", \\\"&ndash;\\\": \\\"–\\\", \\\"&hellip;\\\": \\\"…\\\",\\n    \\\"&ldquo;\\\": \\\"“\\\", \\\"&rdquo;\\\": \\\"”\\\", \\\"&lsquo;\\\": \\\"‘\\\", \\\"&rsquo;\\\": \\\"’\\\"\\n  };\\n  return str\\n    .replace(/&(?:nbsp|lt|gt|amp|quot|#39|apos|mdash|ndash|hellip|ldquo|rdquo|lsquo|rsquo);/g, function(m) {\\n      return map[m] || m;\\n    })\\n    .replace(/&#(\\\\d+);/g, function(m, dec) {\\n      var code = parseInt(dec, 10);\\n      return isNaN(code) ? m : String.fromCharCode(code);\\n    })\\n    .replace(/&#x([0-9a-fA-F]+);/g, function(m, hx) {\\n      var code = parseInt(hx, 16);\\n      return isNaN(code) ? m : String.fromCharCode(code);\\n    });\\n}\\n\\nfunction fqHtmlToPlainText(html, title) {\\n  if (typeof html !== \\\"string\\\" || !html) return \\\"\\\";\\n  var src = html;\\n  var art = src.match(/<article\\\\b[^>]*>([\\\\s\\\\S]*?)<\\\\/article>/i);\\n  if (art) {\\n    src = art[1];\\n  } else {\\n    var bd = src.match(/<body\\\\b[^>]*>([\\\\s\\\\S]*?)<\\\\/body>/i);\\n    if (bd) src = bd[1];\\n  }\\n  src = src\\n    .replace(/<(script|style|head)\\\\b[^>]*>[\\\\s\\\\S]*?<\\\\/\\\\1>/gi, \\\"\\\")\\n    .replace(/<link\\\\b[^>]*>/gi, \\\"\\\")\\n    .replace(/<br\\\\s*\\\\/?>/gi, \\\"\\\\n\\\")\\n    .replace(/<\\\\/(p|div|h[1-6]|li|blockquote|section|aside|tr|header)>/gi, \\\"\\\\n\\\")\\n    .replace(/<(p|div|h[1-6]|li|blockquote|section|aside|tr|header)\\\\b[^>]*>/gi, \\\"\\\\n\\\");\\n\\n  var rawText = fqDecodeEntities(src.replace(/<[^>]+>/g, \\\"\\\"));\\n  var rawLines = rawText.split(/\\\\r?\\\\n/);\\n  var lines = [];\\n  for (var i = 0; i < rawLines.length; i++) {\\n    var line = rawLines[i].replace(/\\\\u3000+/g, \\\" \\\").replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n    if (line) lines.push(line);\\n  }\\n  if (title && lines.length > 1) {\\n    var normTitle = String(title).replace(/\\\\s+/g, \\\"\\\");\\n    var first = lines[0].replace(/\\\\s+/g, \\\"\\\");\\n    if (first === normTitle || first.indexOf(normTitle) >= 0) lines.shift();\\n  }\\n  return lines.join(\\\"\\\\n\\\\n\\\");\\n}\\n\\nfunction fqFormatDecrypted(rawData, decrypted) {\\n  if (decrypted && typeof decrypted === \\\"object\\\" && decrypted.picInfos && decrypted.picInfos.length) {\\n    var imgs = [];\\n    for (var i = 0; i < decrypted.picInfos.length; i++) {\\n      var pic = decrypted.picInfos[i];\\n      var imgUrl = decrypted.encrypt && decrypted.encrypt_key\\n        ? (FQ_EDGE_BASE + \\\"/api/comic/image?url=\\\" + encodeURIComponent(pic.picUrl) + \\\"&key=\\\" + encodeURIComponent(decrypted.encrypt_key))\\n        : pic.picUrl;\\n      imgs.push('<img src=\\\"' + imgUrl + '\\\">');\\n    }\\n    return imgs.join(\\\"\\\\n\\\");\\n  }\\n  if (typeof decrypted === \\\"string\\\") {\\n    if (/<img\\\\b/i.test(decrypted)) return decrypted;\\n    var title = (rawData && rawData.novel_data && rawData.novel_data.title) || (rawData && rawData.title) || \\\"\\\";\\n    return fqHtmlToPlainText(decrypted, title);\\n  }\\n  return \\\"\\\";\\n}\\n\\n// -------------------- Legado Entry Points --------------------\\n\\nfunction fqMakeChapterDataUrl(itemId) {\\n  // Legado (OkHttp) only accepts http/https, so data: URLs fail with \\\"Expected URL scheme\\\".\\n  // Point at a tiny cacheable EdgeOne echo endpoint; item_id is also parsed from the URL itself.\\n  return FQ_EDGE_BASE + \\\"/api/direct/chapter?item_id=\\\" + encodeURIComponent(String(itemId));\\n}\\n\\nfunction fqExtractItemId(input) {\\n  if (input === undefined || input === null) return \\\"\\\";\\n  var s = String(input).replace(/^\\\\s+|\\\\s+$/g, \\\"\\\");\\n  if (!s) return \\\"\\\";\\n  if (/^[0-9]{6,}$/.test(s)) return s;\\n  if (s.indexOf(\\\"data:\\\") === 0) {\\n    var idx = s.indexOf(\\\"base64,\\\");\\n    if (idx >= 0) {\\n      try {\\n        s = fqBytesToUtf8(fqB64Decode(s.substring(idx + 7)));\\n      } catch (e) {}\\n    }\\n  }\\n  if (s.indexOf(\\\"{\\\") === 0) {\\n    try {\\n      var o = JSON.parse(s);\\n      if (o && o.item_id) return String(o.item_id);\\n      if (o && o.data && o.data.item_id) return String(o.data.item_id);\\n    } catch (e) {}\\n  }\\n  var m = s.match(/[?&]item_id=([0-9]+)/);\\n  if (m) return m[1];\\n  var m2 = s.match(/\\\"item_id\\\"\\\\s*:\\\\s*\\\"?([0-9]+)\\\"?/);\\n  return m2 ? m2[1] : \\\"\\\";\\n}\\n\\nfunction fqBuildDirectChapterReq(itemId, dev) {\\n  var q = fqBuildAppQuery(dev, { item_id: String(itemId), req_type: \\\"1\\\" });\\n  var fullUrl = FQ_APP_BASE + \\\"/reader/full/v?\\\" + q;\\n  var headers = fqSignRequest(fullUrl, null);\\n  headers[\\\"User-Agent\\\"] = FQ_APP_UA;\\n  return { url: fullUrl, headers: headers };\\n}\\n\\nfunction fqDirectFetchChapterRaw(itemId, dev, env) {\\n  var req = fqBuildDirectChapterReq(itemId, dev);\\n  return fqHttpGetText(req.url, req.headers, env);\\n}\\n\\nfunction fqFetchAndDecryptChapter(rawResult, ctx) {\\n  var env = fqResolveEnv(ctx, this);\\n  var baseUrl = ctx && ctx.baseUrl ? String(ctx.baseUrl) : \\\"\\\";\\n  var chUrl = ctx && ctx.chapter && ctx.chapter.url ? String(ctx.chapter.url) : \\\"\\\";\\n  var itemId = fqExtractItemId(rawResult) || fqExtractItemId(baseUrl) || fqExtractItemId(chUrl);\\n  if (!itemId) {\\n    throw new Error(\\\"无法解析章节 item_id (raw=\\\" + String(rawResult || \\\"\\\").slice(0, 80) + \\\")\\\");\\n  }\\n\\n  var dev = fqEnsureDevice(false, env);\\n  var refreshedKey = false;\\n  var triedReregister = false;\\n\\n  for (var attempt = 0; attempt < 3; attempt++) {\\n    var resp = fqDirectFetchChapterRaw(itemId, dev, env);\\n    var text = String(resp && resp.text ? resp.text : \\\"\\\");\\n\\n    if (!text || text.replace(/^\\\\s+|\\\\s+$/g, \\\"\\\") === \\\"\\\") {\\n      if (!triedReregister && !dev.manual) {\\n        var now = new Date().getTime();\\n        var canFirstRetry = !dev.verified_ok && Number(dev.auto_retry_count || 0) < 2;\\n        var cooldownReady = !dev.registered_at || (now - Number(dev.registered_at)) >= FQ_REG_COOLDOWN_MS;\\n        if (canFirstRetry || cooldownReady) {\\n          triedReregister = true;\\n          dev = fqProvisionNewDevice(canFirstRetry ? Number(dev.auto_retry_count || 0) + 1 : 0, env);\\n          refreshedKey = false;\\n          continue;\\n        }\\n      }\\n      throw new Error(\\\"番茄直连 /reader/full/v 返回空响应（本机设备=\\\" + dev.device_id + \\\"）。可切换 4G/Wi-Fi 或在书源右上角「登录 -> 本机重新注册设备」重试。\\\");\\n    }\\n\\n    var resJson;\\n    try {\\n      resJson = JSON.parse(text);\\n    } catch (e) {\\n      throw new Error(\\\"番茄直连返回非 JSON 内容: \\\" + text.replace(/\\\\s+/g, \\\" \\\").slice(0, 120));\\n    }\\n\\n    if (resJson && resJson.code !== undefined && Number(resJson.code) !== 0) {\\n      throw new Error(\\\"番茄上游返回错误 (code=\\\" + resJson.code + (resJson.message ? \\\": \\\" + resJson.message : \\\"\\\") + \\\")\\\");\\n    }\\n\\n    var data = resJson ? resJson.data : null;\\n    if (!data || typeof data !== \\\"object\\\") {\\n      throw new Error(\\\"番茄上游未返回章节数据 (item_id=\\\" + itemId + \\\")\\\");\\n    }\\n    if (data.code !== undefined && Number(data.code) !== 0) {\\n      throw new Error(\\\"章节获取失败 (code=\\\" + data.code + (data.message ? \\\": \\\" + data.message : \\\"\\\") + \\\")\\\");\\n    }\\n\\n    var keyMismatch = data.content === \\\"Invalid\\\" || (data.key_version !== undefined && Number(data.key_version) !== Number(dev.keyver));\\n    if (keyMismatch && !refreshedKey) {\\n      refreshedKey = true;\\n      dev = fqRefreshDeviceKey(dev, env);\\n      continue;\\n    }\\n\\n    if (!data.content || typeof data.content !== \\\"string\\\" || data.content === \\\"Invalid\\\") {\\n      throw new Error(\\\"上游返回无效章节密文 (item_id=\\\" + itemId + \\\")\\\");\\n    }\\n\\n    try {\\n      var decrypted = fqDecryptChapter(data.content, data, fqB64Decode(dev.key_b64));\\n      if (!dev.verified_ok) {\\n        dev.verified_ok = true;\\n        dev.auto_retry_count = 0;\\n        fqSaveDevice(dev, env);\\n      }\\n      return fqFormatDecrypted(data, decrypted);\\n    } catch (err) {\\n      if (!refreshedKey) {\\n        refreshedKey = true;\\n        dev = fqRefreshDeviceKey(dev, env);\\n        var dec2 = fqDecryptChapter(data.content, data, fqB64Decode(dev.key_b64));\\n        if (!dev.verified_ok) {\\n          dev.verified_ok = true;\\n          dev.auto_retry_count = 0;\\n          fqSaveDevice(dev, env);\\n        }\\n        return fqFormatDecrypted(data, dec2);\\n      }\\n      throw err;\\n    }\\n  }\\n\\n  throw new Error(\\\"本机直连获取正文失败 (item_id=\\\" + itemId + \\\")\\\");\\n}\\n\\nfunction fqFmtTime(ts) {\\n  if (!ts) return \\\"-\\\";\\n  var d = new Date(Number(ts));\\n  if (isNaN(d.getTime())) return String(ts);\\n  function p(n) { return n < 10 ? \\\"0\\\" + n : String(n); }\\n  return d.getFullYear() + \\\"-\\\" + p(d.getMonth() + 1) + \\\"-\\\" + p(d.getDate()) + \\\" \\\" + p(d.getHours()) + \\\":\\\" + p(d.getMinutes()) + \\\":\\\" + p(d.getSeconds());\\n}\\n\",\"lastUpdateTime\":1797467882522,\"loginUi\":\"[\\n  {\\n    \\\"name\\\": \\\"查看本机设备状态\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"showLocalDevice()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  },\\n  {\\n    \\\"name\\\": \\\"本机重新注册设备\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"reregisterLocalDevice()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  },\\n  {\\n    \\\"name\\\": \\\"刷新本机解密密钥\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"refreshLocalKey()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  },\\n  {\\n    \\\"name\\\": \\\"清除本机设备缓存\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"clearLocalDevice()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  },\\n  {\\n    \\\"name\\\": \\\"检测 EdgeOne 联通性\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"checkEdgeHealth()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  },\\n  {\\n    \\\"name\\\": \\\"清除分类缓存\\\",\\n    \\\"type\\\": \\\"button\\\",\\n    \\\"action\\\": \\\"clearCatCache()\\\",\\n    \\\"style\\\": {\\n      \\\"layout_flexGrow\\\": 1,\\n      \\\"layout_flexBasisPercent\\\": 0.48\\n    }\\n  }\\n]\",\"loginUrl\":\"function fqLoginEnv() {\\n  return {\\n    source: typeof source !== 'undefined' ? source : null,\\n    cache: typeof cache !== 'undefined' ? cache : null,\\n    java: typeof java !== 'undefined' ? java : null\\n  };\\n}\\nfunction login() {\\n  showLocalDevice();\\n}\\nfunction showLocalDevice() {\\n  try {\\n    var dev = fqLoadDevice(fqLoginEnv());\\n    if (!dev) {\\n      java.longToast(\\\"本机尚未注册直连设备\\\\n阅读任意章节时将自动用手机网络完成注册，或点击「本机重新注册设备」立即初始化。\\\");\\n      return;\\n    }\\n    var srcLabel = dev.manual ? \\\"书源变量手动指定\\\" : (dev.real_phone ? \\\"本机真实硬件指纹\\\" : \\\"内置虚拟硬件指纹\\\");\\n    java.longToast(\\n      \\\"本机直连设备状态 (方案 2B)\\\\n\\\" +\\n      \\\"来源: \\\" + srcLabel + \\\"\\\\n\\\" +\\n      \\\"机型: \\\" + (dev.device_brand || \\\"-\\\") + \\\" \\\" + (dev.device_type || \\\"-\\\") + \\\" (Android \\\" + (dev.os_version || \\\"-\\\") + \\\")\\\\n\\\" +\\n      \\\"Device ID: \\\" + dev.device_id + \\\"\\\\n\\\" +\\n      \\\"Install ID: \\\" + dev.install_id + \\\"\\\\n\\\" +\\n      \\\"密钥版本: \\\" + (dev.keyver || \\\"未注册\\\") + (dev.key_b64 ? \\\" (已就绪)\\\" : \\\" (缺失)\\\") + \\\"\\\\n\\\" +\\n      \\\"验活状态: \\\" + (dev.verified_ok ? \\\"已验证可用\\\" : \\\"待首章验证\\\") + \\\"\\\\n\\\" +\\n      \\\"注册时间: \\\" + fqFmtTime(dev.registered_at)\\n    );\\n  } catch (e) {\\n    java.longToast(\\\"读取本机设备失败: \\\" + e);\\n  }\\n}\\nfunction reregisterLocalDevice() {\\n  try {\\n    java.toast(\\\"正在通过手机网络直连番茄注册设备与密钥…\\\");\\n    var dev = fqEnsureDevice(true, fqLoginEnv());\\n    java.longToast(\\n      \\\"本机直连设备注册成功！\\\\n\\\" +\\n      \\\"机型: \\\" + (dev.device_brand || \\\"-\\\") + \\\" \\\" + (dev.device_type || \\\"-\\\") + (dev.real_phone ? \\\" (真机)\\\" : \\\"\\\") + \\\"\\\\n\\\" +\\n      \\\"Device ID: \\\" + dev.device_id + \\\"\\\\n\\\" +\\n      \\\"Install ID: \\\" + dev.install_id + \\\"\\\\n\\\" +\\n      \\\"密钥版本: \\\" + (dev.keyver || \\\"-\\\") + \\\"\\\\n\\\" +\\n      \\\"特权到期: \\\" + (dev.vip_expire_time || \\\"-\\\")\\n    );\\n  } catch (e) {\\n    java.longToast(\\\"本机注册失败: \\\" + e);\\n  }\\n}\\nfunction refreshLocalKey() {\\n  try {\\n    var env = fqLoginEnv();\\n    var dev = fqLoadDevice(env);\\n    if (!dev) {\\n      reregisterLocalDevice();\\n      return;\\n    }\\n    java.toast(\\\"正在刷新本机解密密钥…\\\");\\n    dev = fqRefreshDeviceKey(dev, env);\\n    java.longToast(\\\"本机解密密钥刷新成功\\\\nDevice ID: \\\" + dev.device_id + \\\"\\\\n密钥版本: \\\" + (dev.keyver || \\\"-\\\"));\\n  } catch (e) {\\n    java.longToast(\\\"刷新密钥失败: \\\" + e);\\n  }\\n}\\nfunction clearLocalDevice() {\\n  try {\\n    fqClearDevice(fqLoginEnv());\\n    java.toast(\\\"已清除本机直连设备与密钥缓存\\\");\\n  } catch (e) {\\n    java.toast(\\\"清除失败: \\\" + e);\\n  }\\n}\\nfunction checkEdgeHealth() {\\n  try {\\n    var raw = java.ajax(FQ_EDGE_BASE + \\\"/api/health\\\");\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      java.longToast(\\\"EdgeOne 搜索/目录服务正常\\\\n地址: \\\" + FQ_EDGE_BASE + \\\"\\\\n说明: 本书源正文由手机本机直连签名解密，不消耗 EdgeOne 章节代理配额\\\");\\n    } else {\\n      java.longToast(\\\"EdgeOne 健康检查异常: \\\" + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) {\\n    java.longToast(\\\"EdgeOne 请求失败: \\\" + e);\\n  }\\n}\\nfunction clearCatCache() {\\n  try {\\n    cache.delete(\\\"fq_edge_app_cats_v3_0\\\");\\n    cache.delete(\\\"fq_edge_app_cats_v3_1\\\");\\n    cache.delete(\\\"fq_exp_gender\\\");\\n    cache.delete(\\\"fq_exp_cat\\\");\\n    java.refreshExplore();\\n    java.toast(\\\"分类缓存已清除并刷新发现页\\\");\\n  } catch (e) {\\n    java.toast(\\\"清除失败: \\\" + e);\\n  }\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"@js:\\nvar lines = [];\\nvar ut = java.getString('$.update_time');\\nif (ut) lines.push('🔖 更新时间：' + ut);\\nvar cc = Number(java.getString('$.chapter_count') || 0);\\nif (cc > 0) lines.push('📑 章节总数：' + cc + ' 章');\\nvar rc = Number(java.getString('$.read_count') || 0);\\nif (rc > 0) lines.push('📖 在读人数：' + (rc >= 10000 ? (rc / 10000).toFixed(2) + '万' : String(rc)));\\nvar roles = java.getString('$.roles[*]');\\nif (roles) lines.push('👤 主要角色：' + String(roles).replace(/\\\\n+/g, '、'));\\nvar summary = java.getString('$.summary');\\nif (summary) lines.push('🏷️ 简介：\\\\n' + summary);\\nvar cp = java.getString('$.copyright');\\nif (cp) lines.push('📍 ' + cp);\\nlines.join('\\\\n');\",\"kind\":\"@js:\\nvar tags = [];\\nvar cats = String(java.getString('$.categories[*]') || '').split('\\\\n');\\nfor (var i = 0; i < cats.length; i++) {\\n  var c = cats[i].trim();\\n  if (c) tags.push(c);\\n}\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim();\\nif (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\",\"wordCount\":\"$.word_number\"},\"ruleContent\":{\"content\":\"<js>\\nfqFetchAndDecryptChapter(result, {\\n  source: typeof source !== 'undefined' ? source : null,\\n  cache: typeof cache !== 'undefined' ? cache : null,\\n  java: typeof java !== 'undefined' ? java : null,\\n  baseUrl: typeof baseUrl !== 'undefined' ? baseUrl : '',\\n  chapter: typeof chapter !== 'undefined' ? chapter : null\\n});\\n</js>\",\"replaceRegex\":\"##收听有声版\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar g = String(java.getString('$.gender') || '').trim();\\nif (g === '1') tags.push('男频');\\nelse if (g === '0') tags.push('女频');\\nelse if (g === '2') tags.push('出版');\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\nvar sub = String(java.getString('$.sub_info') || '').trim();\\nif (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim();\\nif (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim();\\nif (st && st !== '未知') tags.push(st);\\nvar score = String(java.getString('$.score') || '').trim();\\nif (score && Number(score) > 0) tags.push(score + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\nvar parts = [];\\nif (t) parts.push(t);\\nif (u) parts.push(u.slice(0, 10));\\nparts.join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar defaultVariable = {\\n  volume: {\\n    status: false,\\n    mode: 1,\\n    spacer: ' | ',\\n    emptyVolumeName: {\\n      action: false,\\n      replace: '第一卷：默认'\\n    },\\n    onlyOneShow: false\\n  }\\n};\\nvar variable = defaultVariable;\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null)\\n    ? book.getVariable('custom')\\n    : source.getVariable();\\n  if (rawVar != '' && rawVar != null) {\\n    var parsed = JSON.parse(rawVar);\\n    if (parsed && parsed.volume) variable = parsed;\\n  }\\n} catch (err) {\\n  java.log(err);\\n}\\n\\nvar json;\\ntry {\\n  json = JSON.parse(result);\\n} catch (e) {\\n  var preview = String(result || '空响应').replace(/\\\\s+/g, ' ').slice(0, 120);\\n  throw new Error('目录接口返回非JSON响应: ' + preview);\\n}\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取目录失败');\\n}\\nvar data = json.data;\\nvar volumes = Array.isArray(data.volume_list) ? data.volume_list : [];\\nvar chapters = [];\\nvar showVol = variable.volume && variable.volume.status === true;\\nvar volMode = variable.volume ? variable.volume.mode : 1;\\nvar onlyOneShow = variable.volume && variable.volume.onlyOneShow;\\nvar spacer = (variable.volume && variable.volume.spacer) || ' | ';\\nvar emptyRule = variable.volume && variable.volume.emptyVolumeName;\\n\\nfunction resolveVolName(name) {\\n  var v = name || '';\\n  if (v === '' && emptyRule && emptyRule.action === 'replace' && emptyRule.replace) {\\n    return String(emptyRule.replace);\\n  }\\n  return v;\\n}\\n\\nif (volumes.length > 0) {\\n  for (var i = 0; i < volumes.length; i++) {\\n    var vol = volumes[i];\\n    var volTitle = resolveVolName(vol.title);\\n    var list = Array.isArray(vol.chapter_list) ? vol.chapter_list : [];\\n    if (showVol && volMode === 1 && (volumes.length !== 1 || onlyOneShow) && volTitle) {\\n      chapters.push({ title: volTitle, isVolume: true, url: '' });\\n    }\\n    for (var j = 0; j < list.length; j++) {\\n      var c = list[j];\\n      var title = String(c.title || '');\\n      if (showVol && volMode === 2 && volTitle && (volumes.length !== 1 || onlyOneShow)) {\\n        title = volTitle + spacer + title;\\n      }\\n      var infoParts = [];\\n      if (c.update_time) infoParts.push(c.update_time);\\n      if (c.char_count > 0) infoParts.push(c.char_count + '字');\\n      chapters.push({\\n        title: title,\\n        url: fqMakeChapterDataUrl(c.item_id),\\n        updateTime: infoParts.join(' · '),\\n        isVolume: false\\n      });\\n    }\\n  }\\n} else if (Array.isArray(data.chapter_list)) {\\n  for (var k = 0; k < data.chapter_list.length; k++) {\\n    var ch = data.chapter_list[k];\\n    chapters.push({\\n      title: String(ch.title || ''),\\n      url: fqMakeChapterDataUrl(ch.item_id),\\n      updateTime: ch.update_time || '',\\n      isVolume: false\\n    });\\n  }\\n}\\nchapters\\n</js>\",\"chapterName\":\"title##正文卷\\\\.|正文\\\\.|VIP章节\\\\.|免费章节\\\\.|VIP卷\\\\.|默认卷\\\\.|章节目录\\\\.|最新章节\\\\.|[\\\\(（【].*?[求更谢乐发订/万架字票合补加].*?[】）\\\\)]\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&tab_type=1\",\"weight\":0}]";
const LEGADO_E_TEMPLATE_JSON = "[{\"bookSourceComment\":\"\\n专为 Luoyacheng/legado-E（阅读 Sigma）打造的「番茄小说 · 文本」书源（EdgeOne 转发，默认 App 端并兼容 Web 端）。\\n1. 支持小说/出版分类与榜单、搜索与正文解密，保留全部 App 端真实筛选参数（性别/分类/状态/字数/排序）。\\n2. 配套同组书源「番茄漫画」「番茄听书」「番茄短剧」分别对应 legado-E 的 图片(2)/音频(1)/视频(4) 类型，一次导入即可全品类使用。\\n3. 右上角「登录」按钮可检测 EdgeOne 状态、刷新虚拟设备、清除分类缓存。\",\"bookSourceGroup\":\"番茄EdgeOne-E\",\"bookSourceName\":\"番茄小说 · 文本 (EdgeOne-E)\",\"bookSourceType\":0,\"bookSourceUrl\":\"https://fq.smallyoung.cn#e-novel\",\"customButton\":false,\"customOrder\":0,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&limit=30\\\";\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},wc={'不限':'all','30万以内':'lt30','30万以上':'gt30','50万以上':'gt50','100万以上':'gt100','200万以上':'gt200','300万以上':'gt300'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',b='',c='';try{a=String(infoMap['状态']||'');b=String(infoMap['字数']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(wc[b]!=null)r+='&word_count='+wc[b];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\nvar genderSel = \\\"\\\", catSel = \\\"\\\";\\ntry { var cg = cache.get(\\\"fqe_novel_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\ntry { var cc = cache.get(\\\"fqe_novel_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\nif (!genderSel) { try { genderSel = String(infoMap[\\\"性别\\\"] || \\\"\\\"); } catch (e) {} }\\nif (!catSel) { try { catSel = String(infoMap[\\\"分类\\\"] || \\\"\\\"); } catch (e) {} }\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\nfunction btn(title, url, pct, wrap) {\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction sel(title, chars, action, wrap, defVal) {\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\n  if (action) o.action = action;\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction getCats(gender) {\\n  var key = \\\"fqe_cats_v1_\\\" + gender;\\n  try { var c = cache.get(key); if (c) return JSON.parse(c); } catch (e) {}\\n  var out = [];\\n  try {\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\n    var seen = {};\\n    for (var i = 0; i < list.length; i++) {\\n      var it = list[i];\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\n        seen[it.category_id] = 1;\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\n      }\\n    }\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\n  } catch (e) {}\\n  return out;\\n}\\nfunction section(gender, typeName) {\\n  var arr = [], cats = getCats(gender);\\n  if (cats.length === 0) { arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false)); return arr; }\\n  for (var i = 0; i < cats.length; i++) {\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&type=\\\" + typeName + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\n  }\\n  return arr;\\n}\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fqe_novel_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fqe_novel_cat',c);}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\nvar filters = [\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\", \\\"出版\\\"], REFRESH_ACTION, false, genderSel),\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, true),\\n  sel(\\\"字数\\\", [\\\"不限\\\", \\\"30万以内\\\", \\\"30万以上\\\", \\\"50万以上\\\", \\\"100万以上\\\", \\\"200万以上\\\", \\\"300万以上\\\"], null, false),\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\n];\\nvar quick = [btn(\\\"🔥 热门搜索推荐\\\", EDGE_BASE + \\\"/api/search/landing\\\", 0.45, false)];\\nvar body = [];\\nif (genderSel === \\\"男\\\") body = body.concat(section(1, \\\"novel\\\"));\\nelse if (genderSel === \\\"女\\\") body = body.concat(section(0, \\\"novel\\\"));\\nelse if (genderSel === \\\"出版\\\") body = body.concat(section(2, \\\"publish\\\"));\\nelse body = body.concat(section(1, \\\"novel\\\"), section(0, \\\"novel\\\"));\\nif (body.length === 0) body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\nelse body[0].style.layout_wrapBefore = true;\\nJSON.stringify(filters.concat(quick, body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796870400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() { checkHealth(); }\\nfunction checkHealth() {\\n  try {\\n    var raw = java.ajax(EDGE_BASE + '/api/health');\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      var dev = j.data.device || {};\\n      java.longToast('服务正常\\\\n设备: ' + (dev.device_id_masked || '未初始化') + '\\\\n机型: ' + (dev.device_type || '-') + '\\\\nKV缓存: ' + (dev.kv_enabled ? '已启用' : '内存模式'));\\n    } else {\\n      java.longToast('健康检查异常: ' + (j && j.message ? j.message : raw));\\n    }\\n  } catch (e) { java.longToast('请求失败: ' + e); }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var raw = java.ajax(EDGE_BASE + '/api/device/refresh,' + opt);\\n    var j = JSON.parse(raw);\\n    if (j && j.code === 0 && j.data) {\\n      java.longToast('设备刷新成功\\\\n新设备ID: ' + (j.data.device_id || '-') + '\\\\n机型: ' + (j.data.device_type || '-'));\\n    } else { java.longToast('刷新失败: ' + (j && j.message ? j.message : raw)); }\\n  } catch (e) { java.longToast('刷新请求失败: ' + e); }\\n}\\nfunction clearCatCache() {\\n  try {\\n    ['0','1','2'].forEach(function(g){ cache.delete('fqe_cats_v1_' + g); });\\n    cache.delete('fqe_novel_gender'); cache.delete('fqe_novel_cat');\\n    java.refreshExplore(); java.toast('分类缓存已清除');\\n  } catch (e) { java.toast('清除失败: ' + e); }\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"@js:\\nvar lines = [];\\nvar ut = java.getString('$.update_time'); if (ut) lines.push('🔖 更新时间：' + ut);\\nvar cc = Number(java.getString('$.chapter_count') || 0); if (cc > 0) lines.push('📑 章节总数：' + cc + ' 章');\\nvar rc = Number(java.getString('$.read_count') || 0); if (rc > 0) lines.push('📖 在读人数：' + (rc >= 10000 ? (rc / 10000).toFixed(2) + '万' : String(rc)));\\nvar roles = java.getString('$.roles[*]'); if (roles) lines.push('👤 主要角色：' + String(roles).replace(/\\\\n+/g, '、'));\\nvar summary = java.getString('$.summary'); if (summary) lines.push('🏷️ 简介：\\\\n' + summary);\\nlines.join('\\\\n');\",\"kind\":\"@js:\\nvar tags = [];\\nString(java.getString('$.categories[*]') || '').split('\\\\n').forEach(function(c){ if(c.trim()) tags.push(c.trim()); });\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\n[t, u ? u.slice(0, 10) : ''].filter(Boolean).join(' · ');\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\",\"wordCount\":\"$.word_number\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取章节内容失败');\\nvar d = json.data;\\nif (d.content_type === 'comic' && d.comic && Array.isArray(d.comic.images)) {\\n  d.comic.images.map(function(img) { return '<img src=\\\"' + (img.decrypted_url || img.url) + '\\\">'; }).join('\\\\n');\\n} else if (typeof d.content === 'string' && /<img\\\\b/i.test(d.content)) {\\n  d.content;\\n} else {\\n  d.text || d.content || '';\\n}\\n</js>\",\"replaceRegex\":\"##收听有声版\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\n[t, u ? u.slice(0, 10) : ''].filter(Boolean).join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = [];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"@js:\\nvar t = String(java.getString('$.last_chapter_title') || '').trim();\\nvar u = String(java.getString('$.update_time') || '').trim();\\n[t, u ? u.slice(0, 10) : ''].filter(Boolean).join(' · ');\",\"name\":\"$.title\",\"wordCount\":\"$.word_count\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar variable = { volume: { status: false, mode: 1, spacer: ' | ', emptyVolumeName: { action: false, replace: '第一卷：默认' }, onlyOneShow: false } };\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null) ? book.getVariable('custom') : source.getVariable();\\n  if (rawVar) { var parsed = JSON.parse(rawVar); if (parsed && parsed.volume) variable = parsed; }\\n} catch (e) {}\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取目录失败');\\nvar data = json.data;\\nvar volumes = Array.isArray(data.volume_list) ? data.volume_list : [];\\nvar chapters = [];\\nvar showVol = variable.volume && variable.volume.status === true;\\nvar volMode = variable.volume ? variable.volume.mode : 1;\\nvar onlyOneShow = variable.volume && variable.volume.onlyOneShow;\\nvar spacer = (variable.volume && variable.volume.spacer) || ' | ';\\nvar emptyRule = variable.volume && variable.volume.emptyVolumeName;\\nfunction resolveVolName(name) {\\n  var v = name || '';\\n  if (v === '' && emptyRule && emptyRule.action === 'replace' && emptyRule.replace) return String(emptyRule.replace);\\n  return v;\\n}\\nif (volumes.length > 0) {\\n  for (var i = 0; i < volumes.length; i++) {\\n    var vol = volumes[i];\\n    var volTitle = resolveVolName(vol.title);\\n    var list = Array.isArray(vol.chapter_list) ? vol.chapter_list : [];\\n    if (showVol && volMode === 1 && (volumes.length !== 1 || onlyOneShow) && volTitle) {\\n      chapters.push({ title: volTitle, isVolume: true, url: '' });\\n    }\\n    for (var j = 0; j < list.length; j++) {\\n      var c = list[j];\\n      var title = String(c.title || '');\\n      if (showVol && volMode === 2 && volTitle && (volumes.length !== 1 || onlyOneShow)) title = volTitle + spacer + title;\\n      var infoParts = [];\\n      if (c.update_time) infoParts.push(c.update_time);\\n      if (c.char_count > 0) infoParts.push(c.char_count + '字');\\n      chapters.push({ title: title, url: EDGE_BASE + '/api/chapter/content?item_id=' + c.item_id + '&format=both', updateTime: infoParts.join(' · '), isVolume: false });\\n    }\\n  }\\n} else if (Array.isArray(data.chapter_list)) {\\n  data.chapter_list.forEach(function(ch) {\\n    chapters.push({ title: String(ch.title || ''), url: EDGE_BASE + '/api/chapter/content?item_id=' + ch.item_id + '&format=both', updateTime: ch.update_time || '', isVolume: false });\\n  });\\n}\\nchapters\\n</js>\",\"chapterName\":\"title\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&type=novel\",\"weight\":100},{\"bookSourceComment\":\"\\n专为 Luoyacheng/legado-E（阅读 Sigma）打造的「番茄漫画 · 图片」书源（bookSourceType = 2 图片模式）。\\n自动解密番茄加密漫画图并启用 FULL 全屏条漫排版，可通过搜索与分类发现浏览全部番茄漫画。\",\"bookSourceGroup\":\"番茄EdgeOne-E\",\"bookSourceName\":\"番茄漫画 · 图片 (EdgeOne-E)\",\"bookSourceType\":2,\"bookSourceUrl\":\"https://fq.smallyoung.cn#e-comic\",\"customButton\":false,\"customOrder\":1,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&type=comic&limit=30\\\";\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',c='';try{a=String(infoMap['状态']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\nvar genderSel = \\\"\\\", catSel = \\\"\\\";\\ntry { var cg = cache.get(\\\"fqe_comic_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\ntry { var cc = cache.get(\\\"fqe_comic_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\nfunction btn(title, url, pct, wrap) {\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction sel(title, chars, action, wrap, defVal) {\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\n  if (action) o.action = action;\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction getCats(gender) {\\n  var key = \\\"fqe_cats_v1_\\\" + gender;\\n  try { var c = cache.get(key); if (c) return JSON.parse(c); } catch (e) {}\\n  var out = [];\\n  try {\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\n    var seen = {};\\n    for (var i = 0; i < list.length; i++) {\\n      var it = list[i];\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\n        seen[it.category_id] = 1;\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\n      }\\n    }\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\n  } catch (e) {}\\n  return out;\\n}\\nfunction section(gender) {\\n  var arr = [], cats = getCats(gender);\\n  if (cats.length === 0) { arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false)); return arr; }\\n  for (var i = 0; i < cats.length; i++) {\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\n  }\\n  return arr;\\n}\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fqe_comic_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fqe_comic_cat',c);}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\nvar filters = [\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\"], REFRESH_ACTION, false, genderSel),\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, true),\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, false)\\n];\\nvar body = [];\\nif (genderSel === \\\"男\\\") body = body.concat(section(1));\\nelse if (genderSel === \\\"女\\\") body = body.concat(section(0));\\nelse body = body.concat(section(1), section(0));\\nif (body.length === 0) body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\nelse body[0].style.layout_wrapBefore = true;\\nJSON.stringify(filters.concat(body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796870400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() { checkHealth(); }\\nfunction checkHealth() {\\n  try {\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/health'));\\n    if (j && j.code === 0) java.longToast('服务正常: ' + (j.data.device && j.data.device.device_id_masked || 'OK'));\\n  } catch (e) { java.longToast('请求失败: ' + e); }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/device/refresh,' + opt));\\n    java.longToast(j && j.code === 0 ? '设备刷新成功' : '刷新失败');\\n  } catch (e) { java.longToast('刷新请求失败: ' + e); }\\n}\\nfunction clearCatCache() {\\n  cache.delete('fqe_cats_v1_0'); cache.delete('fqe_cats_v1_1');\\n  cache.delete('fqe_comic_gender'); cache.delete('fqe_comic_cat');\\n  java.refreshExplore(); java.toast('分类缓存已清除');\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = ['漫画'];\\nString(java.getString('$.categories[*]') || '').split('\\\\n').forEach(function(c){ if(c.trim()) tags.push(c.trim()); });\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取漫画章节失败');\\nvar d = json.data;\\nif (d.comic && Array.isArray(d.comic.images)) {\\n  d.comic.images.map(function(img) { return '<img src=\\\"' + (img.decrypted_url || img.url) + '\\\">'; }).join('\\\\n');\\n} else if (typeof d.content === 'string') {\\n  d.content;\\n} else {\\n  '';\\n}\\n</js>\",\"imageStyle\":\"FULL\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = ['漫画'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = ['漫画'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取漫画目录失败');\\nvar list = Array.isArray(json.data.chapter_list) ? json.data.chapter_list : [];\\nlist.map(function(c) {\\n  return {\\n    title: String(c.title || ''),\\n    url: EDGE_BASE + '/api/chapter/content?item_id=' + c.item_id + '&format=both',\\n    updateTime: c.update_time || '',\\n    isVolume: false\\n  };\\n});\\n</js>\",\"chapterName\":\"title\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&type=comic\",\"weight\":90},{\"bookSourceComment\":\"\\n专为 Luoyacheng/legado-E（阅读 Sigma）打造的「番茄听书 · 音频」书源（bookSourceType = 1 音频模式）。\\n1. 支持番茄有声书（真人播讲与 AI 音色）发现与搜索。\\n2. EdgeOne /api/audio/stream 自动完成 SpadeA 密钥派生与 CENC AES-128-CTR 原地解密，直接输出标准可寻址 .m4a 音频流（支持 ExoPlayer 进度拖拽与倍速）。\\n3. 可在书源变量或书籍变量中填写 {\\\"tone_id\\\":\\\"97\\\"} 指定 AI 听书音色（默认 tone_id=0，自动适配真人有声书与多音色书籍）。\",\"bookSourceGroup\":\"番茄EdgeOne-E\",\"bookSourceName\":\"番茄听书 · 音频 (EdgeOne-E)\",\"bookSourceType\":1,\"bookSourceUrl\":\"https://fq.smallyoung.cn#e-audio\",\"customButton\":false,\"customOrder\":2,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&type=audio&gender=2&limit=30\\\";\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var st={'全部':'all','已完结':'0','连载中':'1','今日更新':'3'},so={'综合':'default','热门':'hot','最新':'new','评分':'score'},a='',c='';try{a=String(infoMap['状态']||'');c=String(infoMap['排序']||'');}catch(e){}var r='';if(st[a]!=null)r+='&status='+st[a];if(so[c]!=null)r+='&sort='+so[c];return r})()\\\" + \\\"}\\\" + \\\"}\\\";\\nvar catSel = \\\"\\\";\\ntry { var cc = cache.get(\\\"fqe_audio_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\nfunction btn(title, url, pct, wrap) {\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction sel(title, chars, action, wrap, defVal) {\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\n  if (action) o.action = action;\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction getCats() {\\n  var key = \\\"fqe_cats_v1_1\\\";\\n  try { var c = cache.get(key); if (c) return JSON.parse(c); } catch (e) {}\\n  var out = [];\\n  try {\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=1\\\"));\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\n    var seen = {};\\n    for (var i = 0; i < list.length; i++) {\\n      var it = list[i];\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\n        seen[it.category_id] = 1;\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\n      }\\n    }\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\n  } catch (e) {}\\n  return out;\\n}\\nvar REFRESH_ACTION = \\\"(function(){var c='';try{c=String(infoMap['分类']||'');}catch(e){}try{if(c&&c!=='undefined'&&c!=='null')cache.put('fqe_audio_cat',c);}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\nvar filters = [\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\n  sel(\\\"状态\\\", [\\\"全部\\\", \\\"已完结\\\", \\\"连载中\\\", \\\"今日更新\\\"], null, false),\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\n];\\nvar body = [];\\nvar cats = getCats();\\nfor (var i = 0; i < cats.length; i++) {\\n  if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\n  body.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\n}\\nif (body.length === 0) body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\nelse body[0].style.layout_wrapBefore = true;\\nJSON.stringify(filters.concat(body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796870400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() { checkHealth(); }\\nfunction checkHealth() {\\n  try {\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/health'));\\n    if (j && j.code === 0) java.longToast('服务正常: ' + (j.data.device && j.data.device.device_id_masked || 'OK'));\\n  } catch (e) { java.longToast('请求失败: ' + e); }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/device/refresh,' + opt));\\n    java.longToast(j && j.code === 0 ? '设备刷新成功' : '刷新失败');\\n  } catch (e) { java.longToast('刷新请求失败: ' + e); }\\n}\\nfunction clearCatCache() {\\n  cache.delete('fqe_cats_v1_1'); cache.delete('fqe_audio_cat');\\n  java.refreshExplore(); java.toast('分类缓存已清除');\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = ['听书'];\\nString(java.getString('$.categories[*]') || '').split('\\\\n').forEach(function(c){ if(c.trim()) tags.push(c.trim()); });\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data || !json.data.length) {\\n  throw new Error(json.message || '获取音频播放地址失败');\\n}\\nvar entry = json.data[0];\\nvar playUrl = entry.stream_url || (entry.urls && entry.urls[0]) || '';\\nif (!playUrl) throw new Error('未找到可用音频流');\\nplayUrl;\\n</js>\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = ['听书'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sub = String(java.getString('$.sub_info') || '').trim(); if (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = ['听书'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar toneId = '0';\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null) ? book.getVariable('custom') : source.getVariable();\\n  if (rawVar) { var v = JSON.parse(rawVar); if (v && v.tone_id != null) toneId = String(v.tone_id); }\\n} catch (e) {}\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取有声目录失败');\\nvar data = json.data;\\nvar bookId = String(data.book_id || '');\\nvar list = Array.isArray(data.chapter_list) ? data.chapter_list : [];\\nlist.map(function(c) {\\n  return {\\n    title: String(c.title || ''),\\n    url: EDGE_BASE + '/api/audio/playinfo?item_id=' + c.item_id + '&book_id=' + bookId + '&tone_id=' + encodeURIComponent(toneId),\\n    updateTime: c.update_time || '',\\n    isVolume: false\\n  };\\n});\\n</js>\",\"chapterName\":\"title\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&type=audio\",\"weight\":80},{\"bookSourceComment\":\"\\n专为 Luoyacheng/legado-E（阅读 Sigma）打造的「番茄短剧 · 视频」书源（bookSourceType = 4 视频模式）。\\n1. 支持番茄短剧发现、短剧搜索与漫剧搜索。\\n2. EdgeOne /api/video/playinfo 与 /api/video/stream 自动完成红果协议匿名签名、前 3 集公开直链优先以及全集 CENC AES-128-CTR 透明解密，直接在 legado-E 视频播放器内流畅播放与拖动进度。\\n3. 可在书源变量或书籍变量中设置 {\\\"quality\\\":\\\"720p\\\"} 切换清晰度（支持 360p / 480p / 540p / 720p / 1080p，默认前3集直链、第4集起540p极速解密流）。\",\"bookSourceGroup\":\"番茄EdgeOne-E\",\"bookSourceName\":\"番茄短剧 · 视频 (EdgeOne-E)\",\"bookSourceType\":4,\"bookSourceUrl\":\"https://fq.smallyoung.cn#e-video\",\"customButton\":false,\"customOrder\":3,\"enabled\":true,\"enabledCookieJar\":true,\"enabledExplore\":true,\"eventListener\":false,\"exploreUrl\":\"@js:\\nvar EDGE_BASE = \\\"https://fq.smallyoung.cn\\\";\\nvar BOOKS_BASE = EDGE_BASE + \\\"/api/category/books?source=app&type=drama&limit=30\\\";\\nvar PAGE_PARAM = \\\"&page={\\\" + \\\"{page}\\\" + \\\"}\\\";\\nvar FILTER_PARAM = \\\"{\\\" + \\\"{(function(){var so={'综合':'default','热门':'hot','最新':'new','评分':'score'},c='';try{c=String(infoMap['排序']||'');}catch(e){}return so[c]!=null?('&sort='+so[c]):''})()\\\" + \\\"}\\\" + \\\"}\\\";\\nvar genderSel = \\\"\\\", catSel = \\\"\\\";\\ntry { var cg = cache.get(\\\"fqe_drama_gender\\\"); if (cg) genderSel = String(cg); } catch (e) {}\\ntry { var cc = cache.get(\\\"fqe_drama_cat\\\"); if (cc) catSel = String(cc); } catch (e) {}\\nif (!genderSel || genderSel === \\\"undefined\\\" || genderSel === \\\"null\\\") genderSel = \\\"全部\\\";\\nif (!catSel || catSel === \\\"undefined\\\" || catSel === \\\"null\\\") catSel = \\\"全部\\\";\\nfunction btn(title, url, pct, wrap) {\\n  var o = { title: title, url: url, style: { layout_flexGrow: 1, layout_flexBasisPercent: pct } };\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction sel(title, chars, action, wrap, defVal) {\\n  var o = { title: title, type: \\\"select\\\", chars: chars, default: defVal || chars[0], style: { layout_flexGrow: 1, layout_flexBasisPercent: 0.45 } };\\n  if (action) o.action = action;\\n  if (wrap) o.style.layout_wrapBefore = true;\\n  return o;\\n}\\nfunction getCats(gender) {\\n  var key = \\\"fqe_cats_v1_\\\" + gender;\\n  try { var c = cache.get(key); if (c) return JSON.parse(c); } catch (e) {}\\n  var out = [];\\n  try {\\n    var json = JSON.parse(java.ajax(EDGE_BASE + \\\"/api/category/list?source=app&gender=\\\" + gender));\\n    var list = (json && json.data && json.data.categories) ? json.data.categories : [];\\n    var seen = {};\\n    for (var i = 0; i < list.length; i++) {\\n      var it = list[i];\\n      if (it && it.category_id && it.name && !seen[it.category_id]) {\\n        seen[it.category_id] = 1;\\n        out.push({ id: String(it.category_id), name: String(it.name), label: String(it.label || \\\"主分类\\\") });\\n      }\\n    }\\n    if (out.length > 0) cache.put(key, JSON.stringify(out), 86400);\\n  } catch (e) {}\\n  return out;\\n}\\nfunction section(gender) {\\n  var arr = [], cats = getCats(gender);\\n  if (cats.length === 0) { arr.push(btn(\\\"分类加载失败，请刷新发现\\\", \\\"\\\", 1, false)); return arr; }\\n  for (var i = 0; i < cats.length; i++) {\\n    if (catSel !== \\\"全部\\\" && cats[i].label !== catSel) continue;\\n    arr.push(btn(cats[i].name, BOOKS_BASE + \\\"&category_id=\\\" + cats[i].id + \\\"&gender=\\\" + gender + FILTER_PARAM + PAGE_PARAM, 0.25, false));\\n  }\\n  return arr;\\n}\\nvar REFRESH_ACTION = \\\"(function(){var g='',c='';try{g=String(infoMap['性别']||'');}catch(e){}try{c=String(infoMap['分类']||'');}catch(e){}try{if(g&&g!=='undefined'&&g!=='null')cache.put('fqe_drama_gender',g);if(c&&c!=='undefined'&&c!=='null')cache.put('fqe_drama_cat',c);}catch(e){}try{infoMap.save();}catch(e){}java.refreshExplore();})()\\\";\\nvar filters = [\\n  sel(\\\"性别\\\", [\\\"全部\\\", \\\"男\\\", \\\"女\\\"], REFRESH_ACTION, false, genderSel),\\n  sel(\\\"分类\\\", [\\\"全部\\\", \\\"主题\\\", \\\"角色\\\", \\\"情节\\\", \\\"主分类\\\"], REFRESH_ACTION, false, catSel),\\n  sel(\\\"排序\\\", [\\\"综合\\\", \\\"热门\\\", \\\"最新\\\", \\\"评分\\\"], null, true)\\n];\\nvar quick = [\\n  btn(\\\"🎬 热门都市短剧\\\", BOOKS_BASE + \\\"&category_id=261&gender=1\\\" + FILTER_PARAM + PAGE_PARAM, 0.45, false),\\n  btn(\\\"✨ 热门漫剧推荐\\\", EDGE_BASE + \\\"/api/search?query=%E9%87%8D%E7%94%9F&type=manju\\\" + PAGE_PARAM, 0.45, false)\\n];\\nvar body = [];\\nif (genderSel === \\\"男\\\") body = body.concat(section(1));\\nelse if (genderSel === \\\"女\\\") body = body.concat(section(0));\\nelse body = body.concat(section(1), section(0));\\nif (body.length === 0) body.push(btn(\\\"当前筛选下没有分类\\\", \\\"\\\", 1, true));\\nelse body[0].style.layout_wrapBefore = true;\\nJSON.stringify(filters.concat(quick, body));\",\"header\":\"{\\n\\t\\\"User-Agent\\\": \\\"Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36\\\",\\n\\t\\\"X-API-Key\\\": \\\"\\\"\\n}\",\"lastUpdateTime\":1796870400000,\"loginUi\":\"[\\n  {\\\"name\\\":\\\"检测服务健康状态\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"checkHealth()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"刷新后端虚拟设备\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"refreshDevice()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":0.48}},\\n  {\\\"name\\\":\\\"清除分类缓存\\\",\\\"type\\\":\\\"button\\\",\\\"action\\\":\\\"clearCatCache()\\\",\\\"style\\\":{\\\"layout_flexGrow\\\":1,\\\"layout_flexBasisPercent\\\":1}}\\n]\",\"loginUrl\":\"var EDGE_BASE = 'https://fq.smallyoung.cn';\\nfunction login() { checkHealth(); }\\nfunction checkHealth() {\\n  try {\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/health'));\\n    if (j && j.code === 0) java.longToast('服务正常: ' + (j.data.device && j.data.device.device_id_masked || 'OK'));\\n  } catch (e) { java.longToast('请求失败: ' + e); }\\n}\\nfunction refreshDevice() {\\n  try {\\n    var opt = JSON.stringify({ method: 'POST' });\\n    var j = JSON.parse(java.ajax(EDGE_BASE + '/api/device/refresh,' + opt));\\n    java.longToast(j && j.code === 0 ? '设备刷新成功' : '刷新失败');\\n  } catch (e) { java.longToast('刷新请求失败: ' + e); }\\n}\\nfunction clearCatCache() {\\n  cache.delete('fqe_cats_v1_0'); cache.delete('fqe_cats_v1_1');\\n  cache.delete('fqe_drama_gender'); cache.delete('fqe_drama_cat');\\n  java.refreshExplore(); java.toast('分类缓存已清除');\\n}\",\"respondTime\":180000,\"ruleBookInfo\":{\"author\":\"$.author\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"init\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data\",\"intro\":\"@js:\\nvar lines = [];\\nvar ep = Number(java.getString('$.episode_cnt') || java.getString('$.chapter_count') || 0); if (ep > 0) lines.push('🎬 集数：全' + ep + '集');\\nvar ut = java.getString('$.update_time'); if (ut) lines.push('🔖 更新时间：' + ut);\\nvar summary = java.getString('$.summary'); if (summary) lines.push('🏷️ 简介：\\\\n' + summary);\\nlines.join('\\\\n');\",\"kind\":\"@js:\\nvar tags = ['短剧'];\\nString(java.getString('$.categories[*]') || '').split('\\\\n').forEach(function(c){ if(c.trim()) tags.push(c.trim()); });\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\ntags.join(',');\",\"lastChapter\":\"$.last_chapter_title\",\"name\":\"$.title\",\"tocUrl\":\"https://fq.smallyoung.cn/api/book/catalog?book_id={{$.book_id}}\"},\"ruleContent\":{\"content\":\"<js>\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) {\\n  throw new Error(json.message || '获取短剧视频地址失败');\\n}\\nvar d = json.data;\\nvar playUrl = d.public_fallback_url || d.hls_url || d.stream_url || d.video_url || '';\\nif (!playUrl) throw new Error('未找到可用短剧视频流');\\nplayUrl;\\n</js>\"},\"ruleExplore\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]||$.data[*].books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.hd_cover_url||$.cover_url\",\"intro\":\"$.summary||$.desc##\\\\n\",\"kind\":\"@js:\\nvar tags = ['短剧'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar st = String(java.getString('$.status') || '').trim(); if (st && st !== '未知') tags.push(st);\\nvar sub = String(java.getString('$.sub_info') || '').trim(); if (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"$.status\",\"name\":\"$.title\"},\"ruleSearch\":{\"author\":\"$.author\",\"bookList\":\"<js>\\n(function(){\\n  function tryParse(s){\\n    try { var j = JSON.parse(String(s || \\\"\\\")); return (j && typeof j === \\\"object\\\") ? j : null; } catch (e) { return null; }\\n  }\\n  var txt = String(result || \\\"\\\");\\n  var j = tryParse(txt);\\n  if ((!j || (j.code !== undefined && Number(j.code) !== 0)) && typeof baseUrl !== \\\"undefined\\\" && baseUrl && String(baseUrl).indexOf(\\\"http\\\") === 0) {\\n    try {\\n      var retry = String(java.ajax(String(baseUrl)) || \\\"\\\");\\n      var j2 = tryParse(retry);\\n      if (j2) { txt = retry; j = j2; }\\n    } catch (e) {}\\n  }\\n  if (!j) {\\n    throw new Error(\\\"接口返回非JSON（边缘节点临时异常，请点击重试）: \\\" + txt.replace(/\\\\s+/g, \\\" \\\").slice(0, 100));\\n  }\\n  if (j.code !== undefined && Number(j.code) !== 0) {\\n    throw new Error(j.message || (\\\"接口返回错误 (code=\\\" + j.code + \\\")\\\"));\\n  }\\n  return txt;\\n})()\\n</js>\\n$.data.books[*]\",\"bookUrl\":\"https://fq.smallyoung.cn/api/book/info?book_id={{$.book_id}}\",\"coverUrl\":\"$.cover_url\",\"intro\":\"$.summary\",\"kind\":\"@js:\\nvar tags = ['短剧'];\\nvar cat = String(java.getString('$.category') || '').trim(); if (cat) tags.push(cat);\\nvar sc = String(java.getString('$.score') || '').trim(); if (sc && Number(sc) > 0) tags.push(sc + '分');\\nvar sub = String(java.getString('$.sub_info') || '').trim(); if (sub) tags.push(sub);\\ntags.join(',');\",\"lastChapter\":\"$.status\",\"name\":\"$.title\"},\"ruleToc\":{\"chapterList\":\"<js>\\nvar EDGE_BASE = 'https://fq.smallyoung.cn';\\nvar quality = '';\\ntry {\\n  var rawVar = (book.getVariable('custom') != '' && book.getVariable('custom') != null) ? book.getVariable('custom') : source.getVariable();\\n  if (rawVar) { var v = JSON.parse(rawVar); if (v && v.quality) quality = String(v.quality); }\\n} catch (e) {}\\nvar json = JSON.parse(result);\\nif (json.code !== 0 || !json.data) throw new Error(json.message || '获取短剧分集目录失败');\\nvar data = json.data;\\nvar seriesId = String(data.book_id || '');\\nvar list = Array.isArray(data.chapter_list) ? data.chapter_list : [];\\nlist.map(function(c, idx) {\\n  var u = EDGE_BASE + '/api/video/playinfo?item_id=' + c.item_id + '&series_id=' + seriesId + '&index=' + idx;\\n  if (quality) u += '&quality=' + encodeURIComponent(quality);\\n  return {\\n    title: String(c.title || ('第' + (idx + 1) + '集')),\\n    url: u,\\n    updateTime: c.update_time || '',\\n    isVolume: false\\n  };\\n});\\n</js>\",\"chapterName\":\"title\",\"chapterUrl\":\"url\",\"isVolume\":\"isVolume\",\"updateTime\":\"updateTime\"},\"searchUrl\":\"https://fq.smallyoung.cn/api/search?query={{key}}&page={{page}}&type=drama\",\"weight\":70}]";
const USERSCRIPT_TEMPLATE = "// ==UserScript==\n// @name         番茄小说助手 (EdgeOne 版)\n// @namespace    https://fq.smallyoung.cn\n// @version      1.0.2\n// @author       FQWeb EdgeOne\n// @description  基于 FQWeb EdgeOne 服务（fq.smallyoung.cn）的轻量番茄小说助手：去广告与推广、自动解锁小说与漫画章节、网页字体解密、详情页一键下载 TXT/EPUB、阅读页听书与段落同步高亮。\n// @license      GPLv3\n// @match        *://*.fanqienovel.com/*\n// @connect      fq.smallyoung.cn\n// @connect      *\n// @grant        GM_addStyle\n// @grant        GM_getValue\n// @grant        GM_setValue\n// @grant        GM_registerMenuCommand\n// @grant        GM_xmlhttpRequest\n// @grant        unsafeWindow\n// @run-at       document-start\n// @downloadURL  https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js\n// @updateURL    https://fq.smallyoung.cn/api/fqweb-edge-helper.user.js\n// ==/UserScript==\n\n(function () {\n  \"use strict\";\n\n  const SCRIPT_VERSION = \"1.0.2\";\n  const STORAGE_KEY = \"fqe_settings_v1\";\n  const DEFAULT_SETTINGS = {\n    apiBase: \"https://fq.smallyoung.cn\",\n    apiKey: \"\",\n    unlockReader: true,\n    decryptFont: true,\n    allowCopy: true,\n    loadBookCss: true,\n    enableDownload: true,\n    enableAudiobook: true,\n    downloadFormat: \"txt\", // \"txt\" | \"epub\"\n    batchSize: 30,\n    batchDelayMs: 750,\n  };\n\n  const FONT_CODE_START = 0xe3e8;\n  const FONT_CODE_END = 0xe55b;\n  const SUPPORTED_FONT_CLASSES = [\"DNMrHsV173Pd4pgy\", \"fKts9tCXDjS49UhH\"];\n  const FONT_SELECTOR = SUPPORTED_FONT_CLASSES.map((id) => `.font-${id}`).join(\", \");\n  const READER_CONTAINER_ID = \"fqa-reader-content\";\n  const BOOK_CSS_STYLE_ID = \"fqa-book-style\";\n  const CATALOG_SELECTOR = \".reader-catalog\";\n  const CATALOG_READY_CLASS = \"reader-catalog-show\";\n  const PAGE_ANCHOR_SELECTOR = \".add-bookshelf-btn:not(.fqe-dl-entry), .info-btn:not(.fqe-dl-entry)\";\n\n  // ========================== Settings & Storage ==========================\n\n  function loadSettings() {\n    try {\n      const raw = typeof GM_getValue === \"function\" ? GM_getValue(STORAGE_KEY, null) : null;\n      const parsed = typeof raw === \"string\" ? JSON.parse(raw) : raw;\n      return {\n        ...DEFAULT_SETTINGS,\n        ...(parsed && typeof parsed === \"object\" ? parsed : {}),\n      };\n    } catch {\n      return { ...DEFAULT_SETTINGS };\n    }\n  }\n\n  let settings = loadSettings();\n\n  function saveSettings(patch) {\n    settings = {\n      ...settings,\n      ...patch,\n      apiBase: normalizeBaseUrl(patch.apiBase ?? settings.apiBase),\n      batchSize: clampInt(patch.batchSize ?? settings.batchSize, 1, 30, 30),\n      batchDelayMs: clampInt(patch.batchDelayMs ?? settings.batchDelayMs, 200, 10000, 750),\n    };\n    if (typeof GM_setValue === \"function\") {\n      GM_setValue(STORAGE_KEY, JSON.stringify(settings));\n    }\n    applyUserStyle();\n  }\n\n  function normalizeBaseUrl(url) {\n    const trimmed = String(url || DEFAULT_SETTINGS.apiBase).trim().replace(/\\/+$/, \"\");\n    return trimmed || DEFAULT_SETTINGS.apiBase;\n  }\n\n  function clampInt(val, min, max, fallback) {\n    const n = parseInt(val, 10);\n    if (!Number.isFinite(n)) return fallback;\n    return Math.max(min, Math.min(max, n));\n  }\n\n  function sleep(ms) {\n    return new Promise((resolve) => setTimeout(resolve, ms));\n  }\n\n  function escapeHtml(str) {\n    return String(str ?? \"\")\n      .replace(/&/g, \"&amp;\")\n      .replace(/</g, \"&lt;\")\n      .replace(/>/g, \"&gt;\")\n      .replace(/\"/g, \"&quot;\")\n      .replace(/'/g, \"&#39;\");\n  }\n\n  function sanitizeFilename(name) {\n    return String(name || \"book\").replace(/[\\\\/:*?\"<>|\\r\\n]+/g, \"_\").trim() || \"book\";\n  }\n\n  function waitForElement(selector, timeout = 12000) {\n    const existing = document.querySelector(selector);\n    if (existing) return Promise.resolve(existing);\n    return new Promise((resolve) => {\n      let timer = null;\n      const observer = new MutationObserver(() => {\n        const el = document.querySelector(selector);\n        if (el) {\n          if (timer) clearTimeout(timer);\n          observer.disconnect();\n          resolve(el);\n        }\n      });\n      const start = () => {\n        observer.observe(document.documentElement, { childList: true, subtree: true });\n        timer = setTimeout(() => {\n          observer.disconnect();\n          resolve(document.querySelector(selector));\n        }, timeout);\n      };\n      if (document.documentElement) start();\n      else document.addEventListener(\"DOMContentLoaded\", start, { once: true });\n    });\n  }\n\n  // ========================== Toast Notification ==========================\n\n  let toastTimer = null;\n  function showToast(message, duration = 2600) {\n    if (!document.body) return;\n    let el = document.getElementById(\"fqe-toast\");\n    if (!el) {\n      el = document.createElement(\"div\");\n      el.id = \"fqe-toast\";\n      el.className = \"fqe-toast\";\n      document.body.appendChild(el);\n    }\n    el.textContent = message;\n    el.classList.add(\"fqe-toast-show\");\n    if (toastTimer) clearTimeout(toastTimer);\n    toastTimer = setTimeout(() => {\n      el.classList.remove(\"fqe-toast-show\");\n    }, duration);\n  }\n\n  // ========================== EdgeOne API Client ==========================\n\n  function buildApiUrl(path, params = {}) {\n    const base = normalizeBaseUrl(settings.apiBase);\n    const url = new URL(path.startsWith(\"/\") ? path : `/${path}`, `${base}/`);\n    for (const [k, v] of Object.entries(params)) {\n      if (v !== undefined && v !== null && v !== \"\") {\n        url.searchParams.set(k, String(v));\n      }\n    }\n    return url.toString();\n  }\n\n  function withImageAuth(urlStr) {\n    if (!urlStr || !settings.apiKey) return urlStr;\n    try {\n      const u = new URL(urlStr, `${normalizeBaseUrl(settings.apiBase)}/`);\n      if (u.origin === new URL(normalizeBaseUrl(settings.apiBase)).origin && !u.searchParams.has(\"api_key\")) {\n        u.searchParams.set(\"api_key\", settings.apiKey);\n      }\n      return u.toString();\n    } catch {\n      return urlStr;\n    }\n  }\n\n  function requestEdge(path, { method = \"GET\", params = {}, body = null, responseType = \"json\", timeout = 30000 } = {}) {\n    let url;\n    if (/^https?:\\/\\//i.test(path)) {\n      const u = new URL(withImageAuth(path));\n      for (const [k, v] of Object.entries(params)) {\n        if (v !== undefined && v !== null && v !== \"\") u.searchParams.set(k, String(v));\n      }\n      url = u.toString();\n    } else {\n      url = buildApiUrl(path, params);\n    }\n    const headers = {};\n    if (settings.apiKey) {\n      headers[\"X-API-Key\"] = settings.apiKey;\n    }\n    let payload = undefined;\n    if (body !== null && body !== undefined) {\n      headers[\"Content-Type\"] = \"application/json\";\n      payload = typeof body === \"string\" ? body : JSON.stringify(body);\n    }\n\n    const parseErrBody = (rawText, status) => {\n      try {\n        const j = JSON.parse(rawText || \"{}\");\n        if (j?.message) return `${j.message} (HTTP ${status})`;\n      } catch {\n        // ignore JSON parse failure\n      }\n      return rawText?.slice(0, 120) || `HTTP ${status}`;\n    };\n\n    if (typeof GM_xmlhttpRequest === \"function\") {\n      return new Promise((resolve, reject) => {\n        GM_xmlhttpRequest({\n          method,\n          url,\n          headers,\n          data: payload,\n          responseType: responseType === \"arraybuffer\" ? \"arraybuffer\" : undefined,\n          timeout,\n          onload(res) {\n            if (responseType === \"arraybuffer\") {\n              const buf = res.response instanceof ArrayBuffer ? new Uint8Array(res.response) : new Uint8Array(0);\n              if (res.status >= 200 && res.status < 300) {\n                resolve(buf);\n              } else {\n                const txt = buf.length ? new TextDecoder().decode(buf) : res.responseText || \"\";\n                reject(new Error(parseErrBody(txt, res.status)));\n              }\n              return;\n            }\n            if (responseType === \"text\") {\n              if (res.status >= 200 && res.status < 300) resolve(res.responseText);\n              else reject(new Error(parseErrBody(res.responseText, res.status)));\n              return;\n            }\n            try {\n              const json = JSON.parse(res.responseText || \"{}\");\n              if (res.status < 200 || res.status >= 300 || (json.code !== undefined && json.code !== 0)) {\n                reject(new Error(json.message || `接口错误 (HTTP ${res.status})`));\n                return;\n              }\n              resolve(json.data !== undefined ? json.data : json);\n            } catch {\n              reject(new Error(`接口返回非 JSON (HTTP ${res.status})`));\n            }\n          },\n          onerror() {\n            reject(new Error(`无法连接 EdgeOne 服务: ${normalizeBaseUrl(settings.apiBase)}`));\n          },\n          ontimeout() {\n            reject(new Error(\"请求 EdgeOne 服务超时\"));\n          },\n        });\n      });\n    }\n\n    return fetch(url, { method, headers, body: payload }).then(async (res) => {\n      if (responseType === \"arraybuffer\") {\n        const buf = new Uint8Array(await res.arrayBuffer());\n        if (!res.ok) throw new Error(parseErrBody(new TextDecoder().decode(buf), res.status));\n        return buf;\n      }\n      if (responseType === \"text\") {\n        const txt = await res.text();\n        if (!res.ok) throw new Error(parseErrBody(txt, res.status));\n        return txt;\n      }\n      const json = await res.json();\n      if (!res.ok || (json.code !== undefined && json.code !== 0)) {\n        throw new Error(json.message || `接口错误 (HTTP ${res.status})`);\n      }\n      return json.data !== undefined ? json.data : json;\n    });\n  }\n\n  const bookCache = new Map();\n  const cssCache = new Map();\n\n  async function fetchBookWithCatalog(bookId) {\n    const id = String(bookId || \"\");\n    if (!id) return null;\n    if (bookCache.has(id)) return bookCache.get(id);\n    const data = await requestEdge(\"/api/book/info\", {\n      params: { book_id: id, with_catalog: 1 },\n    });\n    bookCache.set(id, data);\n    return data;\n  }\n\n  async function fetchChapter(itemId, format = \"raw\") {\n    return requestEdge(\"/api/chapter/content\", {\n      params: { item_id: itemId, format },\n    });\n  }\n\n  async function fetchChaptersBatch(itemIds, bookId = \"0\", format = \"text\") {\n    return requestEdge(\"/api/chapter/batch\", {\n      method: \"POST\",\n      body: { item_ids: itemIds, book_id: String(bookId), format },\n      timeout: 45000,\n    });\n  }\n\n  async function fetchScopedBookCss(cssMap, scope) {\n    if (!cssMap) return \"\";\n    const serialized = typeof cssMap === \"string\" ? cssMap : JSON.stringify(cssMap);\n    const cacheKey = `${scope}::${serialized}`;\n    if (cssCache.has(cacheKey)) return cssCache.get(cacheKey);\n    const css = await requestEdge(\"/api/book/css\", {\n      params: { css_map: serialized, scope },\n      responseType: \"text\",\n    });\n    cssCache.set(cacheKey, css);\n    return css;\n  }\n\n  // ========================== Base CSS & User Style ==========================\n\n  const BASE_CSS = `\n/* 净化广告、APP 推广与锁定标记 */\n.muyeicon-lock,\n.muye-to-fanqie,\n.reader-toolbar-item-download,\n.download-btn,\n.download-icon,\n.no-content,\n#dynamic-el,\n.fqe-hide {\n  display: none !important;\n}\n\n.fqe-comic-reader {\n  line-height: 0 !important;\n}\n.fqe-comic-img {\n  display: block;\n  width: 100% !important;\n  max-width: 100% !important;\n  height: auto !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  min-height: 240px;\n  background: rgba(148, 163, 184, 0.12);\n}\n.fqe-comic-img.fqe-loaded {\n  min-height: 0;\n  background: transparent;\n}\n\n.fqe-status-banner {\n  margin: 16px 0;\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-size: 14px;\n  line-height: 1.6;\n  background: rgba(255, 95, 0, 0.08);\n  border: 1px solid rgba(255, 95, 0, 0.25);\n  color: inherit;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.fqe-status-banner button {\n  padding: 5px 12px;\n  border-radius: 6px;\n  border: 1px solid #ff5f00;\n  background: #ff5f00;\n  color: #fff;\n  cursor: pointer;\n  font-size: 13px;\n}\n\n/* 脚注样式 */\n.fqe-footnote-ref {\n  display: inline-block;\n  margin: 0 0.15em;\n  padding: 0 0.28em;\n  font-size: 0.72em;\n  line-height: 1.4;\n  vertical-align: super;\n  color: #ff5f00;\n  cursor: pointer;\n  border-radius: 3px;\n  text-indent: 0;\n}\n.fqe-footnote-ref:hover {\n  background: rgba(255, 95, 0, 0.14);\n}\n.fqe-footnote {\n  margin-top: 2em;\n  padding-top: 1em;\n  border-top: 1px solid rgba(128, 128, 128, 0.28);\n  font-size: 0.9em;\n}\n.fqe-footnote-title {\n  margin-bottom: 0.5em;\n  font-weight: 600;\n  opacity: 0.7;\n  text-indent: 0;\n}\n.fqe-footnote-list {\n  margin: 0;\n  padding-left: 1.5em;\n  opacity: 0.85;\n}\n.fqe-footnote-list li {\n  margin-bottom: 0.4em;\n  text-indent: 0;\n  transition: background-color 0.25s ease;\n}\n.fqe-footnote-list li.fqe-footnote-active {\n  background: rgba(255, 95, 0, 0.18);\n  border-radius: 4px;\n}\n\n/* 详情页下载按钮 */\n.fqe-dl-entry {\n  position: absolute;\n  bottom: 0;\n  width: 150px;\n  height: 40px;\n  line-height: 40px;\n  padding: 0;\n  border-radius: 4px;\n  font-size: 16px;\n  text-align: center;\n  cursor: pointer;\n}\n\n/* Toast */\n.fqe-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 42px;\n  transform: translate(-50%, 12px);\n  opacity: 0;\n  pointer-events: none;\n  z-index: 2147483500;\n  max-width: 82vw;\n  padding: 10px 18px;\n  border-radius: 8px;\n  background: rgba(15, 23, 42, 0.92);\n  color: #f8fafc;\n  font-size: 13px;\n  line-height: 1.45;\n  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);\n  transition: opacity 0.2s ease, transform 0.2s ease;\n}\n.fqe-toast.fqe-toast-show {\n  opacity: 1;\n  transform: translate(-50%, 0);\n}\n\n/* 通用弹窗（设置 / 下载） */\n.fqe-mask {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483400;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(15, 23, 42, 0.56);\n  backdrop-filter: blur(2px);\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n}\n.fqe-modal {\n  width: min(500px, 92vw);\n  max-height: 88vh;\n  overflow-y: auto;\n  background: #ffffff;\n  color: #1e293b;\n  border-radius: 12px;\n  padding: 20px 22px;\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);\n  font-size: 14px;\n  line-height: 1.55;\n}\n.fqe-modal.fqe-dark {\n  background: #1e293b;\n  color: #f1f5f9;\n  border: 1px solid #334155;\n}\n.fqe-modal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 14px;\n  padding-bottom: 10px;\n  border-bottom: 1px solid rgba(148, 163, 184, 0.24);\n}\n.fqe-modal-head h3 {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.fqe-close-btn {\n  border: none;\n  background: transparent;\n  color: inherit;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  opacity: 0.7;\n}\n.fqe-close-btn:hover { opacity: 1; }\n.fqe-field {\n  margin-bottom: 12px;\n}\n.fqe-field label {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  margin-bottom: 4px;\n  opacity: 0.85;\n}\n.fqe-input, .fqe-select {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px 10px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 13px;\n}\n.fqe-grid-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.fqe-check-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n  font-size: 13px;\n  cursor: pointer;\n}\n.fqe-btn-row {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 16px;\n}\n.fqe-btn {\n  padding: 7px 14px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 13px;\n  cursor: pointer;\n}\n.fqe-btn:hover {\n  border-color: #ff5f00;\n  color: #ff5f00;\n}\n.fqe-btn-primary {\n  border-color: #ff5f00;\n  background: #ff5f00;\n  color: #ffffff;\n}\n.fqe-btn-primary:hover {\n  background: #ff7a29;\n  border-color: #ff7a29;\n  color: #ffffff;\n}\n.fqe-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.fqe-progress-track {\n  height: 8px;\n  border-radius: 999px;\n  background: rgba(148, 163, 184, 0.25);\n  overflow: hidden;\n  margin: 10px 0 6px;\n}\n.fqe-progress-fill {\n  height: 100%;\n  width: 0%;\n  background: #ff5f00;\n  transition: width 0.2s ease;\n}\n.fqe-meta-row {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12px;\n  opacity: 0.78;\n}\n.fqe-diag-box {\n  margin-top: 10px;\n  padding: 10px;\n  border-radius: 6px;\n  background: rgba(15, 23, 42, 0.06);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  white-space: pre-wrap;\n  word-break: break-all;\n}\n.fqe-modal.fqe-dark .fqe-diag-box {\n  background: rgba(2, 6, 23, 0.55);\n}\n\n/* 听书悬浮条 */\n.fqe-audio-bar {\n  position: fixed;\n  right: 20px;\n  bottom: 20px;\n  z-index: 2147483350;\n  width: min(360px, 92vw);\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #1e293b;\n  border: 1px solid rgba(148, 163, 184, 0.25);\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  font-size: 13px;\n}\n.fqe-audio-bar.fqe-dark {\n  background: #1e293b;\n  color: #f1f5f9;\n  border-color: #334155;\n}\n.fqe-audio-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n  font-weight: 600;\n}\n.fqe-audio-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 8px;\n}\n.fqe-audio-controls select {\n  flex: 1;\n  min-width: 0;\n  padding: 5px 8px;\n  border-radius: 6px;\n  border: 1px solid rgba(148, 163, 184, 0.45);\n  background: transparent;\n  color: inherit;\n  font-size: 12px;\n}\n.fqe-audio-bar audio {\n  width: 100%;\n  height: 36px;\n  margin-top: 8px;\n}\n.fqe-para-active {\n  background: rgba(255, 95, 0, 0.14) !important;\n  border-radius: 4px;\n  transition: background-color 0.2s ease;\n}\n`;\n\n  function isReaderDarkMode() {\n    return document.querySelector(\"div.muye-reader-dark\") !== null;\n  }\n\n  function applyUserStyle() {\n    let styleEl = document.getElementById(\"fqe-user-style\");\n    if (!styleEl && document.head) {\n      styleEl = document.createElement(\"style\");\n      styleEl.id = \"fqe-user-style\";\n      document.head.appendChild(styleEl);\n    }\n    if (!styleEl) return;\n    styleEl.textContent = settings.allowCopy\n      ? `#${READER_CONTAINER_ID}, .muye-reader-content { user-select: text !important; -webkit-user-select: text !important; }`\n      : \"\";\n  }\n\n  async function injectBaseStyles() {\n    while (!document.head && !document.body) {\n      await sleep(100);\n    }\n    if (typeof GM_addStyle === \"function\") {\n      GM_addStyle(BASE_CSS);\n    } else {\n      const st = document.createElement(\"style\");\n      st.textContent = BASE_CSS;\n      (document.head || document.documentElement).appendChild(st);\n    }\n    applyUserStyle();\n  }\n\n  // ========================== Web Font Cipher Decryption ==========================\n\n  // Map<fontId, Map<obfuscatedChar, plainChar>>\n  const fontCharCache = new Map();\n  const fontInflight = new Map();\n\n  function getFontMap(fontId) {\n    if (!fontCharCache.has(fontId)) {\n      fontCharCache.set(fontId, new Map());\n    }\n    return fontCharCache.get(fontId);\n  }\n\n  function detectFontId(element) {\n    if (window.location.pathname.startsWith(\"/search\")) return \"_search\";\n    for (const cls of element.classList) {\n      if (cls.startsWith(\"font-\")) {\n        const id = cls.slice(5);\n        if (SUPPORTED_FONT_CLASSES.includes(id)) return id;\n      }\n    }\n    return null;\n  }\n\n  function collectPrivateChars(text) {\n    const chars = new Set();\n    for (const ch of text) {\n      const cp = ch.codePointAt(0);\n      if (cp >= FONT_CODE_START && cp <= FONT_CODE_END) {\n        chars.add(ch);\n      }\n    }\n    return chars;\n  }\n\n  async function resolveFontChars(fontId, missingChars) {\n    if (missingChars.length === 0) return;\n    const map = getFontMap(fontId);\n    const toFetch = missingChars.filter((c) => !map.has(c));\n    if (toFetch.length === 0) return;\n\n    const batchKey = `${fontId}:${toFetch.join(\"\")}`;\n    if (fontInflight.has(batchKey)) {\n      return fontInflight.get(batchKey);\n    }\n\n    const p = (async () => {\n      try {\n        const input = toFetch.join(\"\");\n        const data = await requestEdge(\"/api/font/decrypt\", {\n          method: \"POST\",\n          body: { text: input, font_id: fontId },\n        });\n        const decoded = [...String(data?.decrypted || input)];\n        for (let i = 0; i < toFetch.length; i++) {\n          map.set(toFetch[i], decoded[i] || toFetch[i]);\n        }\n      } catch (err) {\n        console.warn(\"[fqe:font] 字体解密请求失败:\", err);\n      } finally {\n        fontInflight.delete(batchKey);\n      }\n    })();\n\n    fontInflight.set(batchKey, p);\n    return p;\n  }\n\n  async function decryptFontElement(element) {\n    if (!settings.decryptFont || !element || !element.isConnected) return;\n    const fontId = detectFontId(element);\n    if (!fontId) return;\n\n    const textNodes = [];\n    const missing = new Set();\n    const map = getFontMap(fontId);\n\n    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {\n      acceptNode(node) {\n        const owner = node.parentElement?.closest(FONT_SELECTOR);\n        return owner && owner !== element ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;\n      },\n    });\n\n    let node;\n    while ((node = walker.nextNode())) {\n      const val = node.nodeValue;\n      if (!val) continue;\n      const pua = collectPrivateChars(val);\n      if (pua.size === 0) continue;\n      textNodes.push(node);\n      for (const ch of pua) {\n        if (!map.has(ch)) missing.add(ch);\n      }\n    }\n\n    if (textNodes.length === 0) return;\n    if (missing.size > 0) {\n      await resolveFontChars(fontId, [...missing]);\n    }\n\n    for (const tn of textNodes) {\n      if (!tn.isConnected || !tn.nodeValue) continue;\n      let changed = false;\n      let out = \"\";\n      for (const ch of tn.nodeValue) {\n        const mapped = map.get(ch);\n        if (mapped && mapped !== ch) {\n          out += mapped;\n          changed = true;\n        } else {\n          out += ch;\n        }\n      }\n      if (changed) tn.nodeValue = out;\n    }\n  }\n\n  function scanAndDecryptFonts(root = document) {\n    if (!settings.decryptFont || !root) return;\n    if (root instanceof Element && root.matches(FONT_SELECTOR)) {\n      void decryptFontElement(root);\n    }\n    if (typeof root.querySelectorAll === \"function\") {\n      root.querySelectorAll(FONT_SELECTOR).forEach((el) => void decryptFontElement(el));\n    }\n  }\n\n  function initFontObserver() {\n    const observer = new MutationObserver((mutations) => {\n      if (!settings.decryptFont) return;\n      for (const m of mutations) {\n        if (m.type === \"characterData\") {\n          const host = m.target.parentElement?.closest(FONT_SELECTOR);\n          if (host) void decryptFontElement(host);\n          continue;\n        }\n        for (const added of m.addedNodes) {\n          if (added.nodeType === Node.ELEMENT_NODE) {\n            scanAndDecryptFonts(added);\n          }\n        }\n      }\n    });\n    const start = () => {\n      observer.observe(document.documentElement, {\n        childList: true,\n        subtree: true,\n        characterData: true,\n      });\n      scanAndDecryptFonts(document);\n    };\n    if (document.documentElement) start();\n    else document.addEventListener(\"DOMContentLoaded\", start, { once: true });\n  }\n\n  // ========================== Footnotes Helper ==========================\n\n  function processFootnotes(root) {\n    const notes = [];\n    root.querySelectorAll(\"[data-footnote], p.footnote, span.footnote\").forEach((el) => {\n      const text = (el.getAttribute(\"data-footnote\") || el.textContent || \"\").trim();\n      if (!text) return;\n      const idx = notes.push(text);\n      const ref = document.createElement(\"sup\");\n      ref.className = \"fqe-footnote-ref\";\n      ref.textContent = `[${idx}]`;\n      ref.dataset.noteIndex = String(idx - 1);\n      ref.title = text;\n      if (el.hasAttribute(\"data-footnote\")) {\n        el.removeAttribute(\"data-footnote\");\n        el.insertAdjacentElement(\"afterend\", ref);\n      } else {\n        el.replaceWith(ref);\n      }\n    });\n\n    if (notes.length === 0) return;\n    const section = document.createElement(\"section\");\n    section.className = \"fqe-footnote\";\n    const title = document.createElement(\"div\");\n    title.className = \"fqe-footnote-title\";\n    title.textContent = \"本章注释\";\n    const ol = document.createElement(\"ol\");\n    ol.className = \"fqe-footnote-list\";\n    notes.forEach((txt, i) => {\n      const li = document.createElement(\"li\");\n      li.id = `fqe-note-${i}`;\n      li.textContent = txt;\n      ol.appendChild(li);\n    });\n    section.appendChild(title);\n    section.appendChild(ol);\n    root.appendChild(section);\n  }\n\n  function bindFootnoteInteraction(container) {\n    container.addEventListener(\"click\", (e) => {\n      const ref = e.target.closest(\".fqe-footnote-ref\");\n      if (!ref) return;\n      const idx = ref.dataset.noteIndex;\n      const target = container.querySelector(`#fqe-note-${idx}`);\n      if (!target) return;\n      target.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\n      target.classList.add(\"fqe-footnote-active\");\n      setTimeout(() => target.classList.remove(\"fqe-footnote-active\"), 1800);\n    });\n  }\n\n  // ========================== Reader Page Unlocking ==========================\n\n  let latestItemId = \"\";\n  let currentBook = null;\n  let currentChapterData = null;\n\n  function isReaderPath(path = window.location.pathname) {\n    return /^\\/reader\\/\\d+/.test(path);\n  }\n\n  function getReaderItemId(path = window.location.pathname) {\n    const m = path.match(/^\\/reader\\/(\\d+)/);\n    return m ? m[1] : \"\";\n  }\n\n  function applyBookCssToDom(cssText) {\n    let styleEl = document.getElementById(BOOK_CSS_STYLE_ID);\n    if (!cssText) {\n      if (styleEl) styleEl.textContent = \"\";\n      return;\n    }\n    if (!styleEl) {\n      styleEl = document.createElement(\"style\");\n      styleEl.id = BOOK_CSS_STYLE_ID;\n      document.head.appendChild(styleEl);\n    }\n    styleEl.textContent = cssText;\n  }\n\n  function ensureReaderContainer(originContainer, isComic) {\n    let custom = document.getElementById(READER_CONTAINER_ID);\n    if (!custom) {\n      custom = originContainer.cloneNode(false);\n      custom.id = READER_CONTAINER_ID;\n      custom.classList.add(\"fqa\");\n      originContainer.insertAdjacentElement(\"beforebegin\", custom);\n    }\n    custom.classList.toggle(\"fqe-comic-reader\", isComic);\n    if (settings.allowCopy) custom.classList.remove(\"noselect\");\n    custom.innerHTML = \"\";\n    originContainer.classList.add(\"fqe-hide\");\n    return custom;\n  }\n\n  function updateCatalogDrawer(el, book) {\n    if (!el || !book?.book_id) return;\n    const countEl = el.querySelector(\".reader-catalog-operator-left\");\n    if (countEl && Array.isArray(book.chapter_list)) {\n      countEl.textContent = `目录・${book.chapter_list.length}`;\n    }\n    const cover = el.querySelector(\".reader-catalog-header-left > img\");\n    if (cover && !cover.src && (book.hd_cover_url || book.cover_url)) {\n      cover.src = book.hd_cover_url || book.cover_url;\n    }\n    const nameEl = el.querySelector(\".reader-catalog-book-name\");\n    if (nameEl && book.title && !nameEl.dataset.fqeBound) {\n      const cloned = nameEl.cloneNode(true);\n      cloned.dataset.fqeBound = \"1\";\n      const icon = cloned.querySelector(\"svg\");\n      cloned.textContent = book.title;\n      if (icon) cloned.appendChild(icon);\n      cloned.addEventListener(\"click\", () => {\n        window.open(`https://fanqienovel.com/page/${book.book_id}`, \"_blank\");\n      });\n      nameEl.replaceWith(cloned);\n    }\n    const authorEl = el.querySelector(\".reader-catalog-author\");\n    if (authorEl && !authorEl.textContent.trim() && book.author) {\n      authorEl.textContent = book.author;\n    }\n    const descEl = el.querySelector(\".reader-catalog-desc\");\n    const lastCh = book.chapter_list?.[book.chapter_list.length - 1];\n    if (descEl && lastCh) {\n      if (descEl.textContent.trim() === \"・更新\") {\n        descEl.textContent = `${lastCh.update_time.slice(0, 10)}・更新`;\n      }\n      descEl.title = `${lastCh.title}・${lastCh.update_time}`;\n    }\n  }\n\n  let catalogObserverStarted = false;\n  function watchCatalogDrawer() {\n    if (catalogObserverStarted) return;\n    catalogObserverStarted = true;\n    new MutationObserver(() => {\n      if (!isReaderPath() || !currentBook) return;\n      const el = document.querySelector(CATALOG_SELECTOR);\n      if (el && el.classList.contains(CATALOG_READY_CLASS)) {\n        updateCatalogDrawer(el, currentBook);\n      }\n    }).observe(document.documentElement, {\n      childList: true,\n      subtree: true,\n      attributes: true,\n      attributeFilter: [\"class\"],\n    });\n  }\n\n  function updateReaderMetadata(itemId, chapter, book) {\n    const title = chapter?.novel_data?.title || chapter?.title || \"\";\n    const titleEl = document.querySelector(\"h1.muye-reader-title\");\n    if (titleEl && title) {\n      titleEl.textContent = title;\n    }\n\n    const chItem = book?.chapter_list?.find((c) => String(c.item_id) === String(itemId));\n    if (chItem && book?.title) {\n      document.title = `${chItem.title} - ${book.title} - 番茄小说`;\n    }\n\n    const origSub = document.querySelector(\"div.muye-reader-subtitle:not(#fqe-subtitle)\");\n    if (!origSub || !chItem) return;\n\n    document.getElementById(\"fqe-subtitle\")?.remove();\n    const sub = origSub.cloneNode(false);\n    sub.id = \"fqe-subtitle\";\n    sub.classList.remove(\"fqe-hide\");\n    origSub.classList.add(\"fqe-hide\");\n\n    const pieces = [];\n    if (chItem.volume_title) pieces.push(chItem.volume_title);\n    const wordNum = chapter?.novel_data?.chapter_word_number || chItem.char_count;\n    if (wordNum) pieces.push(`本章字数：${wordNum}字`);\n    if (chItem.update_time) pieces.push(`更新时间：${chItem.update_time}`);\n\n    for (const text of pieces) {\n      const span = document.createElement(\"span\");\n      span.className = \"desc-item\";\n      span.textContent = text;\n      sub.appendChild(span);\n    }\n    origSub.insertAdjacentElement(\"afterend\", sub);\n  }\n\n  async function unlockCurrentChapter() {\n    if (!settings.unlockReader || !isReaderPath()) return;\n    const itemId = getReaderItemId();\n    if (!itemId) return;\n    latestItemId = itemId;\n\n    const originContainer = await waitForElement(\"div.muye-reader-content:not(.fqa)\", 10000);\n    if (!originContainer || latestItemId !== itemId) return;\n\n    const custom = ensureReaderContainer(originContainer, false);\n    custom.innerHTML = `<div class=\"fqe-status-banner\"><span>正在通过 EdgeOne 解锁章节正文...</span></div>`;\n\n    try {\n      const chapter = await fetchChapter(itemId, \"raw\");\n      if (latestItemId !== itemId) return;\n      currentChapterData = chapter;\n\n      if (chapter.content_type === \"comic\" && chapter.comic?.images?.length) {\n        const comicBox = ensureReaderContainer(originContainer, true);\n        for (const pic of chapter.comic.images) {\n          const img = document.createElement(\"img\");\n          img.className = \"fqe-comic-img\";\n          img.alt = `第 ${pic.index + 1} 页`;\n          img.loading = \"lazy\";\n          img.src = withImageAuth(pic.decrypted_url || pic.url);\n          img.addEventListener(\"load\", () => img.classList.add(\"fqe-loaded\"));\n          img.addEventListener(\"error\", () => {\n            img.alt = `第 ${pic.index + 1} 页加载失败（点击重试）`;\n            img.style.cursor = \"pointer\";\n            img.onclick = () => {\n              img.src = withImageAuth(pic.decrypted_url || pic.url) + `&_r=${Date.now()}`;\n            };\n          });\n          comicBox.appendChild(img);\n        }\n      } else if (typeof chapter.content === \"string\") {\n        if (settings.loadBookCss && chapter.novel_data?.css_map) {\n          fetchScopedBookCss(chapter.novel_data.css_map, `#${READER_CONTAINER_ID}`)\n            .then((css) => {\n              if (latestItemId === itemId) applyBookCssToDom(css);\n            })\n            .catch(() => {});\n        } else {\n          applyBookCssToDom(\"\");\n        }\n\n        const parser = new DOMParser();\n        const doc = parser.parseFromString(chapter.content, \"text/html\");\n        const body = doc.body;\n        body.querySelectorAll('link[rel=\"stylesheet\"], script').forEach((n) => n.remove());\n\n        const chapterTitle = chapter.novel_data?.title || document.querySelector(\"h1.muye-reader-title\")?.textContent?.trim() || \"\";\n        let article = body.querySelector(\"article\");\n        let contentRoot = article || body;\n\n        // 移除与标题重复的前导标题节点\n        const children = Array.from(contentRoot.children);\n        for (let i = 0; i < Math.min(2, children.length); i++) {\n          const t = (children[i].textContent || \"\").replace(/\\s+/g, \"\");\n          const normTitle = chapterTitle.replace(/\\s+/g, \"\");\n          if (normTitle && t && (t === normTitle || t.includes(normTitle))) {\n            children[i].remove();\n            break;\n          }\n        }\n\n        processFootnotes(contentRoot);\n        if (!article) {\n          article = document.createElement(\"article\");\n          article.innerHTML = contentRoot.innerHTML;\n          contentRoot = article;\n        }\n\n        const novelBox = ensureReaderContainer(originContainer, false);\n        novelBox.appendChild(contentRoot);\n        bindFootnoteInteraction(novelBox);\n      } else {\n        throw new Error(\"未获取到可渲染的正文内容\");\n      }\n\n      // 异步补全书籍与目录信息\n      const bookId =\n        chapter?.novel_data?.book_id ||\n        unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId ||\n        \"\";\n      if (bookId) {\n        if (!currentBook || String(currentBook.book_id) !== String(bookId)) {\n          currentBook = await fetchBookWithCatalog(bookId).catch(() => null);\n        }\n        if (latestItemId === itemId && currentBook) {\n          updateReaderMetadata(itemId, chapter, currentBook);\n          const drawer = document.querySelector(CATALOG_SELECTOR);\n          if (drawer?.classList.contains(CATALOG_READY_CLASS)) {\n            updateCatalogDrawer(drawer, currentBook);\n          }\n        }\n      }\n\n      // 如果听书面板处于打开状态，自动切章\n      if (audioState.open) {\n        void loadAudioChapter(itemId);\n      }\n    } catch (err) {\n      if (latestItemId !== itemId) return;\n      console.error(\"[fqe:reader] 解锁章节失败:\", err);\n      custom.innerHTML = \"\";\n      const banner = document.createElement(\"div\");\n      banner.className = \"fqe-status-banner\";\n      banner.innerHTML = `<span>EdgeOne 解锁失败：${escapeHtml(err.message || err)}</span>`;\n      const retryBtn = document.createElement(\"button\");\n      retryBtn.textContent = \"重试\";\n      retryBtn.addEventListener(\"click\", () => void unlockCurrentChapter());\n      const cfgBtn = document.createElement(\"button\");\n      cfgBtn.textContent = \"设置\";\n      cfgBtn.style.background = \"#475569\";\n      cfgBtn.style.borderColor = \"#475569\";\n      cfgBtn.addEventListener(\"click\", () => openSettingsModal());\n      const actions = document.createElement(\"div\");\n      actions.style.display = \"flex\";\n      actions.style.gap = \"8px\";\n      actions.appendChild(retryBtn);\n      actions.appendChild(cfgBtn);\n      banner.appendChild(actions);\n      custom.appendChild(banner);\n    }\n  }\n\n  function injectReaderToolbarButtons() {\n    if (!isReaderPath()) return;\n    const toolbar = document.querySelector(\"div.reader-toolbar > div\");\n    const sampleBtn = document.querySelector(\"div.reader-toolbar > div > div:nth-child(3)\");\n    if (!toolbar || !sampleBtn) return;\n\n    if (settings.enableAudiobook && !document.getElementById(\"fqe-toggle-audiobook\")) {\n      const btn = sampleBtn.cloneNode(true);\n      btn.id = \"fqe-toggle-audiobook\";\n      const icon = document.createElement(\"span\");\n      icon.textContent = \"听\";\n      icon.className = \"muyeicon-icon reader-toolbar-item-icon\";\n      icon.style.cssText = \"width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;\";\n      if (btn.firstChild) btn.firstChild.replaceWith(icon);\n      if (btn.lastChild) btn.lastChild.textContent = \"听书\";\n      btn.addEventListener(\"click\", () => void toggleAudioPanel());\n      toolbar.appendChild(btn);\n    }\n\n    if (!document.getElementById(\"fqe-open-settings\")) {\n      const btn = sampleBtn.cloneNode(true);\n      btn.id = \"fqe-open-settings\";\n      const icon = document.createElement(\"span\");\n      icon.textContent = \"⚙\";\n      icon.className = \"muyeicon-icon reader-toolbar-item-icon\";\n      icon.style.cssText = \"width:24px;height:24px;font-size:20px;line-height:24px;display:inline-block;text-align:center;\";\n      if (btn.firstChild) btn.firstChild.replaceWith(icon);\n      if (btn.lastChild) btn.lastChild.textContent = \"助手\";\n      btn.addEventListener(\"click\", () => openSettingsModal());\n      toolbar.appendChild(btn);\n    }\n  }\n\n  // ========================== Audiobook Floating Panel ==========================\n\n  const audioState = {\n    open: false,\n    tonesBookId: \"\",\n    tones: [],\n    toneId: \"\",\n    timepoints: [],\n    lastHighlightKey: \"\",\n    panel: null,\n    audioEl: null,\n    statusEl: null,\n    selectEl: null,\n    rateEl: null,\n    session: null,\n  };\n\n  function cleanupAudioSession() {\n    if (audioState.session) {\n      audioState.session.aborted = true;\n      if (typeof audioState.session.cleanup === \"function\") {\n        try { audioState.session.cleanup(); } catch {}\n      }\n      audioState.session = null;\n    }\n  }\n\n  function clearParaHighlight() {\n    audioState.lastHighlightKey = \"\";\n    document.querySelectorAll(\".fqe-para-active\").forEach((el) => el.classList.remove(\"fqe-para-active\"));\n  }\n\n  function highlightParagraphByTime(ms) {\n    if (!audioState.timepoints.length) return;\n    const hit = audioState.timepoints.find((tp) => ms >= tp.startms && ms <= tp.endms);\n    if (!hit) return;\n    const key = hit.is_title ? \"title\" : `p:${hit.startidx}`;\n    if (key === audioState.lastHighlightKey) return;\n    clearParaHighlight();\n    audioState.lastHighlightKey = key;\n    if (hit.is_title) {\n      document.querySelector(\"h1.muye-reader-title\")?.classList.add(\"fqe-para-active\");\n      return;\n    }\n    const paras = document.querySelectorAll(`#${READER_CONTAINER_ID} p, div.muye-reader-content:not(.fqe-hide) p`);\n    const target = paras[hit.startidx];\n    if (target) {\n      target.classList.add(\"fqe-para-active\");\n      target.scrollIntoView({ block: \"nearest\", behavior: \"smooth\" });\n    }\n  }\n\n  function closeAudioPanel() {\n    audioState.open = false;\n    cleanupAudioSession();\n    clearParaHighlight();\n    if (audioState.audioEl) {\n      audioState.audioEl.pause();\n      audioState.audioEl.removeAttribute(\"src\");\n      audioState.audioEl.load();\n    }\n    audioState.panel?.remove();\n    audioState.panel = null;\n    audioState.audioEl = null;\n    audioState.statusEl = null;\n    audioState.selectEl = null;\n    audioState.rateEl = null;\n  }\n\n  function resolveAudioBookId() {\n    if (currentBook?.book_id) return String(currentBook.book_id);\n    if (currentChapterData?.novel_data?.book_id) return String(currentChapterData.novel_data.book_id);\n    try {\n      const stateId = unsafeWindow.__INITIAL_STATE__?.reader?.chapterData?.bookId;\n      if (stateId) return String(stateId);\n    } catch {}\n    const linkHref = document.querySelector('a[href*=\"/page/\"]')?.getAttribute(\"href\") || \"\";\n    const m = linkHref.match(/\\/page\\/(\\d+)/);\n    return m ? m[1] : \"\";\n  }\n\n  function parseAudioM3u8(m3u8Text, baseUrl) {\n    let initUrl = \"\";\n    const segments = [];\n    let nextDur = 0;\n    let cursor = 0;\n    for (const rawLine of String(m3u8Text || \"\").split(/\\r?\\n/)) {\n      const line = rawLine.trim();\n      if (!line) continue;\n      if (line.startsWith(\"#EXT-X-MAP:\")) {\n        const m = /URI=\"([^\"]+)\"/.exec(line);\n        if (m) initUrl = new URL(m[1], baseUrl).toString();\n      } else if (line.startsWith(\"#EXTINF:\")) {\n        nextDur = parseFloat(line.slice(8)) || 0;\n      } else if (!line.startsWith(\"#\")) {\n        const dur = nextDur > 0 ? nextDur : 10;\n        segments.push({\n          index: segments.length,\n          url: new URL(line, baseUrl).toString(),\n          duration: dur,\n          start: cursor,\n          end: cursor + dur,\n        });\n        cursor += dur;\n        nextDur = 0;\n      }\n    }\n    return { initUrl, segments, totalDuration: cursor };\n  }\n\n  function concatU8(...arrs) {\n    const out = new Uint8Array(arrs.reduce((s, a) => s + a.length, 0));\n    let o = 0;\n    for (const a of arrs) {\n      out.set(a, o);\n      o += a.length;\n    }\n    return out;\n  }\n\n  function ebmlHex(hexStr) {\n    return new Uint8Array(hexStr.match(/../g).map((h) => parseInt(h, 16)));\n  }\n\n  function ebmlUint(n) {\n    let v = BigInt(Math.max(0, Math.round(n)));\n    const a = [];\n    do {\n      a.unshift(Number(v & 0xffn));\n      v >>= 8n;\n    } while (v > 0n);\n    return new Uint8Array(a);\n  }\n\n  function ebmlEl(idHex, payload) {\n    const len = payload.length;\n    let w = 1;\n    while (w <= 4 && len >= 2 ** (7 * w) - 1) w++;\n    const vint = new Uint8Array(w);\n    let v = len;\n    for (let i = w - 1; i >= 0; i--) {\n      vint[i] = v & 0xff;\n      v = Math.floor(v / 256);\n    }\n    vint[0] |= 1 << (8 - w);\n    return concatU8(ebmlHex(idHex), vint, payload);\n  }\n\n  function parseFmp4OpusMeta(initBytes) {\n    const dv = new DataView(initBytes.buffer, initBytes.byteOffset, initBytes.byteLength);\n    let timescale = 48000;\n    let channels = 1;\n    let preSkip = 312;\n    const scan = (s, e) => {\n      let o = s;\n      while (o + 8 <= e) {\n        const sz = dv.getUint32(o, false);\n        if (sz < 8 || o + sz > e) break;\n        const tp = String.fromCharCode(initBytes[o + 4], initBytes[o + 5], initBytes[o + 6], initBytes[o + 7]);\n        if (tp === \"mdhd\") {\n          const ver = initBytes[o + 8];\n          timescale = dv.getUint32(o + (ver === 1 ? 28 : 20), false) || 48000;\n        } else if (tp === \"dOps\" && sz >= 18) {\n          channels = initBytes[o + 9] || 1;\n          preSkip = dv.getUint16(o + 10, false);\n        } else if (tp === \"moov\" || tp === \"trak\" || tp === \"mdia\" || tp === \"minf\" || tp === \"stbl\") {\n          scan(o + 8, o + sz);\n        } else if (tp === \"stsd\") {\n          scan(o + 16, o + sz);\n        } else if (tp === \"Opus\" || tp === \"enca\") {\n          scan(o + 36, o + sz);\n        }\n        o += sz;\n      }\n    };\n    scan(0, initBytes.length);\n    return { timescale, channels, preSkip };\n  }\n\n  function buildWebmOpusInit(meta, totalDurationSec) {\n    const te = new TextEncoder();\n    const ebml = ebmlEl(\n      \"1A45DFA3\",\n      concatU8(\n        ebmlEl(\"4286\", ebmlHex(\"01\")),\n        ebmlEl(\"42F7\", ebmlHex(\"01\")),\n        ebmlEl(\"42F2\", ebmlHex(\"04\")),\n        ebmlEl(\"42F3\", ebmlHex(\"08\")),\n        ebmlEl(\"4282\", te.encode(\"webm\")),\n        ebmlEl(\"4287\", ebmlHex(\"04\")),\n        ebmlEl(\"4285\", ebmlHex(\"02\"))\n      )\n    );\n    const durBytes = new Uint8Array(8);\n    new DataView(durBytes.buffer).setFloat64(0, Math.max(0.1, totalDurationSec || 0), false);\n    const info = ebmlEl(\n      \"1549A966\",\n      concatU8(\n        ebmlEl(\"2AD7B1\", ebmlUint(1_000_000)),\n        ebmlEl(\"4489\", durBytes),\n        ebmlEl(\"4D80\", te.encode(\"fqedge\")),\n        ebmlEl(\"5741\", te.encode(\"fqedge\"))\n      )\n    );\n    const opusHead = new Uint8Array(19);\n    opusHead.set(te.encode(\"OpusHead\"), 0);\n    opusHead[8] = 1;\n    opusHead[9] = meta.channels;\n    const odv = new DataView(opusHead.buffer);\n    odv.setUint16(10, meta.preSkip, true);\n    odv.setUint32(12, 48000, true);\n    const sr = new Uint8Array(4);\n    new DataView(sr.buffer).setFloat32(0, 48000, false);\n    const codecDelayNs = Math.round((meta.preSkip * 1e9) / 48000);\n    const track = ebmlEl(\n      \"AE\",\n      concatU8(\n        ebmlEl(\"D7\", ebmlHex(\"01\")),\n        ebmlEl(\"73C5\", ebmlUint(1)),\n        ebmlEl(\"83\", ebmlHex(\"02\")),\n        ebmlEl(\"86\", te.encode(\"A_OPUS\")),\n        ebmlEl(\"63A2\", opusHead),\n        ebmlEl(\"56AA\", ebmlUint(codecDelayNs)),\n        ebmlEl(\"56BB\", ebmlUint(80_000_000)),\n        ebmlEl(\"E1\", concatU8(ebmlEl(\"B5\", sr), ebmlEl(\"9F\", ebmlUint(meta.channels))))\n      )\n    );\n    return concatU8(ebml, ebmlHex(\"1853806701FFFFFFFFFFFFFF\"), info, ebmlEl(\"1654AE6B\", track));\n  }\n\n  function fmp4SegToWebmClusters(segBytes, meta) {\n    const dv = new DataView(segBytes.buffer, segBytes.byteOffset, segBytes.byteLength);\n    let baseTick = 0;\n    const sampleDurs = [];\n    const sampleSizes = [];\n    let mdatPayloadOff = -1;\n\n    const parseMoof = (s, e) => {\n      let o = s;\n      while (o + 8 <= e) {\n        const sz = dv.getUint32(o, false);\n        if (sz < 8 || o + sz > e) break;\n        const tp = String.fromCharCode(segBytes[o + 4], segBytes[o + 5], segBytes[o + 6], segBytes[o + 7]);\n        if (tp === \"moof\" || tp === \"traf\") {\n          parseMoof(o + 8, o + sz);\n        } else if (tp === \"tfdt\") {\n          baseTick =\n            segBytes[o + 8] === 1\n              ? Number(dv.getBigUint64(o + 12, false))\n              : dv.getUint32(o + 12, false);\n        } else if (tp === \"trun\") {\n          const flags = dv.getUint32(o + 8, false) & 0xffffff;\n          const cnt = dv.getUint32(o + 12, false);\n          let p = o + 16;\n          if (flags & 0x001) p += 4;\n          if (flags & 0x004) p += 4;\n          for (let i = 0; i < cnt; i++) {\n            const d = flags & 0x100 ? dv.getUint32(p, false) : 960;\n            if (flags & 0x100) p += 4;\n            const z = flags & 0x200 ? dv.getUint32(p, false) : 0;\n            if (flags & 0x200) p += 4;\n            if (flags & 0x400) p += 4;\n            if (flags & 0x800) p += 4;\n            sampleDurs.push(d);\n            sampleSizes.push(z);\n          }\n        }\n        o += sz;\n      }\n    };\n\n    let off = 0;\n    while (off + 8 <= segBytes.length) {\n      const sz = dv.getUint32(off, false);\n      if (sz < 8 || off + sz > segBytes.length) break;\n      const tp = String.fromCharCode(segBytes[off + 4], segBytes[off + 5], segBytes[off + 6], segBytes[off + 7]);\n      if (tp === \"moof\") parseMoof(off, off + sz);\n      else if (tp === \"mdat\") {\n        mdatPayloadOff = off + 8;\n        break;\n      }\n      off += sz;\n    }\n\n    const clusters = [];\n    let curTick = baseTick;\n    let mOff = mdatPayloadOff;\n    let clusterBaseMs = -1;\n    let blocks = [];\n    const flushCluster = () => {\n      if (!blocks.length) return;\n      clusters.push(ebmlEl(\"1F43B675\", concatU8(ebmlEl(\"E7\", ebmlUint(clusterBaseMs)), ...blocks)));\n      blocks = [];\n      clusterBaseMs = -1;\n    };\n\n    for (let i = 0; i < sampleSizes.length && mOff >= 0 && mOff + sampleSizes[i] <= segBytes.length; i++) {\n      const pkt = segBytes.subarray(mOff, mOff + sampleSizes[i]);\n      mOff += sampleSizes[i];\n      const tsMs = Math.round((Math.max(0, curTick - meta.preSkip) * 1000) / meta.timescale);\n      curTick += sampleDurs[i];\n      if (clusterBaseMs < 0 || tsMs - clusterBaseMs > 25000) {\n        flushCluster();\n        clusterBaseMs = tsMs;\n      }\n      const rel = Math.max(-32768, Math.min(32767, tsMs - clusterBaseMs));\n      const hdr = new Uint8Array([0x81, (rel >> 8) & 0xff, rel & 0xff, 0x80]);\n      blocks.push(ebmlEl(\"A3\", concatU8(hdr, pkt)));\n    }\n    flushCluster();\n    return concatU8(...clusters);\n  }\n\n  function detectAudioMseSpec(initBytes, totalDurationSec) {\n    if (typeof MediaSource === \"undefined\") return null;\n    let ascii = \"\";\n    for (let i = 0; i < initBytes.length; i++) {\n      const c = initBytes[i];\n      ascii += c >= 32 && c < 127 ? String.fromCharCode(c) : \" \";\n    }\n    // Chromium MP4 MSE rejects Opus inside fMP4 SourceBuffer, so repackage Opus samples to WebM EBML\n    if (ascii.includes(\"Opus\") && MediaSource.isTypeSupported('audio/webm; codecs=\"opus\"')) {\n      const opusMeta = parseFmp4OpusMeta(initBytes);\n      return {\n        mime: 'audio/webm; codecs=\"opus\"',\n        initSegment: buildWebmOpusInit(opusMeta, totalDurationSec),\n        transformSeg: (segBytes) => fmp4SegToWebmClusters(segBytes, opusMeta),\n      };\n    }\n    const candidates = [];\n    if (ascii.includes(\"fLaC\")) candidates.push('audio/mp4; codecs=\"flac\"');\n    if (ascii.includes(\"ec-3\")) candidates.push('audio/mp4; codecs=\"ec-3\"');\n    if (ascii.includes(\"ac-3\")) candidates.push('audio/mp4; codecs=\"ac-3\"');\n    candidates.push('audio/mp4; codecs=\"mp4a.40.2\"');\n    candidates.push('audio/mp4; codecs=\"mp4a.40.5\"');\n    if (ascii.includes(\"Opus\")) candidates.push('audio/mp4; codecs=\"opus\"');\n    candidates.push(\"audio/mp4\");\n    const mime = candidates.find((c) => MediaSource.isTypeSupported(c)) || \"\";\n    if (!mime) return null;\n    return { mime, initSegment: initBytes, transformSeg: (segBytes) => segBytes };\n  }\n\n  async function playAudioHlsMse(audioEl, hlsUrl, session, onReady) {\n    const m3u8Text = await requestEdge(hlsUrl, { responseType: \"text\", timeout: 20000 });\n    if (session.aborted) return;\n\n    const playlist = parseAudioM3u8(m3u8Text, hlsUrl);\n    if (!playlist.initUrl || playlist.segments.length === 0) {\n      throw new Error(\"HLS 播放列表为空\");\n    }\n\n    const rawInitBytes = await requestEdge(playlist.initUrl, { responseType: \"arraybuffer\", timeout: 20000 });\n    if (session.aborted) return;\n\n    const mseSpec = detectAudioMseSpec(rawInitBytes, playlist.totalDuration);\n    if (!mseSpec) {\n      throw new Error(\"浏览器 MSE 不支持当前音频编码\");\n    }\n\n    const ms = new MediaSource();\n    const objectUrl = URL.createObjectURL(ms);\n    let sourceBuffer = null;\n    let pumping = false;\n    let pendingSeekIdx = -1;\n    let firstSegAppended = false;\n    const loaded = new Set();\n\n    const waitMsOpen = new Promise((resolve, reject) => {\n      ms.addEventListener(\"sourceopen\", resolve, { once: true });\n      ms.addEventListener(\"error\", () => reject(new Error(\"MediaSource 初始化失败\")), { once: true });\n    });\n\n    session.cleanup = () => {\n      try { audioEl.removeEventListener(\"timeupdate\", onPumpTrigger); } catch {}\n      try { audioEl.removeEventListener(\"seeking\", onSeeking); } catch {}\n      try {\n        if (ms.readyState === \"open\") {\n          if (sourceBuffer?.updating) sourceBuffer.abort();\n          ms.endOfStream();\n        }\n      } catch {}\n      try { URL.revokeObjectURL(objectUrl); } catch {}\n    };\n\n    const appendBytes = (u8) =>\n      new Promise((resolve, reject) => {\n        if (session.aborted || ms.readyState !== \"open\" || !sourceBuffer) {\n          resolve(false);\n          return;\n        }\n        const run = () => {\n          if (session.aborted || ms.readyState !== \"open\") {\n            resolve(false);\n            return;\n          }\n          const onEnd = () => {\n            sourceBuffer.removeEventListener(\"updateend\", onEnd);\n            sourceBuffer.removeEventListener(\"error\", onErr);\n            resolve(true);\n          };\n          const onErr = () => {\n            sourceBuffer.removeEventListener(\"updateend\", onEnd);\n            sourceBuffer.removeEventListener(\"error\", onErr);\n            reject(new Error(\"SourceBuffer 写入失败\"));\n          };\n          sourceBuffer.addEventListener(\"updateend\", onEnd, { once: true });\n          sourceBuffer.addEventListener(\"error\", onErr, { once: true });\n          sourceBuffer.appendBuffer(u8);\n        };\n        if (sourceBuffer.updating) {\n          sourceBuffer.addEventListener(\"updateend\", run, { once: true });\n        } else {\n          run();\n        }\n      });\n\n    const findSegAtTime = (sec) => {\n      for (let i = 0; i < playlist.segments.length; i++) {\n        if (sec < playlist.segments[i].end) return i;\n      }\n      return Math.max(0, playlist.segments.length - 1);\n    };\n\n    const pump = async () => {\n      if (pumping || session.aborted || ms.readyState !== \"open\" || !sourceBuffer) return;\n      pumping = true;\n      try {\n        while (!session.aborted && ms.readyState === \"open\") {\n          let nextIdx = -1;\n          if (pendingSeekIdx >= 0) {\n            nextIdx = pendingSeekIdx;\n            pendingSeekIdx = -1;\n            if (loaded.has(nextIdx)) continue;\n          } else {\n            const cur = audioEl.currentTime || 0;\n            const curIdx = findSegAtTime(cur);\n            for (let i = curIdx; i < playlist.segments.length; i++) {\n              const seg = playlist.segments[i];\n              if (!loaded.has(i)) {\n                // Keep ~40s buffered ahead of playback cursor\n                if (i === curIdx || seg.start <= cur + 40) nextIdx = i;\n                break;\n              }\n            }\n            if (nextIdx === -1) {\n              // Backfill earlier gaps once ahead buffer is healthy so endOfStream completes cleanly\n              for (let i = 0; i < curIdx; i++) {\n                if (!loaded.has(i)) {\n                  nextIdx = i;\n                  break;\n                }\n              }\n            }\n          }\n\n          if (nextIdx === -1) {\n            if (loaded.size >= playlist.segments.length && ms.readyState === \"open\" && !sourceBuffer.updating) {\n              try { ms.endOfStream(); } catch {}\n            }\n            break;\n          }\n\n          const seg = playlist.segments[nextIdx];\n          const segBytes = await requestEdge(seg.url, { responseType: \"arraybuffer\", timeout: 25000 });\n          if (session.aborted || ms.readyState !== \"open\") break;\n\n          const appended = await appendBytes(mseSpec.transformSeg(segBytes));\n          if (!appended || session.aborted) break;\n          loaded.add(nextIdx);\n\n          if (!firstSegAppended) {\n            firstSegAppended = true;\n            if (typeof onReady === \"function\") onReady();\n          }\n        }\n      } catch (err) {\n        if (!session.aborted && audioState.statusEl) {\n          audioState.statusEl.textContent = `音频分段加载异常：${err.message || err}`;\n        }\n      } finally {\n        pumping = false;\n      }\n    };\n\n    const onPumpTrigger = () => {\n      if (!session.aborted) void pump();\n    };\n    const onSeeking = () => {\n      if (session.aborted) return;\n      const targetIdx = findSegAtTime(audioEl.currentTime || 0);\n      if (!loaded.has(targetIdx)) {\n        pendingSeekIdx = targetIdx;\n      }\n      void pump();\n    };\n\n    audioEl.addEventListener(\"timeupdate\", onPumpTrigger);\n    audioEl.addEventListener(\"seeking\", onSeeking);\n    audioEl.src = objectUrl;\n\n    await waitMsOpen;\n    if (session.aborted) return;\n\n    if (Number.isFinite(playlist.totalDuration) && playlist.totalDuration > 0) {\n      try { ms.duration = playlist.totalDuration; } catch {}\n    }\n    sourceBuffer = ms.addSourceBuffer(mseSpec.mime);\n    await appendBytes(mseSpec.initSegment);\n    if (session.aborted) return;\n\n    await pump();\n  }\n\n  async function toggleAudioPanel() {\n    if (audioState.open) {\n      closeAudioPanel();\n      return;\n    }\n    const itemId = getReaderItemId();\n    if (!itemId) return;\n\n    audioState.open = true;\n    const panel = document.createElement(\"div\");\n    panel.className = `fqe-audio-bar${isReaderDarkMode() ? \" fqe-dark\" : \"\"}`;\n    panel.innerHTML = `\n      <div class=\"fqe-audio-head\">\n        <span>🎧 EdgeOne AI 听书</span>\n        <button type=\"button\" class=\"fqe-close-btn\" title=\"关闭\">×</button>\n      </div>\n      <div class=\"fqe-audio-status\" style=\"font-size:12px;opacity:0.8;\">正在加载音色与播放信息...</div>\n      <div class=\"fqe-audio-controls\">\n        <select class=\"fqe-tone-select\"><option value=\"\">加载音色中...</option></select>\n        <select class=\"fqe-rate-select\" style=\"flex:0 0 74px;\">\n          <option value=\"0.75\">0.75x</option>\n          <option value=\"1\" selected>1.0x</option>\n          <option value=\"1.25\">1.25x</option>\n          <option value=\"1.5\">1.5x</option>\n          <option value=\"2\">2.0x</option>\n        </select>\n      </div>\n      <audio controls preload=\"auto\"></audio>\n    `;\n    panel.querySelector(\".fqe-close-btn\").addEventListener(\"click\", closeAudioPanel);\n    const selectEl = panel.querySelector(\".fqe-tone-select\");\n    const rateEl = panel.querySelector(\".fqe-rate-select\");\n    const audioEl = panel.querySelector(\"audio\");\n    const statusEl = panel.querySelector(\".fqe-audio-status\");\n\n    selectEl.addEventListener(\"change\", () => {\n      audioState.toneId = selectEl.value;\n      void loadAudioChapter(getReaderItemId());\n    });\n    rateEl.addEventListener(\"change\", () => {\n      audioEl.playbackRate = Number(rateEl.value) || 1;\n    });\n    audioEl.addEventListener(\"loadedmetadata\", () => {\n      audioEl.playbackRate = Number(rateEl.value) || 1;\n    });\n    audioEl.addEventListener(\"timeupdate\", () => {\n      highlightParagraphByTime(audioEl.currentTime * 1000);\n    });\n    audioEl.addEventListener(\"error\", () => {\n      if (!audioState.open || !audioState.session || audioState.session.aborted) return;\n      const errCode = audioEl.error?.code || 0;\n      statusEl.textContent = `音频播放失败（错误码 ${errCode}），可切换音色或确认 EdgeOne 服务已更新部署。`;\n    });\n\n    document.body.appendChild(panel);\n    audioState.panel = panel;\n    audioState.audioEl = audioEl;\n    audioState.statusEl = statusEl;\n    audioState.selectEl = selectEl;\n    audioState.rateEl = rateEl;\n\n    await loadAudioChapter(itemId);\n  }\n\n  async function loadAudioChapter(itemId) {\n    if (!audioState.open || !itemId) return;\n    const statusEl = audioState.statusEl;\n    const selectEl = audioState.selectEl;\n    const audioEl = audioState.audioEl;\n    if (!statusEl || !selectEl || !audioEl) return;\n\n    cleanupAudioSession();\n    clearParaHighlight();\n    const session = { aborted: false, cleanup: null };\n    audioState.session = session;\n\n    try {\n      const bookId = resolveAudioBookId();\n      if (bookId && audioState.tonesBookId !== bookId) {\n        audioState.tonesBookId = bookId;\n        audioState.tones = [];\n        audioState.toneId = \"\";\n        const tones = await requestEdge(\"/api/audio/tones\", { params: { book_id: bookId } }).catch(() => []);\n        if (session.aborted) return;\n        audioState.tones = Array.isArray(tones) ? tones : [];\n        selectEl.innerHTML = \"\";\n        if (audioState.tones.length === 0) {\n          selectEl.innerHTML = `<option value=\"0\">自动默认音色</option>`;\n          audioState.toneId = \"0\";\n        } else {\n          for (const t of audioState.tones) {\n            const opt = document.createElement(\"option\");\n            opt.value = String(t.id);\n            opt.textContent = t.name || `音色 ${t.id}`;\n            selectEl.appendChild(opt);\n          }\n          audioState.toneId = String(audioState.tones[0].id);\n          selectEl.value = audioState.toneId;\n        }\n      } else if (!bookId && selectEl.options.length <= 1) {\n        selectEl.innerHTML = `<option value=\"0\">自动默认音色</option>`;\n        if (!audioState.toneId) audioState.toneId = \"0\";\n      }\n\n      const toneId = audioState.toneId || \"0\";\n      statusEl.textContent = \"正在获取播放流与时间轴...\";\n      const playList = await requestEdge(\"/api/audio/playinfo\", {\n        params: { item_id: itemId, tone_id: toneId, book_id: bookId },\n      });\n      if (session.aborted) return;\n\n      const item = Array.isArray(playList) ? playList[0] : null;\n      if (!item || (!item.hls_url && !item.stream_url && !item.urls?.[0])) {\n        statusEl.textContent = \"未获取到该章节的音频地址\";\n        return;\n      }\n\n      const actualToneId = String(item.tone_id || toneId);\n      if (actualToneId !== audioState.toneId && Array.from(selectEl.options).some((o) => o.value === actualToneId)) {\n        audioState.toneId = actualToneId;\n        selectEl.value = actualToneId;\n      }\n\n      const timepoints = await requestEdge(\"/api/audio/timepoint\", {\n        params: { item_id: itemId, tone_id: actualToneId },\n      }).catch(() => []);\n      if (session.aborted) return;\n      audioState.timepoints = Array.isArray(timepoints) ? timepoints : [];\n\n      const applyReadyUi = () => {\n        if (session.aborted) return;\n        statusEl.textContent = `已就绪（时间轴段落：${audioState.timepoints.length}）`;\n        audioEl.playbackRate = Number(audioState.rateEl?.value) || 1;\n        audioEl.play().catch(() => {});\n      };\n\n      // 1. 优先使用按需切片解密 HLS (fMP4 + MSE)，避开 EdgeOne ~5MB OverSize 且支持断点/跳段\n      if (item.hls_url && typeof MediaSource !== \"undefined\") {\n        try {\n          statusEl.textContent = \"正在缓冲分段音频...\";\n          await playAudioHlsMse(audioEl, item.hls_url, session, applyReadyUi);\n          return;\n        } catch (mseErr) {\n          if (session.aborted) return;\n          cleanupAudioSession();\n          audioState.session = session;\n          console.warn(\"[fqe:audio] MSE 播放回退到流代理:\", mseErr);\n        }\n      }\n\n      // 2. Safari / 原生 HLS 播放列表支持\n      if (item.hls_url && audioEl.canPlayType(\"application/vnd.apple.mpegurl\")) {\n        audioEl.src = withImageAuth(item.hls_url);\n        applyReadyUi();\n        return;\n      }\n\n      // 3. 回退到 EdgeOne 服务端解密单文件流（注：超过 ~5MB 的长章节需先将 EdgeOne 升级到包含 play.m3u8 的版本）\n      const fallbackUrl = item.stream_url\n        ? withImageAuth(item.stream_url)\n        : !item.is_encrypt\n          ? item.urls?.[0] || \"\"\n          : \"\";\n      if (!fallbackUrl) {\n        statusEl.textContent = \"该音色为加密流且服务未启用 HLS 分片，请升级 EdgeOne 后端\";\n        return;\n      }\n      statusEl.textContent = \"正在通过流代理加载音频...\";\n      audioEl.addEventListener(\"canplay\", applyReadyUi, { once: true });\n      audioEl.src = fallbackUrl;\n      audioEl.play().catch(() => {});\n    } catch (err) {\n      if (session.aborted) return;\n      statusEl.textContent = `听书加载失败：${err.message || err}`;\n    }\n  }\n\n  // ========================== Pure-JS ZIP (STORE) & EPUB Builder ==========================\n\n  const CRC32_TABLE = (() => {\n    const tbl = new Uint32Array(256);\n    for (let i = 0; i < 256; i++) {\n      let c = i;\n      for (let j = 0; j < 8; j++) {\n        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;\n      }\n      tbl[i] = c >>> 0;\n    }\n    return tbl;\n  })();\n\n  function crc32(bytes) {\n    let crc = 0xffffffff;\n    for (let i = 0; i < bytes.length; i++) {\n      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);\n    }\n    return (crc ^ 0xffffffff) >>> 0;\n  }\n\n  function buildZipStore(files) {\n    const enc = new TextEncoder();\n    const localParts = [];\n    const centralParts = [];\n    let offset = 0;\n\n    for (const file of files) {\n      const nameBytes = enc.encode(file.name);\n      const dataBytes = typeof file.content === \"string\" ? enc.encode(file.content) : new Uint8Array(file.content);\n      const sum = crc32(dataBytes);\n\n      const localHeader = new Uint8Array(30 + nameBytes.length);\n      const lv = new DataView(localHeader.buffer);\n      lv.setUint32(0, 0x04034b50, true);\n      lv.setUint16(4, 20, true);\n      lv.setUint16(6, 0x0800, true); // UTF-8\n      lv.setUint16(8, 0, true); // STORE\n      lv.setUint16(10, 0, true);\n      lv.setUint16(12, 0, true);\n      lv.setUint32(14, sum, true);\n      lv.setUint32(18, dataBytes.length, true);\n      lv.setUint32(22, dataBytes.length, true);\n      lv.setUint16(26, nameBytes.length, true);\n      lv.setUint16(28, 0, true);\n      localHeader.set(nameBytes, 30);\n\n      localParts.push(localHeader, dataBytes);\n\n      const centralHeader = new Uint8Array(46 + nameBytes.length);\n      const cv = new DataView(centralHeader.buffer);\n      cv.setUint32(0, 0x02014b50, true);\n      cv.setUint16(4, 20, true);\n      cv.setUint16(6, 20, true);\n      cv.setUint16(8, 0x0800, true);\n      cv.setUint16(10, 0, true);\n      cv.setUint16(12, 0, true);\n      cv.setUint16(14, 0, true);\n      cv.setUint32(16, sum, true);\n      cv.setUint32(20, dataBytes.length, true);\n      cv.setUint32(24, dataBytes.length, true);\n      cv.setUint16(28, nameBytes.length, true);\n      cv.setUint16(30, 0, true);\n      cv.setUint16(32, 0, true);\n      cv.setUint16(34, 0, true);\n      cv.setUint16(36, 0, true);\n      cv.setUint32(38, 0, true);\n      cv.setUint32(42, offset, true);\n      centralHeader.set(nameBytes, 46);\n\n      centralParts.push(centralHeader);\n      offset += localHeader.length + dataBytes.length;\n    }\n\n    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);\n    const eocd = new Uint8Array(22);\n    const ev = new DataView(eocd.buffer);\n    ev.setUint32(0, 0x06054b50, true);\n    ev.setUint16(4, 0, true);\n    ev.setUint16(6, 0, true);\n    ev.setUint16(8, files.length, true);\n    ev.setUint16(10, files.length, true);\n    ev.setUint32(12, centralSize, true);\n    ev.setUint32(16, offset, true);\n    ev.setUint16(20, 0, true);\n\n    return new Blob([...localParts, ...centralParts, eocd], { type: \"application/epub+zip\" });\n  }\n\n  function buildEpubBlob(book, chapters) {\n    const uid = `fqe-${book.book_id || Date.now()}`;\n    const title = escapeHtml(book.title || \"未命名书籍\");\n    const author = escapeHtml(book.author || \"未知作者\");\n    const desc = escapeHtml(book.summary || \"\");\n    const files = [\n      { name: \"mimetype\", content: \"application/epub+zip\" },\n      {\n        name: \"META-INF/container.xml\",\n        content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<container version=\"1.0\" xmlns=\"urn:oasis:names:tc:opendocument:xmlns:container\">\n  <rootfiles>\n    <rootfile full-path=\"OEBPS/content.opf\" media-type=\"application/oebps-package+xml\"/>\n  </rootfiles>\n</container>`,\n      },\n      {\n        name: \"OEBPS/style.css\",\n        content: `body { font-family: serif; line-height: 1.8; margin: 1.2em; }\nh1 { font-size: 1.35em; margin-bottom: 1em; }\np { text-indent: 2em; margin: 0.6em 0; }`,\n      },\n    ];\n\n    const manifestItems = [\n      `<item id=\"ncx\" href=\"toc.ncx\" media-type=\"application/x-dtbncx+xml\"/>`,\n      `<item id=\"nav\" href=\"nav.xhtml\" media-type=\"application/xhtml+xml\" properties=\"nav\"/>`,\n      `<item id=\"css\" href=\"style.css\" media-type=\"text/css\"/>`,\n    ];\n    const spineItems = [];\n    const navLis = [];\n    const ncxPoints = [];\n\n    chapters.forEach((ch, idx) => {\n      const id = `ch${idx + 1}`;\n      const href = `chapters/${id}.xhtml`;\n      const chTitle = escapeHtml(ch.title || `第${idx + 1}章`);\n      const paragraphs = String(ch.text || \"\")\n        .split(/\\n+/)\n        .map((p) => p.trim())\n        .filter(Boolean)\n        .map((p) => `<p>${escapeHtml(p)}</p>`)\n        .join(\"\\n\");\n\n      files.push({\n        name: `OEBPS/${href}`,\n        content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE html>\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xml:lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\"/>\n  <title>${chTitle}</title>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"../style.css\"/>\n</head>\n<body>\n  <h1>${chTitle}</h1>\n  ${paragraphs || \"<p>（本章暂无内容）</p>\"}\n</body>\n</html>`,\n      });\n\n      manifestItems.push(`<item id=\"${id}\" href=\"${href}\" media-type=\"application/xhtml+xml\"/>`);\n      spineItems.push(`<itemref idref=\"${id}\"/>`);\n      navLis.push(`<li><a href=\"${href}\">${chTitle}</a></li>`);\n      ncxPoints.push(\n        `<navPoint id=\"nav-${idx + 1}\" playOrder=\"${idx + 1}\"><navLabel><text>${chTitle}</text></navLabel><content src=\"${href}\"/></navPoint>`\n      );\n    });\n\n    files.push({\n      name: \"OEBPS/nav.xhtml\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE html>\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:epub=\"http://www.idpf.org/2007/ops\" xml:lang=\"zh-CN\">\n<head><meta charset=\"UTF-8\"/><title>目录</title></head>\n<body>\n  <nav epub:type=\"toc\" id=\"toc\">\n    <h1>目录</h1>\n    <ol>${navLis.join(\"\\n\")}</ol>\n  </nav>\n</body>\n</html>`,\n    });\n\n    files.push({\n      name: \"OEBPS/toc.ncx\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ncx xmlns=\"http://www.daisy.org/z3986/2005/ncx/\" version=\"2005-1\">\n  <head>\n    <meta name=\"dtb:uid\" content=\"${uid}\"/>\n  </head>\n  <docTitle><text>${title}</text></docTitle>\n  <navMap>${ncxPoints.join(\"\\n\")}</navMap>\n</ncx>`,\n    });\n\n    files.push({\n      name: \"OEBPS/content.opf\",\n      content: `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<package xmlns=\"http://www.idpf.org/2007/opf\" version=\"3.0\" unique-identifier=\"BookId\">\n  <metadata xmlns:dc=\"http://purl.org/dc/elements/1.1/\">\n    <dc:identifier id=\"BookId\">${uid}</dc:identifier>\n    <dc:title>${title}</dc:title>\n    <dc:creator>${author}</dc:creator>\n    <dc:language>zh-CN</dc:language>\n    <dc:description>${desc}</dc:description>\n    <meta property=\"dcterms:modified\">${new Date().toISOString().replace(/\\.\\d+Z$/, \"Z\")}</meta>\n  </metadata>\n  <manifest>\n    ${manifestItems.join(\"\\n    \")}\n  </manifest>\n  <spine toc=\"ncx\">\n    ${spineItems.join(\"\\n    \")}\n  </spine>\n</package>`,\n    });\n\n    return buildZipStore(files);\n  }\n\n  function buildTxtBlob(book, chapters) {\n    const header = [\n      `书名：${book.title || \"\"}`,\n      `作者：${book.author || \"\"}`,\n      book.categories?.length ? `分类：${book.categories.join(\" / \")}` : \"\",\n      book.status ? `状态：${book.status}` : \"\",\n      book.update_time ? `更新：${book.update_time}` : \"\",\n      book.summary ? `\\n简介：\\n${book.summary}` : \"\",\n      \"\\n\" + \"=\".repeat(36) + \"\\n\",\n    ]\n      .filter(Boolean)\n      .join(\"\\n\");\n\n    let lastVol = \"\";\n    const parts = [header];\n    for (const ch of chapters) {\n      if (ch.volume_title && ch.volume_title !== lastVol) {\n        lastVol = ch.volume_title;\n        parts.push(`\\n### ${lastVol} ###\\n`);\n      }\n      parts.push(`\\n${ch.title}\\n\\n${ch.text || \"（本章获取失败）\"}\\n`);\n    }\n    return new Blob([parts.join(\"\\n\")], { type: \"text/plain; charset=utf-8\" });\n  }\n\n  function triggerFileDownload(blob, filename) {\n    const url = URL.createObjectURL(blob);\n    const a = document.createElement(\"a\");\n    a.href = url;\n    a.download = filename;\n    document.body.appendChild(a);\n    a.click();\n    a.remove();\n    setTimeout(() => URL.revokeObjectURL(url), 5000);\n  }\n\n  // ========================== Book Page Download UI ==========================\n\n  function isBookPagePath(path = window.location.pathname) {\n    return /^\\/page\\/\\d+/.test(path);\n  }\n\n  function getBookPageId(path = window.location.pathname) {\n    const m = path.match(/^\\/page\\/(\\d+)/);\n    return m ? m[1] : \"\";\n  }\n\n  function openDownloadModal(bookId) {\n    let cancelled = false;\n    let running = false;\n\n    const mask = document.createElement(\"div\");\n    mask.className = \"fqe-mask\";\n    mask.innerHTML = `\n      <div class=\"fqe-modal${isReaderDarkMode() ? \" fqe-dark\" : \"\"}\">\n        <div class=\"fqe-modal-head\">\n          <h3>📥 下载本书（EdgeOne）</h3>\n          <button type=\"button\" class=\"fqe-close-btn\">×</button>\n        </div>\n        <div class=\"fqe-dl-info\" style=\"margin-bottom:12px;font-size:13px;opacity:0.85;\">正在拉取书籍与目录信息...</div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>导出格式</label>\n            <select class=\"fqe-select\" id=\"fqe-dl-format\">\n              <option value=\"txt\">TXT 纯文本</option>\n              <option value=\"epub\">EPUB 电子书</option>\n            </select>\n          </div>\n          <div class=\"fqe-field\">\n            <label>批次间隔（ms）</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-delay\" type=\"number\" min=\"200\" max=\"10000\" value=\"${settings.batchDelayMs}\"/>\n          </div>\n        </div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>起始章节（从 1 开始）</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-start\" type=\"number\" min=\"1\" value=\"1\"/>\n          </div>\n          <div class=\"fqe-field\">\n            <label>结束章节</label>\n            <input class=\"fqe-input\" id=\"fqe-dl-end\" type=\"number\" min=\"1\" value=\"1\"/>\n          </div>\n        </div>\n        <div class=\"fqe-progress-track\"><div class=\"fqe-progress-fill\" id=\"fqe-dl-bar\"></div></div>\n        <div class=\"fqe-meta-row\">\n          <span id=\"fqe-dl-step\">等待开始</span>\n          <span id=\"fqe-dl-count\">0 / 0</span>\n        </div>\n        <div class=\"fqe-btn-row\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-dl-cancel\">关闭</button>\n          <button type=\"button\" class=\"fqe-btn fqe-btn-primary\" id=\"fqe-dl-start-btn\" disabled>开始下载</button>\n        </div>\n      </div>\n    `;\n    document.body.appendChild(mask);\n\n    const infoEl = mask.querySelector(\".fqe-dl-info\");\n    const fmtEl = mask.querySelector(\"#fqe-dl-format\");\n    const delayEl = mask.querySelector(\"#fqe-dl-delay\");\n    const startEl = mask.querySelector(\"#fqe-dl-start\");\n    const endEl = mask.querySelector(\"#fqe-dl-end\");\n    const barEl = mask.querySelector(\"#fqe-dl-bar\");\n    const stepEl = mask.querySelector(\"#fqe-dl-step\");\n    const countEl = mask.querySelector(\"#fqe-dl-count\");\n    const cancelBtn = mask.querySelector(\"#fqe-dl-cancel\");\n    const startBtn = mask.querySelector(\"#fqe-dl-start-btn\");\n\n    fmtEl.value = settings.downloadFormat === \"epub\" ? \"epub\" : \"txt\";\n\n    const close = () => {\n      cancelled = true;\n      mask.remove();\n    };\n    mask.querySelector(\".fqe-close-btn\").addEventListener(\"click\", close);\n    cancelBtn.addEventListener(\"click\", () => {\n      if (running) {\n        cancelled = true;\n        stepEl.textContent = \"正在取消...\";\n      } else {\n        close();\n      }\n    });\n\n    let book = null;\n    fetchBookWithCatalog(bookId)\n      .then((data) => {\n        book = data;\n        const total = book.chapter_list?.length || 0;\n        infoEl.textContent = `《${book.title}》 · ${book.author} · 共 ${total} 章（${book.status || \"未知\"}）`;\n        endEl.value = String(Math.max(1, total));\n        endEl.max = String(Math.max(1, total));\n        startEl.max = String(Math.max(1, total));\n        countEl.textContent = `0 / ${total}`;\n        startBtn.disabled = total === 0;\n      })\n      .catch((err) => {\n        infoEl.textContent = `加载目录失败：${err.message || err}`;\n      });\n\n    startBtn.addEventListener(\"click\", async () => {\n      if (!book || running) return;\n      const all = book.chapter_list || [];\n      const sIdx = clampInt(startEl.value, 1, all.length, 1) - 1;\n      const eIdx = clampInt(endEl.value, sIdx + 1, all.length, all.length);\n      const targetChapters = all.slice(sIdx, eIdx);\n      const format = fmtEl.value === \"epub\" ? \"epub\" : \"txt\";\n      const delayMs = clampInt(delayEl.value, 200, 10000, settings.batchDelayMs);\n      const batchSize = clampInt(settings.batchSize, 1, 30, 30);\n\n      running = true;\n      cancelled = false;\n      startBtn.disabled = true;\n      cancelBtn.textContent = \"取消下载\";\n\n      const results = [];\n      let done = 0;\n      let failed = 0;\n\n      for (let i = 0; i < targetChapters.length; i += batchSize) {\n        if (cancelled) break;\n        const slice = targetChapters.slice(i, i + batchSize);\n        stepEl.textContent = `正在拉取第 ${sIdx + i + 1} - ${sIdx + i + slice.length} 章...`;\n        try {\n          const map = await fetchChaptersBatch(\n            slice.map((c) => c.item_id),\n            book.book_id,\n            \"text\"\n          );\n          for (const ch of slice) {\n            const item = map?.[ch.item_id];\n            if (item && !item.error) {\n              if (item.content_type === \"comic\") {\n                const count = item.comic?.images?.length || 0;\n                results.push({ ...ch, text: `【本章为漫画章节（共 ${count} 页），请在阅读页查看】` });\n              } else {\n                const bodyText =\n                  typeof item.text === \"string\"\n                    ? item.text\n                    : typeof item.content === \"string\"\n                      ? item.content\n                      : \"\";\n                if (bodyText) {\n                  results.push({ ...ch, text: bodyText });\n                } else {\n                  failed++;\n                  results.push({ ...ch, text: \"【本章下载失败：内容为空】\" });\n                }\n              }\n            } else {\n              failed++;\n              results.push({ ...ch, text: `【本章下载失败：${item?.error || \"无内容\"}】` });\n            }\n          }\n        } catch (err) {\n          failed += slice.length;\n          for (const ch of slice) {\n            results.push({ ...ch, text: `【批次请求失败：${err.message || err}】` });\n          }\n        }\n        done += slice.length;\n        const pct = Math.round((done / targetChapters.length) * 100);\n        barEl.style.width = `${pct}%`;\n        countEl.textContent = `${done} / ${targetChapters.length}${failed ? ` (失败 ${failed})` : \"\"}`;\n\n        if (i + batchSize < targetChapters.length && !cancelled) {\n          await sleep(delayMs);\n        }\n      }\n\n      running = false;\n      cancelBtn.textContent = \"关闭\";\n      startBtn.disabled = false;\n\n      if (cancelled) {\n        stepEl.textContent = \"已取消下载\";\n        return;\n      }\n\n      stepEl.textContent = `正在生成 ${format.toUpperCase()} 文件...`;\n      const baseName = sanitizeFilename(`${book.title}-${book.author}`);\n      const blob = format === \"epub\" ? buildEpubBlob(book, results) : buildTxtBlob(book, results);\n      triggerFileDownload(blob, `${baseName}.${format}`);\n      stepEl.textContent = `下载完成！共 ${results.length} 章${failed ? `（其中 ${failed} 章失败）` : \"\"}`;\n      showToast(`《${book.title}》${format.toUpperCase()} 已开始保存`);\n    });\n  }\n\n  let pageBtnObserver = null;\n\n  function placeDownloadButton(btn, anchors) {\n    let right = 0;\n    for (const el of anchors) {\n      if (el === btn) continue;\n      right = Math.max(right, el.offsetLeft + el.offsetWidth);\n    }\n    btn.style.position = \"absolute\";\n    btn.style.bottom = \"0\";\n    btn.style.left = `${right + 10}px`;\n  }\n\n  function injectBookPageDownloadButton(bookId) {\n    if (!settings.enableDownload || !isBookPagePath()) return;\n    const anchors = Array.from(document.querySelectorAll(PAGE_ANCHOR_SELECTOR));\n    if (anchors.length === 0) return;\n\n    const existing = document.querySelector(\".fqe-dl-entry\");\n    if (existing) {\n      placeDownloadButton(existing, anchors);\n      return;\n    }\n\n    const anchor = anchors[anchors.length - 1];\n    if (!anchor.parentElement) return;\n    const btn = document.createElement(\"button\");\n    btn.type = \"button\";\n    const inherited = Array.from(anchor.classList).filter((c) => c !== \"add-bookshelf-btn\" && c !== \"info-btn\");\n    btn.className = [...inherited, \"fqe-dl-entry\"].join(\" \");\n    btn.innerHTML = `<span>下载</span>`;\n    btn.addEventListener(\"click\", (e) => {\n      e.preventDefault();\n      e.stopPropagation();\n      openDownloadModal(bookId);\n    });\n    anchor.insertAdjacentElement(\"afterend\", btn);\n    placeDownloadButton(btn, anchors);\n  }\n\n  function teardownBookPageDownloadButton() {\n    pageBtnObserver?.disconnect();\n    pageBtnObserver = null;\n    document.querySelectorAll(\".fqe-dl-entry\").forEach((el) => el.remove());\n  }\n\n  async function initBookPageHook() {\n    teardownBookPageDownloadButton();\n    if (!settings.enableDownload || !isBookPagePath()) return;\n    const bookId = getBookPageId();\n    if (!bookId) return;\n    const pathSnapshot = window.location.pathname;\n    await waitForElement(PAGE_ANCHOR_SELECTOR, 8000);\n    if (window.location.pathname !== pathSnapshot) return;\n    injectBookPageDownloadButton(bookId);\n    pageBtnObserver = new MutationObserver(() => {\n      if (window.location.pathname !== pathSnapshot) return;\n      injectBookPageDownloadButton(bookId);\n    });\n    pageBtnObserver.observe(document.body, { childList: true, subtree: true });\n  }\n\n  // ========================== Settings & Diagnostics Modal ==========================\n\n  function openSettingsModal() {\n    document.getElementById(\"fqe-settings-mask\")?.remove();\n    const mask = document.createElement(\"div\");\n    mask.id = \"fqe-settings-mask\";\n    mask.className = \"fqe-mask\";\n    mask.innerHTML = `\n      <div class=\"fqe-modal${isReaderDarkMode() ? \" fqe-dark\" : \"\"}\">\n        <div class=\"fqe-modal-head\">\n          <h3>🍅 番茄小说助手 (EdgeOne 版 v${SCRIPT_VERSION})</h3>\n          <button type=\"button\" class=\"fqe-close-btn\">×</button>\n        </div>\n        <div class=\"fqe-field\">\n          <label>EdgeOne 服务地址</label>\n          <input class=\"fqe-input\" id=\"fqe-cfg-base\" value=\"${escapeHtml(settings.apiBase)}\" placeholder=\"https://fq.smallyoung.cn\"/>\n        </div>\n        <div class=\"fqe-field\">\n          <label>API Key（可选，仅在后端配置了 FQ_API_KEY 时填写）</label>\n          <input class=\"fqe-input\" id=\"fqe-cfg-key\" type=\"password\" value=\"${escapeHtml(settings.apiKey)}\" placeholder=\"留空表示公开访问\"/>\n        </div>\n        <div class=\"fqe-grid-2\">\n          <div class=\"fqe-field\">\n            <label>默认下载格式</label>\n            <select class=\"fqe-select\" id=\"fqe-cfg-fmt\">\n              <option value=\"txt\" ${settings.downloadFormat === \"txt\" ? \"selected\" : \"\"}>TXT 纯文本</option>\n              <option value=\"epub\" ${settings.downloadFormat === \"epub\" ? \"selected\" : \"\"}>EPUB 电子书</option>\n            </select>\n          </div>\n          <div class=\"fqe-field\">\n            <label>批量下载间隔（ms）</label>\n            <input class=\"fqe-input\" id=\"fqe-cfg-delay\" type=\"number\" min=\"200\" max=\"10000\" value=\"${settings.batchDelayMs}\"/>\n          </div>\n        </div>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-unlock\" ${settings.unlockReader ? \"checked\" : \"\"}/> 阅读页自动解锁小说与漫画章节</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-font\" ${settings.decryptFont ? \"checked\" : \"\"}/> 自动解密番茄网页版自定义字体混淆</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-copy\" ${settings.allowCopy ? \"checked\" : \"\"}/> 允许选中并复制阅读页正文</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-css\" ${settings.loadBookCss ? \"checked\" : \"\"}/> 加载并隔离书籍原版排版 CSS</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-dl\" ${settings.enableDownload ? \"checked\" : \"\"}/> 书籍详情页注入一键下载按钮</label>\n        <label class=\"fqe-check-row\"><input type=\"checkbox\" id=\"fqe-cfg-audio\" ${settings.enableAudiobook ? \"checked\" : \"\"}/> 阅读页工具栏注入 AI 听书按钮</label>\n\n        <div class=\"fqe-btn-row\" style=\"justify-content:flex-start;\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-health\">检测服务连通性</button>\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-refresh-dev\">重置后端设备</button>\n        </div>\n        <div class=\"fqe-diag-box\" id=\"fqe-diag-out\" style=\"display:none;\"></div>\n\n        <div class=\"fqe-btn-row\">\n          <button type=\"button\" class=\"fqe-btn\" id=\"fqe-btn-cancel\">关闭</button>\n          <button type=\"button\" class=\"fqe-btn fqe-btn-primary\" id=\"fqe-btn-save\">保存设置</button>\n        </div>\n      </div>\n    `;\n    document.body.appendChild(mask);\n\n    const close = () => mask.remove();\n    const diagEl = mask.querySelector(\"#fqe-diag-out\");\n    const showDiag = (text) => {\n      diagEl.style.display = \"block\";\n      diagEl.textContent = text;\n    };\n\n    const collectForm = () => ({\n      apiBase: mask.querySelector(\"#fqe-cfg-base\").value,\n      apiKey: mask.querySelector(\"#fqe-cfg-key\").value.trim(),\n      downloadFormat: mask.querySelector(\"#fqe-cfg-fmt\").value,\n      batchDelayMs: mask.querySelector(\"#fqe-cfg-delay\").value,\n      unlockReader: mask.querySelector(\"#fqe-cfg-unlock\").checked,\n      decryptFont: mask.querySelector(\"#fqe-cfg-font\").checked,\n      allowCopy: mask.querySelector(\"#fqe-cfg-copy\").checked,\n      loadBookCss: mask.querySelector(\"#fqe-cfg-css\").checked,\n      enableDownload: mask.querySelector(\"#fqe-cfg-dl\").checked,\n      enableAudiobook: mask.querySelector(\"#fqe-cfg-audio\").checked,\n    });\n\n    mask.querySelector(\".fqe-close-btn\").addEventListener(\"click\", close);\n    mask.querySelector(\"#fqe-btn-cancel\").addEventListener(\"click\", close);\n    mask.addEventListener(\"click\", (e) => {\n      if (e.target === mask) close();\n    });\n\n    mask.querySelector(\"#fqe-btn-save\").addEventListener(\"click\", () => {\n      saveSettings(collectForm());\n      showToast(\"设置已保存\");\n      close();\n      if (isReaderPath()) void unlockCurrentChapter();\n      if (isBookPagePath()) void initBookPageHook();\n    });\n\n    mask.querySelector(\"#fqe-btn-health\").addEventListener(\"click\", async () => {\n      saveSettings(collectForm());\n      showDiag(\"正在检测 EdgeOne 服务状态...\");\n      try {\n        const [health, dev] = await Promise.all([\n          requestEdge(\"/api/health\"),\n          requestEdge(\"/api/device/info\", { params: { init: 1 } }).catch(() => null),\n        ]);\n        const d = dev || health.device || {};\n        showDiag(\n          [\n            `服务状态: ${health.status || \"ok\"}`,\n            `服务地址: ${settings.apiBase}`,\n            `设备 ID : ${d.device_id || d.device_id_masked || \"未初始化\"}`,\n            `设备机型: ${d.device_brand || \"\"} ${d.device_type || \"-\"}`.trim(),\n            `密钥版本: ${d.keyver ?? \"-\"} (has_key=${Boolean(d.has_key)})`,\n            `KV 存储 : ${d.kv_enabled ? \"已启用\" : \"内存模式\"}`,\n          ].join(\"\\n\")\n        );\n      } catch (err) {\n        showDiag(`检测失败：${err.message || err}`);\n      }\n    });\n\n    mask.querySelector(\"#fqe-btn-refresh-dev\").addEventListener(\"click\", async () => {\n      saveSettings(collectForm());\n      showDiag(\"正在请求后端重新注册虚拟设备...\");\n      try {\n        const dev = await requestEdge(\"/api/device/refresh\", { method: \"POST\" });\n        showDiag(\n          [\n            `刷新成功 ✅`,\n            `新设备ID: ${dev.device_id || \"-\"}`,\n            `新机型  : ${dev.device_brand || \"\"} ${dev.device_type || \"-\"}`.trim(),\n            `密钥版本: ${dev.keyver ?? \"-\"}`,\n          ].join(\"\\n\")\n        );\n      } catch (err) {\n        showDiag(`刷新失败：${err.message || err}`);\n      }\n    });\n  }\n\n  // ========================== SPA Navigation & Lifecycle ==========================\n\n  let lastPath = \"\";\n\n  async function onRouteReady() {\n    const path = window.location.pathname;\n    if (path === lastPath) return;\n    lastPath = path;\n\n    if (!isReaderPath(path) && audioState.open) {\n      closeAudioPanel();\n    }\n\n    if (isReaderPath(path)) {\n      watchCatalogDrawer();\n      void unlockCurrentChapter();\n      void waitForElement(\"div.reader-toolbar\", 8000)\n        .then(() => {\n          if (isReaderPath()) injectReaderToolbarButtons();\n        })\n        .catch(() => {});\n    }\n\n    if (isBookPagePath(path)) {\n      void initBookPageHook();\n    } else {\n      teardownBookPageDownloadButton();\n    }\n\n    scanAndDecryptFonts(document);\n  }\n\n  function hookHistoryNavigation() {\n    const win = typeof unsafeWindow !== \"undefined\" ? unsafeWindow : window;\n    for (const method of [\"pushState\", \"replaceState\"]) {\n      const orig = win.history[method];\n      if (typeof orig !== \"function\") continue;\n      win.history[method] = function (...args) {\n        const ret = orig.apply(this, args);\n        setTimeout(() => void onRouteReady(), 60);\n        return ret;\n      };\n    }\n    win.addEventListener(\"popstate\", () => setTimeout(() => void onRouteReady(), 60));\n  }\n\n  function registerMenu() {\n    if (typeof GM_registerMenuCommand !== \"function\") return;\n    GM_registerMenuCommand(\"⚙ 打开 EdgeOne 助手设置\", () => openSettingsModal());\n    GM_registerMenuCommand(\"🔄 重新解锁当前章节\", () => {\n      if (isReaderPath()) void unlockCurrentChapter();\n      else showToast(\"当前不在阅读页\");\n    });\n    GM_registerMenuCommand(\"📥 下载当前书籍\", () => {\n      const bookId = isBookPagePath() ? getBookPageId() : currentBook?.book_id || \"\";\n      if (bookId) openDownloadModal(bookId);\n      else showToast(\"请先进入书籍详情页或阅读页\");\n    });\n  }\n\n  async function bootstrap() {\n    hookHistoryNavigation();\n    initFontObserver();\n    registerMenu();\n    await injectBaseStyles();\n\n    const startRoute = () => void onRouteReady();\n    if (document.readyState === \"loading\") {\n      document.addEventListener(\"DOMContentLoaded\", startRoute, { once: true });\n    } else {\n      startRoute();\n    }\n  }\n\n  void bootstrap();\n})();\n";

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

function buildSourceFromTemplate(templateJson, origin = DEFAULT_ORIGIN, apiKey = "") {
  const cleanOrigin = normalizeOrigin(origin);
  const sources = replaceOriginDeep(JSON.parse(templateJson), cleanOrigin);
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
function buildLegadoSource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_TEMPLATE_JSON, origin, apiKey);
}
function buildLegadoDirectSource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_DIRECT_TEMPLATE_JSON, origin, apiKey);
}
function buildLegadoESource(origin = DEFAULT_ORIGIN, apiKey = "") {
  return buildSourceFromTemplate(LEGADO_E_TEMPLATE_JSON, origin, apiKey);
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

function fail(message, status = 400, code = status, errorDetails = undefined) {
  const payload = { code, message, data: null };
  if (errorDetails && typeof errorDetails === "object") {
    payload.error = errorDetails;
  }
  return jsonResponse(payload, status);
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
}function getApiManifest() {
  return {
    name: "FQWeb EdgeOne API",
    version: "1.0.0",
    source: "番茄小说助手.js -> EdgeOne Web API",
    endpoints: [
      { method: "GET", path: "/api/health", description: "健康检查与设备状态" },
      { method: "GET", path: "/api/direct/chapter", params: "item_id", description: "方案 2B 本机直连书源的章节定位（仅回显 item_id，正文由手机本地直连解密）" },
      { method: "GET", path: "/api/device/info", params: "init=0|1", description: "当前注册设备与完整硬件指纹信息" },
      { method: "POST", path: "/api/device/refresh", description: "强制重新注册匿名设备与密钥" },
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
      { method: "GET", path: "/api/legado-direct.json", aliases: ["/api/client/legado-direct"], params: "api_key(可选), download=0|1", description: "获取方案 2B 本机直连 Legado 书源 JSON（搜索/目录走 EdgeOne，设备注册/签名/正文解密 100% 手机本地直连）" },
      { method: "GET", path: "/api/legado-e.json", aliases: ["/api/client/legado-e"], params: "api_key(可选), download=0|1", description: "获取适配 Luoyacheng/legado-E（阅读 Sigma）的番茄小说/漫画/听书/短剧全套书源 JSON" },
      { method: "GET", path: "/api/fqweb-edge-helper.user.js", aliases: ["/api/client/userscript.user.js"], params: "api_key(可选)", description: "点击直接安装到油猴（Tampermonkey）的番茄小说助手脚本" },
      { method: "GET", path: "/reading/*", description: "兼容原版 FQWeb 的签名透传代理" },
    ],
  };
}async function handleRequest(request, env = {}, options = {}) {
  try {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  // Public info/health check
  if (path === "/api" || path === "/api/index") {
    return ok(getApiManifest());
  }

  // Lightweight chapter locator for the 2B direct-connect Legado source.
  // Legado (OkHttp) rejects data: URLs, so chapter URLs point here; the body just echoes item_id
  // and the actual signed fetch + decryption runs on the phone.
  if (path === "/api/direct/chapter") {
    const itemId = (url.searchParams.get("item_id") || "").trim();
    if (!/^[0-9]{1,30}$/.test(itemId)) {
      return fail("缺少或无效的 item_id", 400);
    }
    return new Response(JSON.stringify({ code: 0, message: "success", item_id: itemId, data: { item_id: itemId } }), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=31536000, immutable",
        ...CORS_HEADERS,
      },
    });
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

  if (
    path === "/api/legado-direct.json" ||
    path === "/api/client/legado-direct" ||
    path === "/api/client/legado-direct.json"
  ) {
    const clientApiKey = (url.searchParams.get("api_key") || "").trim();
    const sources = buildLegadoDirectSource(url.origin, clientApiKey);
    const extraHeaders = {
      "Cache-Control": clientApiKey ? "private, no-store" : "public, max-age=300",
    };
    if (url.searchParams.get("download") === "1") {
      extraHeaders["Content-Disposition"] = 'attachment; filename="legado-direct-source.json"';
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
    const details = err && typeof err === "object" && err.details ? err.details : undefined;
    const status = err && typeof err === "object" && Number.isInteger(err.status) ? err.status : 502;
    return fail(message || "服务器内部错误", status, status, details);
  }
}

  addEventListener("fetch", (event) => {
    event.respondWith(handleRequest(event.request, globalThis, { homepageHtml: __FQ_HOMEPAGE_HTML__ }));
  });
})();

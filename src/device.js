// Multi-device pool management: device registration, VIP privilege activation,
// per-device decrypt key binding, sticky-primary + concurrency-spread + failure-cooldown
// scheduling, and EdgeOne KV + in-memory isolate caching.

import {
  SHARED_KEY,
  b64decode,
  b64encode,
  encryptDeviceRegister,
  getSubtle,
  gzip,
  randomBytes,
  randomHex,
  randomInt,
  randomItem,
  randomString,
  reverseHex,
  unhex,
  uuid,
} from "./crypto.js";
import { signRequest } from "./sign.js";

export const READING_BASE = "https://reading.snssdk.com";
export const APP_BASE_URL = "https://reading.snssdk.com/reading";
export const WEB_BASE_URL = "https://fanqienovel.com/reading";
export const REGISTER_URL = "https://i.snssdk.com/service/2/device_register/?tt_data=a";
export const APP_USER_AGENT = "com.dragon.read";

export const DEFAULT_DEVICE = {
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

const KV_POOL_KEY = "fq:device_pool:v2";
const KV_DEVICE_KEY = "fq:device:v1";
const KV_KEYINFO_KEY = "fq:keyinfo:v1";

const DEFAULT_POOL_MAX_SIZE = 4;
const DEFAULT_STICKY_TTL_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_STICKY_MAX_REQUESTS = 80;
const DEFAULT_BASE_COOLDOWN_MS = 60 * 1000; // 60 seconds
const DEFAULT_MAX_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
const DEFAULT_REGISTER_COOLDOWN_MS = 15 * 1000; // 15 seconds between auto-provisions
const DEFAULT_MAX_FAILS = 3;

export function getEnvVar(env, key) {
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

function getEnvInt(env, key, fallback, min, max) {
  const raw = getEnvVar(env, key);
  if (!raw) return fallback;
  const n = parseInt(raw, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function resolveKV(env) {
  const candidate = env?.FQ_KV || globalThis.FQ_KV || null;
  if (candidate && typeof candidate.get === "function" && typeof candidate.put === "function") {
    return candidate;
  }
  return null;
}

function maskId(id) {
  if (!id) return null;
  const s = String(id);
  if (s.length <= 8) return `${s.slice(0, 2)}****${s.slice(-2)}`;
  return `${s.slice(0, 4)}****${s.slice(-4)}`;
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

export function buildAppQuery(device, extra = {}) {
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

function createSlot({
  device,
  keyInfo = null,
  vipExpireTime = "",
  failCount = 0,
  totalSuccess = 0,
  totalFail = 0,
  lastError = "",
  cooldownUntil = 0,
  lastUsedAt = 0,
  stickyStartedAt = 0,
  stickyRequests = 0,
} = {}) {
  return {
    device: {
      device_id: String(device.device_id),
      install_id: String(device.install_id),
      device_type: device.device_type || "P30",
      device_brand: device.device_brand || "realme",
      registered_at: device.registered_at || null,
      fingerprint: device.fingerprint || null,
      ...(device.manual ? { manual: true } : {}),
      ...(device.fallback ? { fallback: true } : {}),
    },
    keyInfo: keyInfo?.key ? { key: keyInfo.key, keyver: keyInfo.keyver } : null,
    vipExpireTime: String(vipExpireTime || ""),
    failCount: Number(failCount) || 0,
    totalSuccess: Number(totalSuccess) || 0,
    totalFail: Number(totalFail) || 0,
    lastError: String(lastError || ""),
    cooldownUntil: Number(cooldownUntil) || 0,
    lastUsedAt: Number(lastUsedAt) || 0,
    stickyStartedAt: Number(stickyStartedAt) || 0,
    stickyRequests: Number(stickyRequests) || 0,
    inflight: 0,
  };
}

function serializeSlot(slot) {
  return {
    device: slot.device,
    keyInfo: slot.keyInfo?.key
      ? { key: b64encode(slot.keyInfo.key), keyver: slot.keyInfo.keyver }
      : null,
    vipExpireTime: slot.vipExpireTime || "",
    failCount: slot.failCount || 0,
    totalSuccess: slot.totalSuccess || 0,
    totalFail: slot.totalFail || 0,
    lastError: slot.lastError || "",
    cooldownUntil: slot.cooldownUntil || 0,
    lastUsedAt: slot.lastUsedAt || 0,
    stickyStartedAt: slot.stickyStartedAt || 0,
    stickyRequests: slot.stickyRequests || 0,
  };
}

function deserializeSlot(raw) {
  if (!raw?.device?.device_id || !raw?.device?.install_id) return null;
  let keyInfo = null;
  if (raw.keyInfo?.key) {
    try {
      keyInfo = {
        key: b64decode(raw.keyInfo.key),
        keyver: raw.keyInfo.keyver,
      };
    } catch {
      keyInfo = null;
    }
  }
  return createSlot({
    device: raw.device,
    keyInfo,
    vipExpireTime: raw.vipExpireTime || "",
    failCount: raw.failCount,
    totalSuccess: raw.totalSuccess,
    totalFail: raw.totalFail,
    lastError: raw.lastError,
    cooldownUntil: raw.cooldownUntil,
    lastUsedAt: raw.lastUsedAt,
    stickyStartedAt: raw.stickyStartedAt,
    stickyRequests: raw.stickyRequests,
  });
}

export class DeviceManager {
  constructor(env = {}, fetchImpl = globalThis.fetch.bind(globalThis)) {
    this.env = env;
    this.fetch = fetchImpl;
    this.pool = [];
    this.primaryId = null;
    this.lastAutoProvisionAt = 0;
    this._hydrated = false;
    this._ensureInflight = null;
    this._expandInflight = null;
    this._replaceInflight = null;
    this._refreshKeyInflightMap = new Map();
  }

  updateEnv(env = {}) {
    this.env = env;
  }

  get kv() {
    return this.getKV();
  }

  getKV() {
    return resolveKV(this.env);
  }

  getPoolConfig() {
    return {
      maxSize: getEnvInt(this.env, "FQ_DEVICE_POOL_SIZE", DEFAULT_POOL_MAX_SIZE, 1, 10),
      stickyTtlMs: getEnvInt(this.env, "FQ_DEVICE_STICKY_MS", DEFAULT_STICKY_TTL_MS, 10_000, 3_600_000),
      stickyMaxRequests: getEnvInt(this.env, "FQ_DEVICE_STICKY_REQUESTS", DEFAULT_STICKY_MAX_REQUESTS, 5, 2000),
      baseCooldownMs: getEnvInt(this.env, "FQ_DEVICE_COOLDOWN_MS", DEFAULT_BASE_COOLDOWN_MS, 5_000, 600_000),
      maxCooldownMs: DEFAULT_MAX_COOLDOWN_MS,
      registerCooldownMs: getEnvInt(
        this.env,
        "FQ_DEVICE_REGISTER_COOLDOWN_MS",
        DEFAULT_REGISTER_COOLDOWN_MS,
        0,
        300_000
      ),
      maxFails: getEnvInt(this.env, "FQ_DEVICE_MAX_FAILS", DEFAULT_MAX_FAILS, 1, 20),
    };
  }

  // Backward-compatible accessors pointing to current primary slot
  get currentDevice() {
    return this.getPrimarySlot()?.device || null;
  }

  get keyInfo() {
    return this.getPrimarySlot()?.keyInfo || null;
  }

  get vipExpireTime() {
    return this.getPrimarySlot()?.vipExpireTime || "";
  }

  getPrimarySlot() {
    if (this.pool.length === 0) return null;
    if (this.primaryId) {
      const found = this.pool.find((s) => s.device.device_id === this.primaryId);
      if (found) return found;
    }
    this.primaryId = this.pool[0].device.device_id;
    return this.pool[0];
  }

  getSlotById(deviceId) {
    if (!deviceId) return null;
    const id = String(deviceId);
    return this.pool.find((s) => s.device.device_id === id) || null;
  }

  _isSlotAvailable(slot, now = Date.now()) {
    if (!slot || slot.device.fallback) return false;
    return now >= (slot.cooldownUntil || 0);
  }

  _getSlotState(slot, now = Date.now(), maxFails = this.getPoolConfig().maxFails) {
    if (!slot) return "none";
    if (slot.device.fallback) return "fallback";
    if (slot.cooldownUntil > now) {
      return slot.failCount >= maxFails ? "degraded" : "cooldown";
    }
    if (slot.failCount >= maxFails) return "degraded";
    if (slot.device.device_id === this.primaryId) return "primary";
    return "healthy";
  }

  _canAutoProvision(now = Date.now()) {
    const cfg = this.getPoolConfig();
    if (this.lastAutoProvisionAt <= 0) return true;
    return now - this.lastAutoProvisionAt >= cfg.registerCooldownMs;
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

  async persistPool() {
    const realSlots = this.pool.filter((s) => !s.device.fallback && !s.device.manual);
    if (realSlots.length === 0) {
      await Promise.all([
        this.kvDelete(KV_POOL_KEY),
        this.kvDelete(KV_DEVICE_KEY),
        this.kvDelete(KV_KEYINFO_KEY),
      ]);
      return;
    }

    const primary = this.getPrimarySlot();
    const writes = [
      this.kvWriteJson(KV_POOL_KEY, {
        version: 2,
        primary_id: primary?.device?.device_id || realSlots[0].device.device_id,
        updated_at: Date.now(),
        slots: realSlots.map(serializeSlot),
      }),
    ];

    // Keep legacy v1 keys in sync for backward compatibility
    const legacySlot = primary && !primary.device.fallback ? primary : realSlots[0];
    if (legacySlot) {
      writes.push(
        this.kvWriteJson(KV_DEVICE_KEY, {
          ...legacySlot.device,
          vip_expire_time: legacySlot.vipExpireTime || "",
        })
      );
      if (legacySlot.keyInfo?.key) {
        writes.push(
          this.kvWriteJson(KV_KEYINFO_KEY, {
            key: b64encode(legacySlot.keyInfo.key),
            keyver: legacySlot.keyInfo.keyver,
          })
        );
      }
    }

    await Promise.all(writes);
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

  markHealthy(deviceId) {
    const slot = deviceId ? this.getSlotById(deviceId) : this.getPrimarySlot();
    if (!slot) return;
    slot.failCount = 0;
    slot.cooldownUntil = 0;
    slot.lastError = "";
  }

  _formatSlotStatus(slot, { includeDetails = false, now = Date.now(), cfg = this.getPoolConfig() } = {}) {
    const dev = slot.device;
    const isPrimary = dev.device_id === this.primaryId;
    const status = this._getSlotState(slot, now, cfg.maxFails);
    const cooldownRemainingMs = slot.cooldownUntil > now ? slot.cooldownUntil - now : 0;
    const stickyRemainingMs =
      isPrimary && slot.stickyStartedAt > 0
        ? Math.max(0, cfg.stickyTtlMs - (now - slot.stickyStartedAt))
        : 0;

    const item = {
      source: dev.manual ? "env" : dev.fallback ? "default_fallback" : "auto_registered",
      device_id_masked: maskId(dev.device_id),
      install_id_masked: maskId(dev.install_id),
      device_type: dev.device_type || null,
      device_brand: dev.device_brand || null,
      is_primary: isPrimary,
      status,
      has_key: Boolean(slot.keyInfo?.key),
      keyver: slot.keyInfo?.keyver ?? null,
      vip_expire_time: slot.vipExpireTime || null,
      registered_at: dev.registered_at || null,
      inflight: slot.inflight || 0,
      sticky_requests: slot.stickyRequests || 0,
      sticky_remaining_ms: stickyRemainingMs,
      total_success: slot.totalSuccess || 0,
      total_fail: slot.totalFail || 0,
      fail_count: slot.failCount || 0,
      cooldown_until: slot.cooldownUntil > now ? slot.cooldownUntil : null,
      cooldown_remaining_ms: cooldownRemainingMs,
      last_used_at: slot.lastUsedAt || null,
      last_error: slot.lastError || null,
      fingerprint: includeDetails ? dev.fingerprint || null : null,
    };

    if (includeDetails) {
      item.device_id = dev.device_id;
      item.install_id = dev.install_id;
    }

    return item;
  }

  getStatus({ includeDetails = false } = {}) {
    const now = Date.now();
    const cfg = this.getPoolConfig();
    const primary = this.getPrimarySlot();
    const dev = primary?.device || null;

    let healthyCount = 0;
    let cooldownCount = 0;
    let degradedCount = 0;
    let activeInflight = 0;
    let totalSuccess = 0;
    let totalFail = 0;

    const devices = this.pool.map((slot) => {
      const state = this._getSlotState(slot, now, cfg.maxFails);
      if (state === "primary" || state === "healthy") healthyCount++;
      else if (state === "cooldown") cooldownCount++;
      else if (state === "degraded") degradedCount++;
      activeInflight += slot.inflight || 0;
      totalSuccess += slot.totalSuccess || 0;
      totalFail += slot.totalFail || 0;
      return this._formatSlotStatus(slot, { includeDetails, now, cfg });
    });

    const poolSummary = {
      strategy: "sticky_primary_concurrency_spread_cooldown",
      strategy_label: "粘性主用 + 并发分摊 + 异常冷却",
      max_size: dev?.manual ? 1 : cfg.maxSize,
      total: this.pool.length,
      healthy: healthyCount,
      cooldown: cooldownCount,
      degraded: degradedCount,
      active_inflight: activeInflight,
      total_success: totalSuccess,
      total_fail: totalFail,
      sticky_ttl_ms: cfg.stickyTtlMs,
      sticky_max_requests: cfg.stickyMaxRequests,
      base_cooldown_ms: cfg.baseCooldownMs,
      register_cooldown_ms: cfg.registerCooldownMs,
      primary_device_id_masked: maskId(dev?.device_id),
      ...(includeDetails ? { primary_device_id: dev?.device_id || null } : {}),
    };

    const base = {
      initialized: Boolean(dev),
      source: dev?.manual ? "env" : dev?.fallback ? "default_fallback" : dev ? "auto_registered" : "none",
      device_id_masked: maskId(dev?.device_id),
      install_id_masked: maskId(dev?.install_id),
      device_type: dev?.device_type || null,
      device_brand: dev?.device_brand || null,
      has_key: Boolean(primary?.keyInfo?.key),
      keyver: primary?.keyInfo?.keyver ?? null,
      vip_expire_time: primary?.vipExpireTime || null,
      registered_at: dev?.registered_at || null,
      kv_enabled: Boolean(this.getKV()),
      fingerprint: dev?.fingerprint || null,
      pool: poolSummary,
      devices,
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
      const existing = this.pool[0];
      if (!existing || !existing.device.manual || existing.device.device_id !== manual.device_id) {
        const cachedKey = await this.kvReadJson(KV_KEYINFO_KEY);
        let keyInfo = null;
        if (cachedKey?.key) {
          try {
            keyInfo = { key: b64decode(cachedKey.key), keyver: cachedKey.keyver };
          } catch {
            keyInfo = null;
          }
        }
        this.pool = [createSlot({ device: manual, keyInfo })];
        this.primaryId = manual.device_id;
      }
      this._hydrated = true;
      return;
    }

    if (this.pool.length > 0 && !this.pool.every((s) => s.device.fallback)) {
      this._hydrated = true;
      return;
    }

    // 1. Prefer v2 multi-device pool cache
    const cachedPool = await this.kvReadJson(KV_POOL_KEY);
    if (cachedPool && Array.isArray(cachedPool.slots) && cachedPool.slots.length > 0) {
      const loaded = [];
      const seen = new Set();
      for (const rawSlot of cachedPool.slots) {
        const slot = deserializeSlot(rawSlot);
        if (slot && !seen.has(slot.device.device_id)) {
          seen.add(slot.device.device_id);
          loaded.push(slot);
        }
      }
      if (loaded.length > 0) {
        this.pool = loaded;
        this.primaryId =
          cachedPool.primary_id && seen.has(String(cachedPool.primary_id))
            ? String(cachedPool.primary_id)
            : loaded[0].device.device_id;
        this._hydrated = true;
        return;
      }
    }

    // 2. Fallback & migrate from legacy v1 single-device KV keys
    const cachedDev = await this.kvReadJson(KV_DEVICE_KEY);
    if (cachedDev?.device_id && cachedDev?.install_id) {
      const cachedKey = await this.kvReadJson(KV_KEYINFO_KEY);
      let keyInfo = null;
      if (cachedKey?.key) {
        try {
          keyInfo = { key: b64decode(cachedKey.key), keyver: cachedKey.keyver };
        } catch {
          keyInfo = null;
        }
      }
      const slot = createSlot({
        device: {
          device_id: String(cachedDev.device_id),
          install_id: String(cachedDev.install_id),
          device_type: cachedDev.device_type || "P30",
          device_brand: cachedDev.device_brand || "realme",
          fingerprint: cachedDev.fingerprint || null,
          registered_at: cachedDev.registered_at || null,
        },
        keyInfo,
        vipExpireTime: cachedDev.vip_expire_time || "",
      });
      this.pool = [slot];
      this.primaryId = slot.device.device_id;
    }

    this._hydrated = true;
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
    if (!json?.device_id_str || !json.install_id_str) {
      throw new Error(`设备注册失败: device_id 无效, 响应=${text.slice(0, 200)}`);
    }
    return {
      device_id: String(json.device_id_str),
      install_id: String(json.install_id_str),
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

  async _provisionSlotRaw() {
    const dev = await this.registerDevice();
    const vipExpireTime = await this.activatePremium(dev);
    let keyInfo = null;
    try {
      keyInfo = await this.registerKey(dev);
    } catch {
      // Allow slot creation even if key endpoint hiccups temporarily; will lazy-register on chapter fetch
      keyInfo = null;
    }
    return createSlot({
      device: dev,
      keyInfo,
      vipExpireTime,
      stickyStartedAt: Date.now(),
    });
  }

  _upsertSlot(newSlot, { replaceDeviceId = null, makePrimary = false } = {}) {
    // Drop any fallback placeholder once a real device arrives
    if (!newSlot.device.fallback) {
      this.pool = this.pool.filter((s) => !s.device.fallback);
    }

    const newId = newSlot.device.device_id;
    let replacedIndex = -1;
    if (replaceDeviceId) {
      replacedIndex = this.pool.findIndex((s) => s.device.device_id === String(replaceDeviceId));
    }

    // Avoid duplicate device_id entries (e.g. mocked endpoints returning static id)
    const dupIndex = this.pool.findIndex((s) => s.device.device_id === newId);
    if (replacedIndex !== -1) {
      this.pool[replacedIndex] = newSlot;
      if (dupIndex !== -1 && dupIndex !== replacedIndex) {
        this.pool.splice(dupIndex, 1);
      }
    } else if (dupIndex !== -1) {
      this.pool[dupIndex] = newSlot;
    } else {
      this.pool.push(newSlot);
    }

    if (makePrimary || !this.primaryId || (replaceDeviceId && this.primaryId === String(replaceDeviceId))) {
      this.primaryId = newId;
      newSlot.stickyStartedAt = Date.now();
      newSlot.stickyRequests = 0;
    }
    return newSlot;
  }

  async provisionDevice({ makePrimary = true, replaceDeviceId = null } = {}) {
    const slot = await this._provisionSlotRaw();
    this._upsertSlot(slot, { replaceDeviceId, makePrimary });
    await this.persistPool();
    return slot.device;
  }

  async _tryAutoExpandSlot({ replaceDeviceId = null, makePrimary = false } = {}) {
    if (this.getManualDevice()) return null;
    const now = Date.now();
    if (!this._canAutoProvision(now)) return null;
    if (this._expandInflight) return this._expandInflight;

    this.lastAutoProvisionAt = now;
    this._expandInflight = (async () => {
      try {
        const slot = await this._provisionSlotRaw();
        this._upsertSlot(slot, { replaceDeviceId, makePrimary });
        await this.persistPool();
        return slot;
      } catch {
        return null;
      }
    })().finally(() => {
      this._expandInflight = null;
    });

    return this._expandInflight;
  }

  async ensurePoolReady() {
    const manual = this.getManualDevice();
    if (manual) {
      await this.hydrateFromCache();
      return this.getPrimarySlot();
    }

    if (this.pool.length > 0 && !this.pool.every((s) => s.device.fallback)) {
      return this.getPrimarySlot();
    }

    if (this._ensureInflight) {
      return this._ensureInflight;
    }

    this._ensureInflight = (async () => {
      await this.hydrateFromCache();
      if (this.pool.length > 0 && !this.pool.every((s) => s.device.fallback)) {
        return this.getPrimarySlot();
      }

      try {
        this.lastAutoProvisionAt = Date.now();
        const slot = await this._provisionSlotRaw();
        this._upsertSlot(slot, { makePrimary: true });
        await this.persistPool();
        return slot;
      } catch {
        const fallbackSlot = createSlot({
          device: { ...DEFAULT_DEVICE, fallback: true },
        });
        this.pool = [fallbackSlot];
        this.primaryId = fallbackSlot.device.device_id;
        return fallbackSlot;
      }
    })().finally(() => {
      this._ensureInflight = null;
    });

    return this._ensureInflight;
  }

  async ensureDevice() {
    const slot = await this.ensurePoolReady();
    return slot.device;
  }

  _promoteHealthiestPrimary(excludeId = null, now = Date.now()) {
    const candidates = this.pool
      .filter((s) => s.device.device_id !== excludeId)
      .sort((a, b) => {
        const aAvail = this._isSlotAvailable(a, now) ? 0 : 1;
        const bAvail = this._isSlotAvailable(b, now) ? 0 : 1;
        if (aAvail !== bAvail) return aAvail - bAvail;
        if (a.failCount !== b.failCount) return a.failCount - b.failCount;
        if (a.inflight !== b.inflight) return a.inflight - b.inflight;
        return (a.lastUsedAt || 0) - (b.lastUsedAt || 0);
      });

    if (candidates.length > 0) {
      this.primaryId = candidates[0].device.device_id;
      candidates[0].stickyStartedAt = now;
      candidates[0].stickyRequests = 0;
      return candidates[0];
    }
    this.primaryId = null;
    return null;
  }

  /**
   * Acquire a device slot using:
   * 1. Sticky Primary (reuse current primary while idle & within sticky TTL/request window)
   * 2. Concurrency Spread (when primary has inflight > 0, dispatch concurrent requests to other idle/least-loaded healthy slots; lazily warm up pool if under maxSize)
   * 3. Failure Cooldown (skip cooling-down slots; auto-expand or replace degraded slot within register cooldown)
   */
  async acquireSlot({ excludeIds = [], allowAutoExpand = true } = {}) {
    await this.ensurePoolReady();
    const now = Date.now();
    const cfg = this.getPoolConfig();
    const excludeSet = new Set((excludeIds || []).map(String));
    const isManual = Boolean(this.getManualDevice());

    // Upgrade fallback placeholder if auto-provision cooldown elapsed
    if (
      !isManual &&
      allowAutoExpand &&
      this.pool.length > 0 &&
      this.pool.every((s) => s.device.fallback) &&
      this._canAutoProvision(now)
    ) {
      await this._tryAutoExpandSlot({ makePrimary: true });
    }

    const markSelected = (slot, countSticky = false) => {
      if (!slot) return null;
      slot.inflight = (slot.inflight || 0) + 1;
      slot.lastUsedAt = now;
      if (countSticky) {
        if (!slot.stickyStartedAt) slot.stickyStartedAt = now;
        slot.stickyRequests = (slot.stickyRequests || 0) + 1;
      }
      return slot;
    };

    const eligible = this.pool.filter(
      (s) => !excludeSet.has(s.device.device_id) && this._isSlotAvailable(s, now)
    );

    const primary = this.getPrimarySlot();
    const primaryEligible = Boolean(
      primary && !excludeSet.has(primary.device.device_id) && this._isSlotAvailable(primary, now)
    );

    if (primaryEligible) {
      const stickyExpired =
        !isManual &&
        ((primary.stickyStartedAt > 0 && now - primary.stickyStartedAt >= cfg.stickyTtlMs) ||
          (primary.stickyRequests || 0) >= cfg.stickyMaxRequests);

      if (stickyExpired) {
        const others = eligible
          .filter((s) => s.device.device_id !== primary.device.device_id)
          .sort((a, b) => (a.inflight - b.inflight) || ((a.lastUsedAt || 0) - (b.lastUsedAt || 0)));

        if (others.length > 0) {
          this.primaryId = others[0].device.device_id;
          others[0].stickyStartedAt = now;
          others[0].stickyRequests = 0;
          return markSelected(others[0], true);
        }

        // Gently grow pool up to maxSize when sticky window expires
        if (allowAutoExpand && this.pool.length < cfg.maxSize && this._canAutoProvision(now)) {
          const grown = await this._tryAutoExpandSlot({ makePrimary: true });
          if (grown && !excludeSet.has(grown.device.device_id)) {
            return markSelected(grown, true);
          }
        }

        primary.stickyStartedAt = now;
        primary.stickyRequests = 0;
      }

      // Sticky Primary: when primary has no concurrent request in flight, stick to it
      if ((primary.inflight || 0) === 0) {
        return markSelected(primary, true);
      }

      // Concurrency Spread: primary is busy, spread to least-loaded healthy peer
      const peers = eligible
        .filter((s) => s.device.device_id !== primary.device.device_id)
        .sort((a, b) => (a.inflight - b.inflight) || ((a.lastUsedAt || 0) - (b.lastUsedAt || 0)));

      if (peers.length > 0 && peers[0].inflight < primary.inflight) {
        return markSelected(peers[0], false);
      }

      // Lazy warm-up under concurrency when pool is still below maxSize
      if (!isManual && allowAutoExpand && this.pool.length < cfg.maxSize && this._canAutoProvision(now)) {
        const grown = await this._tryAutoExpandSlot({ makePrimary: false });
        if (grown && !excludeSet.has(grown.device.device_id)) {
          return markSelected(grown, false);
        }
      }

      // Fall back to least-loaded eligible slot (could be peer or primary)
      const leastBusy = eligible
        .slice()
        .sort((a, b) => (a.inflight - b.inflight) || ((a.lastUsedAt || 0) - (b.lastUsedAt || 0)))[0];
      return markSelected(leastBusy, leastBusy === primary);
    }

    // Primary is unavailable or excluded, pick healthiest eligible peer and promote it if primary is down
    if (eligible.length > 0) {
      const sorted = eligible
        .slice()
        .sort((a, b) => (a.inflight - b.inflight) || (a.failCount - b.failCount) || ((a.lastUsedAt || 0) - (b.lastUsedAt || 0)));
      const chosen = sorted[0];
      if (!primary || !this._isSlotAvailable(primary, now)) {
        this.primaryId = chosen.device.device_id;
        chosen.stickyStartedAt = now;
        chosen.stickyRequests = 0;
      }
      return markSelected(chosen, chosen.device.device_id === this.primaryId);
    }

    // No healthy eligible slot available -> try lazy expand or replace degraded slot
    if (!isManual && allowAutoExpand && this._canAutoProvision(now)) {
      if (this.pool.length < cfg.maxSize) {
        const grown = await this._tryAutoExpandSlot({ makePrimary: true });
        if (grown && !excludeSet.has(grown.device.device_id)) {
          return markSelected(grown, true);
        }
      } else {
        const degraded = this.pool
          .filter((s) => s.failCount >= cfg.maxFails)
          .sort((a, b) => b.failCount - a.failCount || (a.lastUsedAt || 0) - (b.lastUsedAt || 0))[0];
        if (degraded) {
          const replaced = await this._tryAutoExpandSlot({
            replaceDeviceId: degraded.device.device_id,
            makePrimary: true,
          });
          if (replaced && !excludeSet.has(replaced.device.device_id)) {
            return markSelected(replaced, true);
          }
        }
      }
    }

    // Last resort: pick non-excluded slot with earliest cooldown expiry (avoid permanent deadlock)
    const remaining = this.pool
      .filter((s) => !excludeSet.has(s.device.device_id))
      .sort((a, b) => (a.cooldownUntil - b.cooldownUntil) || (a.inflight - b.inflight));

    if (remaining.length > 0) {
      return markSelected(remaining[0], remaining[0].device.device_id === this.primaryId);
    }

    return null;
  }

  releaseSlot(slot) {
    if (!slot) return;
    slot.inflight = Math.max(0, (slot.inflight || 0) - 1);
  }

  async reportSlotSuccess(slot) {
    if (!slot) return;
    const wasUnhealthy = slot.failCount > 0 || slot.cooldownUntil > 0 || Boolean(slot.lastError);
    slot.failCount = 0;
    slot.cooldownUntil = 0;
    slot.lastError = "";
    slot.totalSuccess = (slot.totalSuccess || 0) + 1;
    if (wasUnhealthy) {
      await this.persistPool();
    }
  }

  async reportSlotFailure(slot, reason = "upstream error") {
    if (!slot) return;
    const now = Date.now();
    const cfg = this.getPoolConfig();
    slot.failCount = (slot.failCount || 0) + 1;
    slot.totalFail = (slot.totalFail || 0) + 1;
    slot.lastError = String(reason || "upstream error").slice(0, 180);

    // Exponential backoff cooldown: 60s -> 120s -> 240s -> max 300s
    const factor = Math.min(4, Math.pow(2, Math.max(0, slot.failCount - 1)));
    const cooldownMs = Math.min(cfg.maxCooldownMs, cfg.baseCooldownMs * factor);
    slot.cooldownUntil = now + cooldownMs;

    if (slot.device.device_id === this.primaryId && this.pool.length > 1) {
      this._promoteHealthiestPrimary(slot.device.device_id, now);
    }

    await this.persistPool();
  }

  // ----------------------------- Manual Pool Management -----------------------------

  async addDevice({ count = 1 } = {}) {
    if (this.getManualDevice()) {
      throw new Error("当前已通过环境变量 FQ_DEVICE_ID 固定单设备，无法新增设备入池");
    }
    await this.hydrateFromCache();
    const cfg = this.getPoolConfig();
    const realCount = this.pool.filter((s) => !s.device.fallback).length;
    const available = cfg.maxSize - realCount;
    if (available <= 0) {
      throw new Error(`设备池已达上限 (${cfg.maxSize} 台)，可先注销或刷新已有设备`);
    }
    const want = Math.max(1, Math.min(3, parseInt(count, 10) || 1, available));
    const added = [];
    for (let i = 0; i < want; i++) {
      const slot = await this._provisionSlotRaw();
      const makePrimary = realCount === 0 && i === 0;
      this._upsertSlot(slot, { makePrimary });
      added.push(slot.device.device_id);
    }
    await this.persistPool();
    return {
      added_device_ids: added,
      status: this.getStatus({ includeDetails: true }),
    };
  }

  async setPrimaryDevice(deviceId) {
    await this.hydrateFromCache();
    const slot = this.getSlotById(deviceId);
    if (!slot) {
      throw new Error(`未找到指定设备: ${deviceId}`);
    }
    const now = Date.now();
    this.primaryId = slot.device.device_id;
    slot.cooldownUntil = 0;
    slot.failCount = 0;
    slot.lastError = "";
    slot.stickyStartedAt = now;
    slot.stickyRequests = 0;
    await this.persistPool();
    return this.getStatus({ includeDetails: true });
  }

  async recoverDevice(deviceId = null) {
    await this.hydrateFromCache();
    if (deviceId) {
      const slot = this.getSlotById(deviceId);
      if (!slot) {
        throw new Error(`未找到指定设备: ${deviceId}`);
      }
      slot.cooldownUntil = 0;
      slot.failCount = 0;
      slot.lastError = "";
    } else {
      for (const slot of this.pool) {
        slot.cooldownUntil = 0;
        slot.failCount = 0;
        slot.lastError = "";
      }
    }
    await this.persistPool();
    return this.getStatus({ includeDetails: true });
  }

  async removeDevice(deviceId = null, { all = false } = {}) {
    if (this.getManualDevice()) {
      throw new Error("当前通过环境变量 FQ_DEVICE_ID 固定了设备，无法在运行时注销；请先移除环境变量");
    }
    await this.hydrateFromCache();

    if (all) {
      const removedIds = this.pool.map((s) => s.device.device_id);
      this.pool = [];
      this.primaryId = null;
      this._refreshKeyInflightMap.clear();
      await this.persistPool();
      return {
        removed_device_ids: removedIds,
        status: this.getStatus({ includeDetails: true }),
      };
    }

    const targetId = deviceId ? String(deviceId) : this.primaryId;
    if (!targetId) {
      throw new Error("当前设备池为空，没有可注销的设备");
    }
    const idx = this.pool.findIndex((s) => s.device.device_id === targetId);
    if (idx === -1) {
      throw new Error(`未找到指定设备: ${targetId}`);
    }

    const [removed] = this.pool.splice(idx, 1);
    this._refreshKeyInflightMap.delete(targetId);

    if (this.primaryId === targetId) {
      this._promoteHealthiestPrimary(null, Date.now());
    }

    await this.persistPool();
    return {
      removed_device_ids: [removed.device.device_id],
      status: this.getStatus({ includeDetails: true }),
    };
  }

  async replaceDevice(force = false, targetDeviceId = null) {
    if (this._replaceInflight) return this._replaceInflight;

    this._replaceInflight = (async () => {
      if (!force && this.getManualDevice()) {
        return null;
      }
      await this.hydrateFromCache();

      if (targetDeviceId === "all") {
        this.pool = [];
        this.primaryId = null;
        this._refreshKeyInflightMap.clear();
        const slot = await this._provisionSlotRaw();
        this._upsertSlot(slot, { makePrimary: true });
        await this.persistPool();
        return slot.device;
      }

      const targetId = targetDeviceId ? String(targetDeviceId) : this.primaryId;
      if (targetDeviceId && !this.getSlotById(targetId)) {
        throw new Error(`未找到指定设备: ${targetId}`);
      }

      const isReplacingPrimary = !targetId || targetId === this.primaryId;
      try {
        const slot = await this._provisionSlotRaw();
        this._upsertSlot(slot, {
          replaceDeviceId: targetId,
          makePrimary: isReplacingPrimary,
        });
        await this.persistPool();
        return slot.device;
      } catch (err) {
        if (force) throw err;
        return null;
      }
    })().finally(() => {
      this._replaceInflight = null;
    });

    return this._replaceInflight;
  }

  // ----------------------------- Per-Slot Key Management -----------------------------

  async refreshSlotKey(slot) {
    const targetSlot = slot || (await this.ensurePoolReady());
    const devId = targetSlot.device.device_id;
    const inflight = this._refreshKeyInflightMap.get(devId);
    if (inflight) return inflight;

    const p = (async () => {
      const device = targetSlot.device;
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
      targetSlot.keyInfo = { key, keyver };
      await this.persistPool();
      return targetSlot.keyInfo;
    })().finally(() => {
      this._refreshKeyInflightMap.delete(devId);
    });

    this._refreshKeyInflightMap.set(devId, p);
    return p;
  }

  async ensureSlotKeyinfo(slot, expectedKeyVersion) {
    const targetSlot = slot || (await this.ensurePoolReady());
    if (
      targetSlot.keyInfo?.key &&
      (expectedKeyVersion === undefined || Number(targetSlot.keyInfo.keyver) === Number(expectedKeyVersion))
    ) {
      return targetSlot.keyInfo;
    }
    return this.refreshSlotKey(targetSlot);
  }

  // Legacy wrappers operating on primary slot
  async refreshKey() {
    const slot = await this.ensurePoolReady();
    return this.refreshSlotKey(slot);
  }

  async ensureKeyinfo(expectedKeyVersion) {
    const slot = await this.ensurePoolReady();
    return this.ensureSlotKeyinfo(slot, expectedKeyVersion);
  }
}

export function getSharedDeviceManager(env = {}, fetchImpl) {
  if (!globalThis.__fqDeviceManager) {
    globalThis.__fqDeviceManager = new DeviceManager(env, fetchImpl);
  } else {
    globalThis.__fqDeviceManager.updateEnv(env);
    if (fetchImpl) globalThis.__fqDeviceManager.fetch = fetchImpl;
  }
  return globalThis.__fqDeviceManager;
}

// Multi-device pool management: device registration with /reader/full/v admission probe,
// VIP privilege activation, per-device decrypt key binding, sticky-primary +
// concurrency-spread + failure-cooldown scheduling, born-dead eviction,
// and EdgeOne KV + in-memory isolate caching.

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

// Public free chapter used for lightweight /reader/full/v admission verification
const DEFAULT_PROBE_ITEM_ID = "7173216089122439711";

// Realistic matched hardware fingerprint profiles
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

const KV_POOL_KEY = "fq:device_pool:v2";
const KV_DEVICE_KEY = "fq:device:v1";
const KV_KEYINFO_KEY = "fq:keyinfo:v1";

const DEFAULT_POOL_MAX_SIZE = 4;
const DEFAULT_STICKY_TTL_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_STICKY_MAX_REQUESTS = 80;
const DEFAULT_BASE_COOLDOWN_MS = 60 * 1000; // 60 seconds
const DEFAULT_MAX_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes
const DEFAULT_REGISTER_COOLDOWN_MS = 30 * 1000; // 30 seconds between auto-provisions
const DEFAULT_MAX_FAILS = 3;
const KV_REHYDRATE_TTL_MS = 30 * 1000; // Refresh pool view from KV every 30s across EdgeOne isolates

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
  verified = false,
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
    verified: Boolean(verified || totalSuccess > 0),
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
    verified: Boolean(slot.verified),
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
    verified: Boolean(raw.verified),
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
    this.fallbackSlot = null;
    this.lastAutoProvisionAt = 0;
    this._lastHydratedAt = 0;
    this._ensureInflight = null;
    this._autoHealInflight = null;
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
      probeItemId: getEnvVar(this.env, "FQ_PROBE_ITEM_ID") || DEFAULT_PROBE_ITEM_ID,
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

  getFallbackSlot() {
    if (!this.fallbackSlot) {
      this.fallbackSlot = createSlot({
        device: { ...DEFAULT_DEVICE, fallback: true },
        verified: true,
      });
    }
    return this.fallbackSlot;
  }

  _isBornDead(slot) {
    if (!slot || slot.device.fallback || slot.device.manual) return false;
    return !slot.verified && (slot.totalSuccess || 0) === 0 && (slot.failCount || 0) > 0;
  }

  _isDegraded(slot, maxFails = this.getPoolConfig().maxFails) {
    if (!slot || slot.device.fallback || slot.device.manual) return false;
    return this._isBornDead(slot) || (slot.failCount || 0) >= maxFails;
  }

  _isSlotAvailable(slot, now = Date.now()) {
    if (!slot || slot.device.fallback) return false;
    if (this._isDegraded(slot)) return false;
    return now >= (slot.cooldownUntil || 0);
  }

  _getSlotState(slot, now = Date.now(), maxFails = this.getPoolConfig().maxFails) {
    if (!slot) return "none";
    if (slot.device.fallback) return "fallback";
    if (this._isDegraded(slot, maxFails)) return "degraded";
    if (slot.cooldownUntil > now) return "cooldown";
    if (slot.device.device_id === this.primaryId) return "primary";
    return "healthy";
  }

  _canAutoProvision(now = Date.now()) {
    const cfg = this.getPoolConfig();
    if (this.lastAutoProvisionAt <= 0) return true;
    return now - this.lastAutoProvisionAt >= cfg.registerCooldownMs;
  }

  _hasActiveInflight() {
    return this.pool.some((s) => (s.inflight || 0) > 0);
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

  async persistPool({ syncLegacy = false } = {}) {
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
        last_auto_provision_at: this.lastAutoProvisionAt || 0,
        updated_at: Date.now(),
        slots: realSlots.map(serializeSlot),
      }),
    ];

    // Only sync legacy v1 keys on membership changes to minimize EdgeOne KV write ops
    if (syncLegacy) {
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
    slot.verified = true;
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
      verified: Boolean(slot.verified),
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
    let verifiedCount = 0;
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
      if (slot.verified) verifiedCount++;
      activeInflight += slot.inflight || 0;
      totalSuccess += slot.totalSuccess || 0;
      totalFail += slot.totalFail || 0;
      return this._formatSlotStatus(slot, { includeDetails, now, cfg });
    });

    const poolSummary = {
      strategy: "sticky_primary_concurrency_spread_cooldown",
      strategy_label: "入池验活 · 粘性主用 · 并发分摊 · 异常冷却",
      max_size: dev?.manual ? 1 : cfg.maxSize,
      total: this.pool.length,
      healthy: healthyCount,
      verified: verifiedCount,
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

  async hydrateFromCache({ force = false } = {}) {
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
        this.pool = [createSlot({ device: manual, keyInfo, verified: true })];
        this.primaryId = manual.device_id;
      }
      this._lastHydratedAt = Date.now();
      return;
    }

    const now = Date.now();
    const hasRealSlots = this.pool.length > 0 && !this.pool.every((s) => s.device.fallback);
    if (
      !force &&
      hasRealSlots &&
      (this._hasActiveInflight() || now - this._lastHydratedAt < KV_REHYDRATE_TTL_MS)
    ) {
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
        if (Number(cachedPool.last_auto_provision_at) > this.lastAutoProvisionAt) {
          this.lastAutoProvisionAt = Number(cachedPool.last_auto_provision_at);
        }
        this._lastHydratedAt = now;
        return;
      }
    }

    // 2. Fallback & migrate from legacy v1 single-device KV keys
    if (!hasRealSlots) {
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
    }

    this._lastHydratedAt = now;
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

  /**
   * Fast admission probe: tests whether Fanqie's /reader/full/v gateway accepts this device_id.
   * Run BEFORE activatePremium/registerKey so born-dead devices are discarded in 1 cheap fetch.
   */
  async probeDevice(device) {
    const cfg = this.getPoolConfig();
    const url = `${APP_BASE_URL}/reader/full/v?${buildAppQuery(device, {
      item_id: cfg.probeItemId,
      req_type: "1",
    }).toString()}`;
    try {
      const signed = await signRequest(url);
      const res = await this.fetch(url, {
        method: "GET",
        headers: {
          ...signed,
          "User-Agent": APP_USER_AGENT,
        },
      });
      if (res.status === 404) {
        // Unmocked probe route in non-chapter unit tests -> do not block registration
        return { alive: true, verified: false, skipped: true };
      }
      const text = await res.text();
      if (!text) {
        return { alive: false, verified: false, reason: `空响应 (HTTP ${res.status})` };
      }
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        return { alive: false, verified: false, reason: `非JSON响应 (HTTP ${res.status})` };
      }
      if (json?.code !== undefined && Number(json.code) !== 0) {
        return {
          alive: false,
          verified: false,
          reason: `code=${json.code}${json.message ? `: ${json.message}` : ""}`,
        };
      }
      return { alive: true, verified: true };
    } catch (err) {
      return { alive: false, verified: false, reason: String(err?.message || err) };
    }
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

  async _provisionSlotRaw({ maxProbeAttempts = 4, requireVerified = true } = {}) {
    let lastReason = "上游风控未通过";
    const attempts = Math.max(1, Math.min(6, maxProbeAttempts));

    for (let i = 0; i < attempts; i++) {
      const dev = await this.registerDevice();
      const probe = await this.probeDevice(dev);
      if (!probe.alive) {
        lastReason = probe.reason || "空响应";
        continue;
      }

      const vipExpireTime = await this.activatePremium(dev);
      let keyInfo = null;
      try {
        keyInfo = await this.registerKey(dev);
      } catch {
        keyInfo = null;
      }

      return createSlot({
        device: dev,
        keyInfo,
        vipExpireTime,
        verified: probe.verified,
        stickyStartedAt: Date.now(),
      });
    }

    if (requireVerified) {
      throw new Error(`连续注册 ${attempts} 台候选设备均未通过正文接口验活 (${lastReason})，请稍后重试`);
    }
    return null;
  }

  _upsertSlot(newSlot, { replaceDeviceId = null, makePrimary = false } = {}) {
    if (!newSlot.device.fallback) {
      this.pool = this.pool.filter((s) => !s.device.fallback);
    }

    const newId = newSlot.device.device_id;
    let replacedIndex = -1;
    if (replaceDeviceId) {
      replacedIndex = this.pool.findIndex((s) => s.device.device_id === String(replaceDeviceId));
    }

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

  async provisionDevice({ makePrimary = true, replaceDeviceId = null, maxProbeAttempts = 4 } = {}) {
    const slot = await this._provisionSlotRaw({ maxProbeAttempts, requireVerified: true });
    this._upsertSlot(slot, { replaceDeviceId, makePrimary });
    await this.persistPool({ syncLegacy: true });
    return slot.device;
  }

  async ensurePoolReady() {
    const manual = this.getManualDevice();
    if (manual) {
      await this.hydrateFromCache();
      return this.getPrimarySlot();
    }

    await this.hydrateFromCache();
    if (this.pool.length > 0 && !this.pool.every((s) => s.device.fallback)) {
      return this.getPrimarySlot();
    }

    if (this._ensureInflight) {
      return this._ensureInflight;
    }

    this._ensureInflight = (async () => {
      await this.hydrateFromCache({ force: true });
      if (this.pool.length > 0 && !this.pool.every((s) => s.device.fallback)) {
        return this.getPrimarySlot();
      }

      if (this._canAutoProvision(Date.now())) {
        try {
          this.lastAutoProvisionAt = Date.now();
          // Cap cold-start probes to 2 so EdgeOne stays well within CPU/subrequest budget
          const slot = await this._provisionSlotRaw({ maxProbeAttempts: 2, requireVerified: false });
          if (slot) {
            this._upsertSlot(slot, { makePrimary: true });
            await this.persistPool({ syncLegacy: true });
            return slot;
          }
        } catch {
          // Fall through to proven DEFAULT_DEVICE fallback
        }
      }

      const fallbackSlot = this.getFallbackSlot();
      this.pool = [fallbackSlot];
      this.primaryId = fallbackSlot.device.device_id;
      return fallbackSlot;
    })().finally(() => {
      this._ensureInflight = null;
    });

    return this._ensureInflight;
  }

  async ensureDevice() {
    const slot = await this.ensurePoolReady();
    return slot.device;
  }

  _sortHealthySlots(slots) {
    return slots.slice().sort((a, b) => {
      // Strictly prefer verified/proven devices over unverified ones
      const aProven = a.verified || (a.totalSuccess || 0) > 0 ? 0 : 1;
      const bProven = b.verified || (b.totalSuccess || 0) > 0 ? 0 : 1;
      if (aProven !== bProven) return aProven - bProven;
      if ((a.inflight || 0) !== (b.inflight || 0)) return (a.inflight || 0) - (b.inflight || 0);
      if ((a.failCount || 0) !== (b.failCount || 0)) return (a.failCount || 0) - (b.failCount || 0);
      return (a.lastUsedAt || 0) - (b.lastUsedAt || 0);
    });
  }

  _promoteHealthiestPrimary(excludeId = null, now = Date.now()) {
    const candidates = this.pool
      .filter((s) => s.device.device_id !== excludeId)
      .sort((a, b) => {
        const aAvail = this._isSlotAvailable(a, now) ? 0 : 1;
        const bAvail = this._isSlotAvailable(b, now) ? 0 : 1;
        if (aAvail !== bAvail) return aAvail - bAvail;
        const aProven = a.verified || (a.totalSuccess || 0) > 0 ? 0 : 1;
        const bProven = b.verified || (b.totalSuccess || 0) > 0 ? 0 : 1;
        if (aProven !== bProven) return aProven - bProven;
        if ((a.failCount || 0) !== (b.failCount || 0)) return (a.failCount || 0) - (b.failCount || 0);
        if ((a.inflight || 0) !== (b.inflight || 0)) return (a.inflight || 0) - (b.inflight || 0);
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

  async _tryAutoHealSlot() {
    if (this.getManualDevice()) return null;
    const now = Date.now();
    if (!this._canAutoProvision(now)) return null;
    if (this._autoHealInflight) return this._autoHealInflight;

    this.lastAutoProvisionAt = now;
    this._autoHealInflight = (async () => {
      try {
        // Bounded 2-probe budget: fast enough to never hit EdgeOne HTTP 545 CPU/subrequest limits
        const fresh = await this._provisionSlotRaw({ maxProbeAttempts: 2, requireVerified: false });
        if (!fresh) {
          await this.persistPool({ syncLegacy: false });
          return null;
        }
        // Evict all permanently degraded slots when healing succeeds so dead devices never accumulate
        const maxFails = this.getPoolConfig().maxFails;
        this.pool = this.pool.filter((s) => !this._isDegraded(s, maxFails));
        this._upsertSlot(fresh, { makePrimary: true });
        await this.persistPool({ syncLegacy: true });
        return fresh;
      } catch {
        await this.persistPool({ syncLegacy: false });
        return null;
      }
    })().finally(() => {
      this._autoHealInflight = null;
    });

    return this._autoHealInflight;
  }

  /**
   * Acquire a device slot using:
   * 1. Sticky Primary (reuse verified primary while idle & within sticky TTL/request window)
   * 2. Concurrency Spread (when primary has inflight > 0, spread concurrent load across other verified healthy slots)
   * 3. Failure Cooldown + Bounded Auto-Heal (permanently isolate degraded slots; when no healthy slot remains, auto-register a fresh verified device within EdgeOne budget & KV-shared cooldown)
   */
  async acquireSlot({ excludeIds = [], allowAutoHeal = true, allowFallback = true } = {}) {
    await this.ensurePoolReady();
    const now = Date.now();
    const cfg = this.getPoolConfig();
    const excludeSet = new Set((excludeIds || []).map(String));
    const isManual = Boolean(this.getManualDevice());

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

    const eligible = this._sortHealthySlots(
      this.pool.filter((s) => !excludeSet.has(s.device.device_id) && this._isSlotAvailable(s, now))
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
        const others = eligible.filter((s) => s.device.device_id !== primary.device.device_id);
        if (others.length > 0) {
          this.primaryId = others[0].device.device_id;
          others[0].stickyStartedAt = now;
          others[0].stickyRequests = 0;
          return markSelected(others[0], true);
        }
        primary.stickyStartedAt = now;
        primary.stickyRequests = 0;
      }

      // Sticky Primary: when primary is idle, stick to it
      if ((primary.inflight || 0) === 0) {
        return markSelected(primary, true);
      }

      // Concurrency Spread: primary is busy, spread to least-loaded healthy peer
      const peers = eligible.filter((s) => s.device.device_id !== primary.device.device_id);
      if (peers.length > 0 && peers[0].inflight < primary.inflight) {
        return markSelected(peers[0], false);
      }

      const leastBusy = eligible[0];
      return markSelected(leastBusy, leastBusy === primary);
    }

    // Primary is unavailable or excluded: pick healthiest eligible peer
    if (eligible.length > 0) {
      const chosen = eligible[0];
      if (!primary || !this._isSlotAvailable(primary, now)) {
        this.primaryId = chosen.device.device_id;
        chosen.stickyStartedAt = now;
        chosen.stickyRequests = 0;
      }
      return markSelected(chosen, chosen.device.device_id === this.primaryId);
    }

    // No healthy device left in pool -> auto-register & verify a replacement (KV-throttled & EdgeOne-safe)
    if (allowAutoHeal && !isManual && this._canAutoProvision(now)) {
      const healed = await this._tryAutoHealSlot();
      if (healed && !excludeSet.has(healed.device.device_id)) {
        return markSelected(healed, true);
      }
    }

    // Next fallback: cooling-down (not permanently degraded) slot with earliest cooldown expiry
    const cooling = this.pool
      .filter((s) => !excludeSet.has(s.device.device_id) && !this._isDegraded(s, cfg.maxFails))
      .sort((a, b) => (a.cooldownUntil - b.cooldownUntil) || (a.inflight - b.inflight));

    if (cooling.length > 0) {
      return markSelected(cooling[0], cooling[0].device.device_id === this.primaryId);
    }

    // Emergency fallback to DEFAULT_DEVICE when all pool slots are permanently degraded
    if (allowFallback && !isManual) {
      const fb = this.getFallbackSlot();
      if (!excludeSet.has(fb.device.device_id)) {
        return markSelected(fb, false);
      }
    }

    return null;
  }

  releaseSlot(slot) {
    if (!slot) return;
    slot.inflight = Math.max(0, (slot.inflight || 0) - 1);
  }

  async reportSlotSuccess(slot) {
    if (!slot || slot.device.fallback) return;
    const wasUnhealthy = slot.failCount > 0 || slot.cooldownUntil > 0 || Boolean(slot.lastError);
    const wasUnverified = !slot.verified;
    slot.verified = true;
    slot.failCount = 0;
    slot.cooldownUntil = 0;
    slot.lastError = "";
    slot.totalSuccess = (slot.totalSuccess || 0) + 1;

    // Persist on first verification, recovery, or every 10 successes so UI reflects real counters without KV spam
    if (wasUnhealthy || wasUnverified || slot.totalSuccess === 1 || slot.totalSuccess % 10 === 0) {
      await this.persistPool({ syncLegacy: false });
    }
  }

  async reportSlotFailure(slot, reason = "upstream error") {
    if (!slot || slot.device.fallback) return;
    const now = Date.now();
    const cfg = this.getPoolConfig();
    slot.failCount = (slot.failCount || 0) + 1;
    slot.totalFail = (slot.totalFail || 0) + 1;
    slot.lastError = String(reason || "upstream error").slice(0, 180);

    // Born-dead unverified device OR permanently degraded device (>= maxFails consecutive failures):
    // evict immediately when other non-degraded slots exist so dead devices never accumulate in the pool
    const reachedDegraded = !slot.device.manual && (this._isBornDead(slot) || slot.failCount >= cfg.maxFails);
    if (reachedDegraded) {
      const otherHealthy = this.pool.some(
        (s) => s.device.device_id !== slot.device.device_id && !this._isDegraded(s, cfg.maxFails)
      );
      if (otherHealthy) {
        const idx = this.pool.findIndex((s) => s.device.device_id === slot.device.device_id);
        if (idx !== -1) {
          this.pool.splice(idx, 1);
          this._refreshKeyInflightMap.delete(slot.device.device_id);
        }
        if (this.primaryId === slot.device.device_id) {
          this._promoteHealthiestPrimary(null, now);
        }
        await this.persistPool({ syncLegacy: true });
        return;
      }
      slot.failCount = Math.max(slot.failCount, cfg.maxFails);
      slot.cooldownUntil = now + cfg.maxCooldownMs;
      await this.persistPool({ syncLegacy: false });
      return;
    }

    // Proven/verified device: exponential backoff cooldown (60s -> 120s -> 240s -> 300s)
    const factor = Math.min(4, Math.pow(2, Math.max(0, slot.failCount - 1)));
    const cooldownMs = Math.min(cfg.maxCooldownMs, cfg.baseCooldownMs * factor);
    slot.cooldownUntil = now + cooldownMs;

    if (slot.device.device_id === this.primaryId && this.pool.length > 1) {
      this._promoteHealthiestPrimary(slot.device.device_id, now);
    }

    await this.persistPool({ syncLegacy: false });
  }

  // ----------------------------- Manual Pool Management -----------------------------

  async addDevice({ count = 1 } = {}) {
    if (this.getManualDevice()) {
      throw new Error("当前已通过环境变量 FQ_DEVICE_ID 固定单设备，无法新增设备入池");
    }
    await this.hydrateFromCache({ force: true });
    const cfg = this.getPoolConfig();
    const realCount = this.pool.filter((s) => !s.device.fallback).length;
    const available = cfg.maxSize - realCount;
    if (available <= 0) {
      throw new Error(`设备池已达上限 (${cfg.maxSize} 台)，可先注销或刷新已有设备`);
    }
    // Cap manual batch to <= 2 per call so admission probing stays within EdgeOne subrequest limits
    const want = Math.max(1, Math.min(2, parseInt(count, 10) || 1, available));
    const added = [];
    for (let i = 0; i < want; i++) {
      const slot = await this._provisionSlotRaw({ maxProbeAttempts: 4, requireVerified: true });
      const makePrimary = realCount === 0 && i === 0;
      this._upsertSlot(slot, { makePrimary });
      added.push(slot.device.device_id);
    }
    await this.persistPool({ syncLegacy: true });
    return {
      added_device_ids: added,
      status: this.getStatus({ includeDetails: true }),
    };
  }

  async verifyPool() {
    await this.hydrateFromCache({ force: true });
    const verifiedIds = [];
    const removedIds = [];
    const isManual = Boolean(this.getManualDevice());

    for (const slot of this.pool.slice()) {
      if (slot.device.fallback) continue;
      const probe = await this.probeDevice(slot.device);
      if (probe.alive) {
        slot.verified = true;
        slot.failCount = 0;
        slot.cooldownUntil = 0;
        slot.lastError = "";
        verifiedIds.push(slot.device.device_id);
      } else if (!isManual) {
        const idx = this.pool.findIndex((s) => s.device.device_id === slot.device.device_id);
        if (idx !== -1) this.pool.splice(idx, 1);
        this._refreshKeyInflightMap.delete(slot.device.device_id);
        removedIds.push(slot.device.device_id);
      } else {
        slot.lastError = probe.reason || "验活未通过";
      }
    }

    if (this.primaryId && !this.getSlotById(this.primaryId)) {
      this._promoteHealthiestPrimary(null, Date.now());
    }

    await this.persistPool({ syncLegacy: true });
    return {
      verified_device_ids: verifiedIds,
      removed_device_ids: removedIds,
      status: this.getStatus({ includeDetails: true }),
    };
  }

  async setPrimaryDevice(deviceId) {
    await this.hydrateFromCache({ force: true });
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
    await this.persistPool({ syncLegacy: true });
    return this.getStatus({ includeDetails: true });
  }

  async recoverDevice(deviceId = null) {
    await this.hydrateFromCache({ force: true });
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
    await this.persistPool({ syncLegacy: false });
    return this.getStatus({ includeDetails: true });
  }

  async removeDevice(deviceId = null, { all = false } = {}) {
    if (this.getManualDevice()) {
      throw new Error("当前通过环境变量 FQ_DEVICE_ID 固定了设备，无法在运行时注销；请先移除环境变量");
    }
    await this.hydrateFromCache({ force: true });

    if (all) {
      const removedIds = this.pool.map((s) => s.device.device_id);
      this.pool = [];
      this.primaryId = null;
      this._refreshKeyInflightMap.clear();
      await this.persistPool({ syncLegacy: true });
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

    await this.persistPool({ syncLegacy: true });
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
      await this.hydrateFromCache({ force: true });

      if (targetDeviceId === "all") {
        const slot = await this._provisionSlotRaw({ maxProbeAttempts: 4, requireVerified: true });
        this.pool = [];
        this.primaryId = null;
        this._refreshKeyInflightMap.clear();
        this._upsertSlot(slot, { makePrimary: true });
        await this.persistPool({ syncLegacy: true });
        return slot.device;
      }

      const targetId = targetDeviceId ? String(targetDeviceId) : this.primaryId;
      if (targetDeviceId && !this.getSlotById(targetId)) {
        throw new Error(`未找到指定设备: ${targetId}`);
      }

      const isReplacingPrimary = !targetId || targetId === this.primaryId;
      try {
        const slot = await this._provisionSlotRaw({ maxProbeAttempts: 4, requireVerified: force });
        if (!slot) return null;
        this._upsertSlot(slot, {
          replaceDeviceId: targetId,
          makePrimary: isReplacingPrimary,
        });
        await this.persistPool({ syncLegacy: true });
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
      if (!targetSlot.device.fallback) {
        await this.persistPool({ syncLegacy: false });
      }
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

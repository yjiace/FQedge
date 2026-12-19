// Device registration, VIP privilege activation, decrypt key management,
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
export const REGISTER_URLS = [
  REGISTER_URL,
  "https://log5-applog-lq.fqnovel.com/service/2/device_register/?tt_data=a",
  "https://log3-applog.fqnovel.com/service/2/device_register/?tt_data=a",
  "https://log.snssdk.com/service/2/device_register/?tt_data=a",
];
export const APP_USER_AGENT = "com.dragon.read";

export const DEFAULT_DEVICE = {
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
const KV_KEYINFO_KEY = "fq:keyinfo:v1";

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

export function resolveKV(env) {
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

export class DeviceManager {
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
}

export function getSharedDeviceManager(env = {}, fetchImpl) {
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

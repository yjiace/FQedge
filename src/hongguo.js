/**
 * Pure-JS / WebCrypto anonymous Hongguo (com.phoenix.read / aid=8662) short drama protocol client.
 * Zero Node-only dependencies; compatible with Tencent Cloud EdgeOne Pages Edge Functions.
 */

import {
  b64decode,
  b64encode,
  concatArrayBuffers,
  decryptSpadeA,
  getSubtle,
  gzip,
  hash,
  md5,
  randomBytes,
  sm3,
  unhex,
  uuid,
} from "./crypto.js";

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

export async function decodePlaybackUrl(value, keySeed = "") {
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

export class HongguoClient {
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

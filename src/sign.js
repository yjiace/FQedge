// Request signing (x-argus, x-ladon, x-gorgon, x-helios, x-medusa, x-khronos, x-ss-req-ticket, X-SS-STUB)
// Supports both legacy v04.04.05 (x-argus/x-ladon) and current v04.06.04 (x-gorgon/x-helios/x-medusa)
// Fanqie Novel App gateway signatures using pure Web Crypto, BigInt, and synchronous MD5/SM3.

import { b64decode, b64encode, getSubtle, hash, hex, pkcs7Pad, randomBytes, sm3, unhex } from "./crypto.js";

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

export async function getArgus(query, xssStub, timestamp, config = defaultSignConfig) {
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

export async function getLadon(timestamp, config = defaultSignConfig) {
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

export function medusaBranchOf(querySm3, bodyMd5, tsLe32) {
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

export async function getGorgon(query, bodyMd5Bytes, khronos, rand) {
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

export async function getHelios(khronos, rand, config = defaultSignConfig) {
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

export function getMedusa(rawQuery, bodyMd5Bytes, khronos, entropy, config = defaultSignConfig) {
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

export const defaultSignConfig = {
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

export async function generateHeaders(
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

export async function signRequest(url, body, config = defaultSignConfig) {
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

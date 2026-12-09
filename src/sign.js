// Request signing (x-argus, x-ladon, x-khronos, x-ss-req-ticket, X-SS-STUB)
// Ported from 番茄小说助手.js using pure Web Crypto & BigInt.

import { b64encode, getSubtle, hash, pkcs7Pad, randomBytes, sm3, unhex } from "./crypto.js";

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

export const defaultSignConfig = {
  signKey: new Uint8Array(
    unhex("ac1adaae95a7af94a5114ab3b3a97dd80050aa0a39314c40528caec95256c28c")
  ),
  aid: "1967",
  licenseId: "1611921764",
  sdkVersion: "v04.04.05-ov-android",
  sdkVersionInt: 134744640,
  callType: 738,
};

export async function generateHeaders(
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

export async function signRequest(url, body, config = defaultSignConfig) {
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

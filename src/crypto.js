// Web-API-only cryptographic primitives ported from 番茄小说助手.js
// Compatible with EdgeOne Edge Functions, EdgeOne Pages Functions, and Node 20+.

export const SHARED_KEY = new Uint8Array([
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

export function getSubtle() {
  return getCrypto().subtle;
}

export function concatArrayBuffers(...buffers) {
  const totalLength = buffers.reduce((sum, buf) => sum + buf.byteLength, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const buf of buffers) {
    result.set(new Uint8Array(buf), offset);
    offset += buf.byteLength;
  }
  return result.buffer;
}

export function b64decode(b64) {
  const binaryString = atob(b64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

export function b64encode(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const chunkSize = 32768;
  const chunks = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    chunks.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
  }
  return btoa(chunks.join(""));
}

export function unhex(hexStr) {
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

export function hex(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

export function reverseHex(value) {
  const be = BigInt(value).toString(16).padStart(32, "0");
  let result = "";
  for (let i = be.length; i > 0; i -= 2) {
    result += be.slice(i - 2, i);
  }
  return result;
}

export function pkcs7Pad(data, blockSize = 16) {
  const padLength = blockSize - (data.length % blockSize);
  const padded = new Uint8Array(data.length + padLength);
  padded.set(data);
  padded.fill(padLength, data.length);
  return padded;
}

export function randomBytes(length) {
  return getCrypto().getRandomValues(new Uint8Array(length));
}

export function randomInt(max) {
  return getCrypto().getRandomValues(new Uint32Array(1))[0] % max;
}

export function randomItem(list) {
  return list[randomInt(list.length)];
}

export function randomHex(length) {
  if (length <= 0) return "";
  const bytes = randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    result += HEX_LOW[bytes[i] % 16];
  }
  return result;
}

export function randomString(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(bytes[i] % chars.length);
  }
  return result;
}

export function uuid() {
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

export function md5(input) {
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

export function sm3(input) {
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

export const hash = {
  sha256: async (input) => hex(await getSubtle().digest("SHA-256", toBytes(input))),
  sha256bytes: async (input) => getSubtle().digest("SHA-256", toBytes(input)),
  sha512: async (input) => hex(await getSubtle().digest("SHA-512", toBytes(input))),
  sha512bytes: async (input) => getSubtle().digest("SHA-512", toBytes(input)),
  md5: async (input) => md5(input),
  md5bytes: async (input) => unhex(md5(input)),
  sm3: async (input) => hex(sm3(input)),
  sm3bytes: async (input) => sm3(input).buffer,
};

// ----------------------------- Gzip / Gunzip -----------------------------

export async function gzip(data) {
  const bytes = toBytes(data);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  }).pipeThrough(new CompressionStream("gzip"));
  return new Response(stream).arrayBuffer();
}

export async function gunzip(data) {
  const bytes = toBytes(data);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  }).pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).arrayBuffer();
}

// ----------------------------- Device Register Encryption -----------------------------

const FIXED_STRING = b64decode(
  "TdTC5rgxYgkOUrPHpnM7pByyRiuCmrWKGWs521cXdST0m69/COjWjSanLjfBqVovHwWlGJKu8pSXMrYqOKrdWA=="
);

export async function encryptDeviceRegister(data) {
  const subtle = getSubtle();
  const rnd = randomBytes(32);
  const hashValue = await hash.sha512bytes(
    concatArrayBuffers(await hash.sha512bytes(rnd), FIXED_STRING)
  );
  const k = hashValue.slice(0, 16);
  const iv = hashValue.slice(16, 32);
  const compressedData = await gzip(data);
  const hashedData = concatArrayBuffers(
    await hash.sha512bytes(compressedData),
    compressedData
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

export async function decryptChapter(encrypted, rawData, keyBuffer) {
  if (!encrypted) {
    throw new Error("Invalid encrypted chapter");
  }
  if (!keyBuffer) {
    throw new Error("Missing decrypt key");
  }
  const buf = b64decode(encrypted);
  const iv = buf.slice(0, 16);
  const data = buf.slice(16);
  const subtle = getSubtle();
  const cryptoKey = await subtle.importKey("raw", keyBuffer, { name: "AES-CBC" }, false, ["decrypt"]);
  let decrypted = await subtle.decrypt({ name: "AES-CBC", iv }, cryptoKey, data);
  if (rawData && rawData.compress_status === 1) {
    decrypted = await gunzip(decrypted);
  }
  const plain = new TextDecoder().decode(decrypted);
  if (plain.trim().startsWith("<")) {
    return plain;
  }
  try {
    return JSON.parse(plain);
  } catch {
    return plain;
  }
}

export async function decryptComicImage(imageBuffer, hexKey) {
  const subtle = getSubtle();
  const cryptoKey = await subtle.importKey("raw", unhex(hexKey), { name: "AES-GCM" }, false, ["decrypt"]);
  const iv = imageBuffer.slice(0, 12);
  const data = imageBuffer.slice(12);
  return subtle.decrypt({ name: "AES-GCM", iv }, cryptoKey, data);
}

export function sniffImageMime(buffer) {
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

export function decryptSpade(spadeKeyBytes) {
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

export function decryptSpadeA(spadeAStr) {
  if (!spadeAStr) return "";
  try {
    const bytes = new Uint8Array(b64decode(spadeAStr));
    return decryptSpade(bytes);
  } catch {
    return "";
  }
}

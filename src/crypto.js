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

export async function gzip(data) {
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

export async function gunzip(data) {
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

export async function encryptDeviceRegister(data) {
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

export async function decryptChapter(encrypted, rawData, keyBuffer) {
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

export async function decryptComicImage(imageBuffer, hexKey) {
  const subtle = getSubtle();
  const cryptoKey = await subtle.importKey("raw", new Uint8Array(unhex(hexKey)), { name: "AES-GCM" }, false, ["decrypt"]);
  const bytes = imageBuffer instanceof Uint8Array ? imageBuffer : new Uint8Array(imageBuffer);
  const iv = bytes.slice(0, 12);
  const data = bytes.slice(12);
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

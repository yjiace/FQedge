/**
 * Pure-JS / WebCrypto CENC (AES-128-CTR) in-place MP4 decryptor & HTTP Range helper.
 * Preserves all MP4 container sizes and chunk offsets (stco/co64) by rewriting
 * protected sample entries (encv/enca -> frma format), neutralizing sinf/senc/saiz/saio
 * boxes to "free", and decrypting mdat samples in place.
 */

import { getSubtle, unhex } from "./crypto.js";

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

function cencU64be(buf, off) {
  return Number(new DataView(buf.buffer, buf.byteOffset + off, 8).getBigUint64(0, false));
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

async function decryptSamplesWithSenc(buf, cryptoKey, sencParsed, sizes, sampleOffsets) {
  const subtle = getSubtle();
  const limit = Math.min(sencParsed.count, sizes.length);
  const CONCURRENCY = 64;

  for (let base = 0; base < limit; base += CONCURRENCY) {
    const end = Math.min(base + CONCURRENCY, limit);
    const tasks = [];
    for (let i = base; i < end; i++) {
      const sample = sencParsed.samples[i];
      const sOff = sampleOffsets[i];
      const sSize = sizes[i];
      if (!sSize || sOff + sSize > buf.length) continue;

      const counter = new Uint8Array(16);
      counter.set(sample.iv);

      if (!sencParsed.hasSubsamples) {
        tasks.push(
          subtle
            .decrypt({ name: "AES-CTR", counter, length: 64 }, cryptoKey, buf.subarray(sOff, sOff + sSize))
            .then((pt) => {
              buf.set(new Uint8Array(pt), sOff);
            })
        );
      } else {
        let totalEnc = 0;
        for (const sub of sample.subsamples) totalEnc += sub.cipherBytes;
        if (totalEnc > 0) {
          tasks.push(
            (async () => {
              const combined = new Uint8Array(totalEnc);
              let cOff = 0;
              let p = sOff;
              for (const sub of sample.subsamples) {
                p += sub.clearBytes;
                if (sub.cipherBytes > 0) {
                  combined.set(buf.subarray(p, p + sub.cipherBytes), cOff);
                  cOff += sub.cipherBytes;
                  p += sub.cipherBytes;
                }
              }
              const pt = new Uint8Array(
                await subtle.decrypt({ name: "AES-CTR", counter, length: 64 }, cryptoKey, combined)
              );
              cOff = 0;
              p = sOff;
              for (const sub of sample.subsamples) {
                p += sub.clearBytes;
                if (sub.cipherBytes > 0) {
                  buf.subarray(p, p + sub.cipherBytes).set(pt.subarray(cOff, cOff + sub.cipherBytes));
                  cOff += sub.cipherBytes;
                  p += sub.cipherBytes;
                }
              }
            })()
          );
        }
      }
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
export async function decryptCencMp4InPlace(inputBuffer, hexKey) {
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
export function buildRangeResponse(bytes, contentType, rangeHeader = "", extraHeaders = {}) {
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

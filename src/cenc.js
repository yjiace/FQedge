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

// ----------------------------- On-Demand HLS fMP4 Segmenter -----------------------------

/**
 * Check from initial bytes of an MP4 where `moov` ends.
 * Returns `{ complete, moovEnd }` so callers with only a 256KB Range prefix know if more header bytes are needed.
 */
export function inspectMp4MoovEnd(headBytes) {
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
  else tkhdCopy.fill(0, 24, 28);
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
export function parseMp4ForHls(headBytes) {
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

export function renderHlsPlaylist(segments, initUrl, segUrlBuilder) {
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
export async function buildHlsSegment(parsedMeta, segIndex, fetchedRangeBuffers, hexKey = "") {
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

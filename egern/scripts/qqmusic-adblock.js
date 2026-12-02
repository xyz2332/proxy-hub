// Auto-generated from scripts/qqmusic-adblock.js by tools/build_egern.py
// Do not edit manually; edit scripts/qqmusic-adblock.js and re-run the generator.
export default async function (ctx) {
  const __BINARY = true;
  const __toObj = (h) => {
    const out = {};
    if (!h) return out;
    if (typeof h.forEach === 'function') {
      h.forEach((v, k) => { out[k] = v; });
    } else if (typeof h === 'object') {
      Object.keys(h).forEach((k) => { out[k] = h[k]; });
    }
    return out;
  };
  const __readBody = async (msg) => {
    if (!msg) return undefined;
    try {
      if (__BINARY) {
        if (typeof msg.arrayBuffer === 'function') {
          const ab = await msg.arrayBuffer();
          return ab ? new Uint8Array(ab) : new Uint8Array(0);
        }
        if (msg.body instanceof Uint8Array) return msg.body;
        if (msg.body instanceof ArrayBuffer) return new Uint8Array(msg.body);
        return undefined;
      }
      if (typeof msg.text === 'function') return await msg.text();
      return typeof msg.body === 'string' ? msg.body : '';
    } catch (e) {
      return undefined;
    }
  };
  const __reqHeaders = __toObj(ctx.request && ctx.request.headers);
  const __hasResp = Boolean(ctx.response);
  const __reqBody = !__hasResp && ctx.request ? await __readBody(ctx.request) : undefined;
  const $request = ctx.request
    ? { url: ctx.request.url || '', method: ctx.request.method || 'GET', headers: __reqHeaders, body: __reqBody }
    : { url: '', method: 'GET', headers: {}, body: undefined };
  const __respHeaders = __hasResp ? __toObj(ctx.response.headers) : {};
  const __respBody = __hasResp ? await __readBody(ctx.response) : undefined;
  const $response = __hasResp
    ? { status: ctx.response.status, headers: __respHeaders, body: __respBody }
    : undefined;
  const $env = (ctx && ctx.env) || {};
  const $argument = $env;
  const $persistentStore = {
    read: (k) => (ctx.storage && typeof ctx.storage.get === 'function' ? ctx.storage.get(k) : null),
    write: (v, k) => {
      if (ctx.storage && typeof ctx.storage.set === 'function') {
        ctx.storage.set(k, String(v));
        return true;
      }
      return false;
    },
  };
  let __doneRef = null;
  const __httpCall = (method, opts, cb) => {
    const o = opts && typeof opts === 'object' ? opts : {};
    const url = typeof opts === 'string' ? opts : o.url;
    const headers = o.headers || {};
    const body = o.body;
    // Stash/Surge $httpClient timeout is in seconds; Egern ctx.http expects milliseconds.
    const timeoutSec = Number(o.timeout) > 0 ? Number(o.timeout) : 0;
    const reqOpts = body !== undefined && method !== 'get' ? { headers, body } : { headers };
    if (timeoutSec) reqOpts.timeout = Math.round(timeoutSec * 1000);
    let called = false;
    let timer = null;
    const finish = (err, resp, data) => {
      if (called) return;
      called = true;
      if (timer) clearTimeout(timer);
      try {
        cb(err, resp, data);
      } catch (e) {
        console.log('[egern-wrapper] $httpClient callback error: ' + (e && e.message ? e.message : e));
        if (__doneRef) __doneRef({});
      }
    };
    if (timeoutSec && typeof setTimeout === 'function') {
      timer = setTimeout(() => finish(new Error('timeout'), null, null), timeoutSec * 1000 + 500);
    }
    const run = async () => {
      const fn = ctx.http && typeof ctx.http[method] === 'function' ? ctx.http[method].bind(ctx.http) : null;
      const resp = fn
        ? await fn(url, reqOpts)
        : await fetch(url, Object.assign({ method: method.toUpperCase() }, reqOpts));
      const text = typeof resp.text === 'function' ? await resp.text() : '';
      return [resp, text];
    };
    run().then(
      ([resp, text]) => finish(null, { status: resp.status, headers: __toObj(resp.headers) }, text),
      (err) => finish(err, null, null)
    );
  };
  const __cleanHeaders = (h) => {
    const out = {};
    Object.keys(h || {}).forEach((k) => {
      if (k.toLowerCase() !== 'content-length') out[k] = h[k];
    });
    return out;
  };
  const $httpClient = {
    get: (opts, cb) => __httpCall('get', opts, cb),
    post: (opts, cb) => __httpCall('post', opts, cb),
  };
  // Egern-native async compression: gzip/gunzip/deflate/inflate/brotli/unbrotli(Uint8Array)
  // -> Promise<Uint8Array | null>. Stash has no equivalent; scripts feature-detect it.
  const $compress = ctx.compress || undefined;
  const __result = await new Promise((__resolve) => {
    let __settled = false;
    const $done = (res) => {
      if (__settled) return;
      __settled = true;
      __resolve(res || {});
    };
    __doneRef = $done;
    try {
/**
 * QQ Music iOS App AdBlock (Stash response script)
 *
 * One binary-mode script entry serves:
 *  - JSON:     (music|tmead).y.qq.com/maproxy/getInfo
 *  - Protobuf: (music|tmead).y.qq.com/maproxy/getPbCompressAd
 *  - Zlib/JSON: c6?.y.qq.com/tips/fcgi-bin/fcg_get_advert.fcg
 *               c6?.y.qq.com/musichall/fcgi-bin/3g_get_mymusic_topbanner.fcg
 *
 * Arguments (from the override):
 *  - adProxy      (default: true)  empty maproxy getInfo & getPbCompressAd ad responses
 *  - legacyBanner (default: true)  empty fcg_get_advert & 3g_get_mymusic_topbanner responses
 *  - debug        (default: false) log every modification
 */

function parseArguments() {
  const cfg = {
    adProxy: true,
    legacyBanner: true,
    debug: false,
  };
  // Only explicit true/false values override a default; anything else (e.g. an
  // unsubstituted `${args.x}` placeholder) keeps the built-in default.
  const toBool = (v, def) => {
    if (typeof v === 'boolean') return v;
    const s = String(v).trim().toLowerCase();
    if (s === 'true' || s === '1' || s === 'on' || s === 'yes') return true;
    if (s === 'false' || s === '0' || s === 'off' || s === 'no') return false;
    return def;
  };
  const applyObj = (obj) => {
    if (!obj || typeof obj !== 'object') return;
    Object.keys(obj).forEach((k) => {
      if (k in cfg && obj[k] !== '' && obj[k] !== undefined && obj[k] !== null) {
        cfg[k] = toBool(obj[k], cfg[k]);
      }
    });
  };
  if (typeof $argument !== 'undefined' && $argument) {
    if (typeof $argument === 'object') {
      applyObj($argument);
    } else if (typeof $argument === 'string') {
      $argument.split('&').forEach((kv) => {
        const idx = kv.indexOf('=');
        if (idx === -1) return;
        const k = kv.slice(0, idx).trim();
        const v = kv.slice(idx + 1);
        if (k in cfg) cfg[k] = toBool(v, cfg[k]);
      });
    }
  }
  if (typeof $env === 'object' && $env) applyObj($env);
  if (typeof env === 'object' && env) applyObj(env);
  if (typeof $environment === 'object' && $environment) applyObj($environment);
  return cfg;
}

const CFG = parseArguments();
const URL_PATH = ($request.url || '').split('?')[0];
const enc = new TextEncoder();
const dec = new TextDecoder();

function log(msg) {
  if (CFG.debug) console.log('[qqmusic-adblock] ' + msg);
}

// ---------------------------------------------------------------------------
// Minimal Protobuf parser (field-number level, no schema needed)
// ---------------------------------------------------------------------------

function readVarint(b, i) {
  let r = 0;
  let s = 1;
  let c;
  do {
    if (i >= b.length) throw new Error('varint overflow');
    c = b[i++];
    r += (c & 0x7f) * s;
    s *= 128;
  } while (c >= 0x80);
  return [r, i];
}

function parseProto(b) {
  const out = [];
  let i = 0;
  while (i < b.length) {
    const start = i;
    let key;
    [key, i] = readVarint(b, i);
    const f = Math.floor(key / 8);
    const wt = key & 7;
    if (f === 0) throw new Error('field 0');
    if (wt === 0) {
      [, i] = readVarint(b, i);
    } else if (wt === 1) {
      i += 8;
    } else if (wt === 5) {
      i += 4;
    } else if (wt === 2) {
      let n;
      [n, i] = readVarint(b, i);
      if (i + n > b.length) throw new Error('length overflow');
      i += n;
    } else {
      throw new Error('wire type ' + wt);
    }
    if (i > b.length) throw new Error('truncated');
    out.push({ f, wt, start, end: i });
  }
  return out;
}

function cat(arrs) {
  let len = 0;
  for (const a of arrs) len += a.length;
  const r = new Uint8Array(len);
  let o = 0;
  for (const a of arrs) {
    r.set(a, o);
    o += a.length;
  }
  return r;
}

// ---------------------------------------------------------------------------
// Minimal RFC 1950 stored-zlib encoder for QQ Music 5-byte-prefixed responses
// ---------------------------------------------------------------------------

function adler32(bytes) {
  let a = 1;
  let b = 0;
  for (let i = 0; i < bytes.length; i++) {
    a = (a + bytes[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

function wrapQqZlib(data) {
  const payload = typeof data === 'string' ? enc.encode(data) : data;
  const len = payload.length;
  const sum = adler32(payload);
  // 5-byte QQ zero header + 2-byte zlib header (78 01) + stored blocks (5-byte header each,
  // max 65535 bytes per block) + 4-byte adler32
  const blocks = Math.max(1, Math.ceil(len / 0xffff));
  const out = new Uint8Array(5 + 2 + blocks * 5 + len + 4);
  out[5] = 0x78;
  out[6] = 0x01;
  let p = 7;
  for (let i = 0; i < blocks; i++) {
    const start = i * 0xffff;
    const n = Math.min(0xffff, len - start);
    const nlen = (~n) & 0xffff;
    out[p++] = i === blocks - 1 ? 0x01 : 0x00; // BFINAL on the last stored block
    out[p++] = n & 0xff;
    out[p++] = (n >>> 8) & 0xff;
    out[p++] = nlen & 0xff;
    out[p++] = (nlen >>> 8) & 0xff;
    out.set(payload.subarray(start, start + n), p);
    p += n;
  }
  out[p] = (sum >>> 24) & 0xff;
  out[p + 1] = (sum >>> 16) & 0xff;
  out[p + 2] = (sum >>> 8) & 0xff;
  out[p + 3] = sum & 0xff;
  return out;
}

// Pure-JS RFC 1951 inflate (kept in sync with scripts/bilibili-adblock.js inflateRaw)
function inflateRaw(src) {
  let pos = 0, bitBuf = 0, bitCnt = 0;
  const need = (n) => {
    while (bitCnt < n) {
      if (pos >= src.length) throw new Error('Unexpected end of deflate data');
      bitBuf |= src[pos++] << bitCnt;
      bitCnt += 8;
    }
    const v = bitBuf & ((1 << n) - 1);
    bitBuf >>>= n; bitCnt -= n;
    return v;
  };
  const buildTree = (lens) => {
    let maxL = 0;
    for (let i = 0; i < lens.length; i++) if (lens[i] > maxL) maxL = lens[i];
    const count = new Int32Array(maxL + 1);
    for (let i = 0; i < lens.length; i++) if (lens[i]) count[lens[i]]++;
    const nextCode = new Int32Array(maxL + 1);
    let code = 0;
    for (let b = 1; b <= maxL; b++) { code = (code + count[b - 1]) << 1; nextCode[b] = code; }
    const table = new Map();
    for (let sym = 0; sym < lens.length; sym++) {
      const l = lens[sym];
      if (!l) continue;
      table.set((l << 16) | nextCode[l]++, sym);
    }
    return { table, maxL };
  };
  const decode = (tree) => {
    let code = 0;
    for (let l = 1; l <= tree.maxL; l++) {
      code = (code << 1) | need(1);
      const sym = tree.table.get((l << 16) | code);
      if (sym !== undefined) return sym;
    }
    throw new Error('Invalid Huffman code');
  };
  const fixedLit = (() => {
    const l = new Uint8Array(288);
    l.fill(8, 0, 144); l.fill(9, 144, 256); l.fill(7, 256, 280); l.fill(8, 280, 288);
    return buildTree(l);
  })();
  const fixedDist = (() => {
    const d = new Uint8Array(32); d.fill(5);
    return buildTree(d);
  })();
  const lenBase = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
  const lenExtra = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  const distBase = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
  const distExtra = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  const clOrder = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];

  const out = [];
  let bfinal = 0;
  while (!bfinal) {
    bfinal = need(1);
    const btype = need(2);
    if (btype === 0) {
      bitBuf = 0; bitCnt = 0;
      if (pos + 4 > src.length) throw new Error('Truncated stored block header');
      const len = src[pos] | (src[pos + 1] << 8);
      const nlen = src[pos + 2] | (src[pos + 3] << 8);
      if ((len ^ 0xffff) !== nlen) throw new Error('Invalid stored block length');
      pos += 4;
      if (pos + len > src.length) throw new Error('Truncated stored block');
      for (let i = 0; i < len; i++) out.push(src[pos++]);
    } else if (btype === 1 || btype === 2) {
      let litTree = fixedLit, distTree = fixedDist;
      if (btype === 2) {
        const hlit = need(5) + 257;
        const hdist = need(5) + 1;
        const hclen = need(4) + 4;
        const clLens = new Uint8Array(19);
        for (let i = 0; i < hclen; i++) clLens[clOrder[i]] = need(3);
        const clTree = buildTree(clLens);
        const all = new Uint8Array(hlit + hdist);
        for (let i = 0; i < all.length; ) {
          const sym = decode(clTree);
          if (sym < 16) { all[i++] = sym; }
          else {
            const rep = sym === 16 ? need(2) + 3 : sym === 17 ? need(3) + 3 : need(7) + 11;
            const val = sym === 16 ? all[i - 1] : 0;
            for (let r = 0; r < rep; r++) all[i++] = val;
          }
        }
        litTree = buildTree(all.subarray(0, hlit));
        distTree = buildTree(all.subarray(hlit));
      }
      for (;;) {
        const sym = decode(litTree);
        if (sym < 256) { out.push(sym); }
        else if (sym === 256) { break; }
        else {
          const li = sym - 257;
          if (li >= lenBase.length) throw new Error('Invalid length symbol');
          const length = lenBase[li] + need(lenExtra[li]);
          const di = decode(distTree);
          if (di >= distBase.length) throw new Error('Invalid distance symbol');
          const dist = distBase[di] + need(distExtra[di]);
          if (dist > out.length) throw new Error('Invalid distance');
          for (let i = 0; i < length; i++) out.push(out[out.length - dist]);
        }
      }
    } else {
      throw new Error('Invalid DEFLATE block type');
    }
  }
  return Uint8Array.from(out);
}

function unwrapQqZlib(raw) {
  // 5-byte QQ header + 2-byte zlib header + deflate data + 4-byte adler32
  if (raw.length < 5 + 2 + 4) throw new Error('QQ zlib frame too short');
  if ((raw[5] & 0x0f) !== 8 || ((raw[5] << 8) | raw[6]) % 31 !== 0) throw new Error('Invalid zlib header');
  const data = inflateRaw(raw.subarray(7, raw.length - 4));
  const t = raw.length - 4;
  const expected = ((raw[t] << 24) | (raw[t + 1] << 16) | (raw[t + 2] << 8) | raw[t + 3]) >>> 0;
  if (adler32(data) !== expected) throw new Error('adler32 mismatch');
  return data;
}

function isQqZlibFrame(raw) {
  return (
    raw.length > 6 &&
    raw[0] === 0 &&
    raw[1] === 0 &&
    raw[2] === 0 &&
    raw[3] === 0 &&
    raw[4] === 0 &&
    raw[5] === 0x78
  );
}

// ---------------------------------------------------------------------------
// Endpoint handlers
// ---------------------------------------------------------------------------

function handleMaproxyGetInfo(raw) {
  if (!CFG.adProxy) return null;
  let obj;
  try {
    obj = JSON.parse(dec.decode(raw));
  } catch (e) {
    return null;
  }
  if (!obj || typeof obj !== 'object') return null;

  let removed = 0;
  let changed = false;

  if (Array.isArray(obj.rpt_msg_pos_ad_info) && obj.rpt_msg_pos_ad_info.length > 0) {
    removed += obj.rpt_msg_pos_ad_info.length;
    obj.rpt_msg_pos_ad_info = [];
    changed = true;
  }
  if (Array.isArray(obj.ad_cache_list) && obj.ad_cache_list.length > 0) {
    removed += obj.ad_cache_list.length;
    obj.ad_cache_list = [];
    changed = true;
  }
  const clearNullKeys = [
    'gdt_contract_splash_pak',
    'gdt_contract_splash_pak_ver',
    'local_cache_pick',
    'disable_feature_splash',
  ];
  for (const k of clearNullKeys) {
    if (obj[k] != null) {
      obj[k] = null;
      changed = true;
    }
  }

  if (!changed) return null;
  log(`maproxy/getInfo: cleared ${removed} ad group(s)`);
  return enc.encode(JSON.stringify(obj));
}

// getPbCompressAd top-level protobuf fields observed:
//   1: ret (varint), 2: user_info (msg), 3: rpt_msg_pos_ad_info (repeated msg),
//   5: time (varint), 7: cookie (string), 9..11, 13: use_local_clock (varint),
//   12: noad report URL (string), 15: ad_cache_list (repeated msg)
const PB_DROP_FIELDS = new Set([3, 12, 15]);

function handleMaproxyGetPbAd(raw) {
  if (!CFG.adProxy) return null;
  // The endpoint may answer with a plain protobuf or a QQ zlib frame wrapping the protobuf.
  const compressed = isQqZlibFrame(raw);
  let pb;
  let fields;
  try {
    pb = compressed ? unwrapQqZlib(raw) : raw;
    fields = parseProto(pb);
  } catch (e) {
    log('maproxy/getPbCompressAd parse err: ' + e.message);
    return null;
  }

  const parts = [];
  let dropped = 0;
  for (const fld of fields) {
    if (PB_DROP_FIELDS.has(fld.f)) {
      dropped++;
      continue;
    }
    parts.push(pb.subarray(fld.start, fld.end));
  }

  if (dropped === 0) return null;
  log(`maproxy/getPbCompressAd: dropped ${dropped} ad field(s)${compressed ? ' (zlib frame)' : ''}`);
  const out = cat(parts);
  return compressed ? wrapQqZlib(out) : out;
}

function handleLegacyAdvert(raw) {
  if (!CFG.legacyBanner) return null;
  if (isQqZlibFrame(raw)) {
    log('fcg_get_advert: emptied (zlib frame)');
    return wrapQqZlib('{"code":0,"data":[],"msg":"","subcode":0}');
  }
  try {
    const obj = JSON.parse(dec.decode(raw));
    if (obj && Array.isArray(obj.data) && obj.data.length > 0) {
      obj.data = [];
      log('fcg_get_advert: emptied (json)');
      return enc.encode(JSON.stringify(obj));
    }
  } catch (e) {}
  return null;
}

function handleLegacyTopBanner(raw) {
  if (!CFG.legacyBanner) return null;
  if (isQqZlibFrame(raw)) {
    log('3g_get_mymusic_topbanner: emptied (zlib frame)');
    return wrapQqZlib('{"bannerlist":[],"code":0,"msg":"success"}');
  }
  try {
    const obj = JSON.parse(dec.decode(raw));
    if (obj && Array.isArray(obj.bannerlist) && obj.bannerlist.length > 0) {
      obj.bannerlist = [];
      log('3g_get_mymusic_topbanner: emptied (json)');
      return enc.encode(JSON.stringify(obj));
    }
  } catch (e) {}
  return null;
}

// ---------------------------------------------------------------------------
// Entrypoint
// ---------------------------------------------------------------------------

(() => {
  const body = $response && $response.body;
  const raw =
    body instanceof Uint8Array
      ? body
      : body instanceof ArrayBuffer
        ? new Uint8Array(body)
        : ArrayBuffer.isView(body)
          ? new Uint8Array(body.buffer, body.byteOffset, body.byteLength)
          : null;
  if (!raw || !raw.length) return $done({});

  let out = null;
  if (/\/maproxy\/getInfo$/.test(URL_PATH)) {
    out = handleMaproxyGetInfo(raw);
  } else if (/\/maproxy\/getPbCompressAd$/.test(URL_PATH)) {
    out = handleMaproxyGetPbAd(raw);
  } else if (/\/tips\/fcgi-bin\/fcg_get_advert\.fcg$/.test(URL_PATH)) {
    out = handleLegacyAdvert(raw);
  } else if (/\/musichall\/fcgi-bin\/3g_get_mymusic_topbanner\.fcg$/.test(URL_PATH)) {
    out = handleLegacyTopBanner(raw);
  }

  $done(out ? { body: out } : {});
})();

    } catch (__err) {
      console.log('[egern-wrapper] ' + (__err && __err.message ? __err.message : __err));
      $done({});
    }
  });
  if (!__result || (__result.body === undefined && __result.headers === undefined && __result.status === undefined)) {
    return;
  }
  if (__hasResp) {
    return {
      status: __result.status !== undefined ? __result.status : ctx.response.status,
      headers: __cleanHeaders(__result.headers !== undefined ? __result.headers : __respHeaders),
      body: __result.body !== undefined ? __result.body : __respBody,
    };
  }
  return __result;
}

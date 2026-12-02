// Egern probe: can an http_response script read the original request body?
// Attach to bilibili DmSegMobile (request body = uncompressed gRPC frame with aid/cid/segIdx).
// Runs in both stages; the response stage reports the verdict via log + notification.
// Never modifies traffic (always returns undefined).

const STAGE_TIMEOUT_MS = 2000;
const NOTIFY_KEY = 'req_body_probe_last_notify';

function hex(b, n) {
  return Array.from(b.subarray(0, n)).map((x) => x.toString(16).padStart(2, '0')).join(' ');
}

// Decodes field 1/2/4 varints of a DmSegMobileReq inside an uncompressed gRPC frame.
function decodeDmReq(b) {
  if (b.length < 5 || b[0] !== 0) return null;
  const n = ((b[1] << 24) | (b[2] << 16) | (b[3] << 8) | b[4]) >>> 0;
  if (5 + n > b.length) return null;
  const out = {};
  let i = 5;
  const end = 5 + n;
  const varint = () => {
    let v = 0;
    let mul = 1;
    for (;;) {
      if (i >= end) throw new Error('eof');
      const c = b[i++];
      v += (c & 0x7f) * mul;
      if (!(c & 0x80)) return v;
      mul *= 128;
    }
  };
  try {
    while (i < end) {
      const key = varint();
      const f = Math.floor(key / 8);
      const wt = key & 7;
      if (wt === 0) {
        const v = varint();
        if (f === 1) out.aid = v;
        else if (f === 2) out.cid = v;
        else if (f === 4) out.segIdx = v;
      } else if (wt === 2) {
        i += varint();
      } else if (wt === 1) {
        i += 8;
      } else if (wt === 5) {
        i += 4;
      } else {
        break;
      }
    }
  } catch (e) {
    return null;
  }
  return out.aid ? out : null;
}

async function readRequestBody(req) {
  const info = {};
  info.bodyField = req.body === null ? 'null' : req.body === undefined ? 'undefined' : typeof req.body;
  info.bodyUsed = req.bodyUsed;
  if (typeof req.arrayBuffer !== 'function') {
    info.read = 'no arrayBuffer()';
    return info;
  }
  try {
    const ab = await Promise.race([
      req.arrayBuffer(),
      new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout ${STAGE_TIMEOUT_MS}ms`)), STAGE_TIMEOUT_MS)),
    ]);
    const b = ab ? new Uint8Array(ab) : new Uint8Array(0);
    info.read = 'ok';
    info.len = b.length;
    info.head = hex(b, 12);
    info.decoded = decodeDmReq(b);
  } catch (e) {
    info.read = 'error: ' + (e && e.message ? e.message : String(e));
  }
  return info;
}

export default async function (ctx) {
  const stage = ctx.response ? 'response' : 'request';
  const req = ctx.request;
  if (!req) {
    console.log(`[req-body-probe] ${stage}: ctx.request missing`);
    return;
  }
  const trace = (req.headers && typeof req.headers.get === 'function' && req.headers.get('x-bili-trace-id')) || '';
  const info = await readRequestBody(req);
  console.log(`[req-body-probe] ${stage} trace=${trace} ${JSON.stringify(info)}`);

  if (stage !== 'response') return;

  // Verdict: a readable request body that decodes as DmSegMobileReq (aid present).
  const ok = info.read === 'ok' && info.decoded && info.decoded.aid;
  const verdict = ok
    ? `可以读到：aid=${info.decoded.aid} cid=${info.decoded.cid} seg=${info.decoded.segIdx} (${info.len}B)`
    : `读不到：${info.read || '-'} / body=${info.bodyField} / len=${info.len === undefined ? '-' : info.len}`;
  console.log(`[req-body-probe] VERDICT ${verdict}`);

  try {
    const last = Number(ctx.storage && ctx.storage.get(NOTIFY_KEY)) || 0;
    if (Date.now() - last > 60000 && typeof ctx.notify === 'function') {
      ctx.storage && ctx.storage.set(NOTIFY_KEY, String(Date.now()));
      ctx.notify({ title: 'Egern 请求体探针', subtitle: '响应脚本读取请求体', body: verdict });
    }
  } catch (e) {
    console.log('[req-body-probe] notify failed: ' + (e && e.message ? e.message : e));
  }
}

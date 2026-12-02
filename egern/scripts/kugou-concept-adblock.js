// Auto-generated from scripts/kugou-concept-adblock.js by tools/build_egern.py
// Do not edit manually; edit scripts/kugou-concept-adblock.js and re-run the generator.
export default async function (ctx) {
  const __BINARY = false;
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
 * Kugou Music Concept Edition (酷狗音乐概念版) iOS App AdBlock
 * Stash response script
 *
 * Handled endpoints:
 *  - gateway.kugou.com/ads.service/v2/lite_v_splash
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_popup
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_youth_my_page_popup
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_youth_player_popup
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_youth_home_banner
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_vip_center
 *  - gateway.kugou.com/ads.gateway/v2/lite_v_search_no_focus
 *  - gateway.kugou.com/youth/v1/yueku/tab
 *  - gateway.kugou.com/youth/v1/account/get_vip_tips
 *  - adservice.kugou.com/v2/lite_v_youth_player_widget
 *  - adservice.kugou.com/v2/lite_v_youth_task_center
 *
 * Arguments (from the override):
 *  - splash   (default: true)  empty splash ads & zero boot/front wait timeouts
 *  - popup    (default: true)  empty popup ads (home, my page, player)
 *  - banner   (default: true)  empty home banner & yueku tab carousel banner
 *  - widget   (default: true)  empty player widget, vip center, task center & vip tips promos
 *  - searchAd (default: true)  empty unfocused search bar promo keywords
 *  - debug    (default: false) log every modification
 */

function parseArguments() {
  const cfg = {
    splash: true,
    popup: true,
    banner: true,
    widget: true,
    searchAd: true,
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

function log(msg) {
  if (CFG.debug) console.log('[kugou-concept-adblock] ' + msg);
}

/**
 * Empty Kugou's standard `data.ads` container, which is either an Array
 * (e.g. lite_v_splash, lite_v_popup) or a map of slot -> Array
 * (e.g. lite_v_youth_home_banner, lite_v_vip_center, etc.).
 * Returns the number of ad items removed.
 */
function emptyAdsContainer(data) {
  if (!data || typeof data !== 'object' || !('ads' in data)) return 0;
  let removed = 0;
  if (Array.isArray(data.ads)) {
    removed += data.ads.length;
    if (data.ads.length > 0) data.ads = [];
  } else if (data.ads && typeof data.ads === 'object') {
    for (const key of Object.keys(data.ads)) {
      if (Array.isArray(data.ads[key]) && data.ads[key].length > 0) {
        removed += data.ads[key].length;
        data.ads[key] = [];
      }
    }
  }
  return removed;
}

function handleSplash(obj) {
  if (!CFG.splash || !obj || !obj.data) return false;
  let changed = false;
  const removed = emptyAdsContainer(obj.data);
  if (removed > 0) changed = true;

  const conf = obj.data.config;
  if (conf && typeof conf === 'object') {
    const overrides = {
      limit_times: 0,
      boot_display_interval: 86400,
      front_request_interval: 86400,
      boot_fetch_ms: 0,
      front_fetch_ms: 0,
      boot_timeout_ms: 0,
      front_timeout_ms: 0,
    };
    for (const [k, v] of Object.entries(overrides)) {
      if (k in conf && conf[k] !== v) {
        conf[k] = v;
        changed = true;
      }
    }
  }

  if (changed) log(`lite_v_splash: cleared ${removed} ad(s) & disabled splash config`);
  return changed;
}

function handleStandardAdSlot(obj, label, enabled) {
  if (!enabled || !obj || !obj.data) return false;
  const removed = emptyAdsContainer(obj.data);
  if (removed > 0) {
    log(`${label}: cleared ${removed} ad(s)`);
    return true;
  }
  return false;
}

function handleYuekuTab(obj) {
  if (!CFG.banner || !obj || !obj.data || !Array.isArray(obj.data.responses)) return false;
  let changed = false;
  let removed = 0;

  for (const item of obj.data.responses) {
    if (!item || item.module !== 'banner' || typeof item.body !== 'string' || !item.body) {
      continue;
    }
    try {
      const inner = JSON.parse(item.body);
      const n = emptyAdsContainer(inner && inner.data);
      if (n > 0) {
        item.body = JSON.stringify(inner);
        removed += n;
        changed = true;
      }
    } catch (e) {
      log('yueku/tab banner parse err: ' + e.message);
    }
  }

  if (changed) log(`yueku/tab: cleared ${removed} banner item(s)`);
  return changed;
}

function handleVipTips(obj) {
  if (!CFG.widget || !obj || !obj.data || typeof obj.data !== 'object') return false;
  let changed = false;
  if (obj.data.account_tips && Object.keys(obj.data.account_tips).length > 0) {
    obj.data.account_tips = {};
    changed = true;
  }
  if (Array.isArray(obj.data.label_tips) && obj.data.label_tips.length > 0) {
    obj.data.label_tips = [];
    changed = true;
  }
  if (changed) log('account/get_vip_tips: cleared vip promo tips');
  return changed;
}

// ---------------------------------------------------------------------------
// Entrypoint
// ---------------------------------------------------------------------------

(() => {
  const raw = $response && $response.body;
  if (typeof raw !== 'string' || !raw) return $done({});

  let obj;
  try {
    obj = JSON.parse(raw);
  } catch (e) {
    return $done({});
  }

  let changed = false;
  // Kugou serves the same ad slots from both `ads.service` and `ads.gateway` (gateway.kugou.com)
  // and from `/v2/` directly on adservice.kugou.com, so accept every prefix the override matches.
  const AD_PREFIX = '\\/(?:ads\\.(?:service|gateway)\\/)?v2\\/';
  const slot = (names) => new RegExp(AD_PREFIX + 'lite_v_(?:' + names + ')$');
  if (slot('splash').test(URL_PATH)) {
    changed = handleSplash(obj);
  } else if (slot('popup|youth_my_page_popup|youth_player_popup').test(URL_PATH)) {
    changed = handleStandardAdSlot(obj, URL_PATH.split('/').pop(), CFG.popup);
  } else if (slot('youth_home_banner').test(URL_PATH)) {
    changed = handleStandardAdSlot(obj, 'lite_v_youth_home_banner', CFG.banner);
  } else if (slot('vip_center|youth_player_widget|youth_task_center').test(URL_PATH)) {
    changed = handleStandardAdSlot(obj, URL_PATH.split('/').pop(), CFG.widget);
  } else if (slot('search_no_focus').test(URL_PATH)) {
    changed = handleStandardAdSlot(obj, 'lite_v_search_no_focus', CFG.searchAd);
  } else if (/\/youth\/v1\/yueku\/tab$/.test(URL_PATH)) {
    changed = handleYuekuTab(obj);
  } else if (/\/youth\/v1\/account\/get_vip_tips$/.test(URL_PATH)) {
    changed = handleVipTips(obj);
  }

  $done(changed ? { body: JSON.stringify(obj) } : {});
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

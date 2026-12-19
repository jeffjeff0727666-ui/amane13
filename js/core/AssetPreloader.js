/**
 * AssetPreloader.js — 全量资源预载门禁
 *
 * 目标：首页出现之前，把 assets/asset-manifest.json 里列出的全部素材
 * 下载并写入 Cache API；Service Worker 之后直接从这里返回，
 * 避免立绘、背景、CG 在台词开始后才慢慢出现。
 *
 * 稳定性策略：
 * - 单文件 20 秒超时，失败自动重试 2 次；
 * - 并发降到 4，避免 GitHub Pages 在尾批请求上挂住；
 * - 跳过 .keep 等隐藏占位文件；
 * - 先把响应体完整读成 ArrayBuffer，再写缓存，避免 clone 流悬挂。
 */
export const ASSET_CACHE = "amane-assets-v4";

const $ = (id) => document.getElementById(id);
const MB = 1024 * 1024;
const TIMEOUT_MS = 20000;
const RETRIES = 2;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isHiddenFile = (url) => url.split("/").some((part) => part.startsWith("."));

export class AssetPreloader {
  constructor({ manifestUrl = "assets/asset-manifest.json", concurrency = 4 } = {}) {
    this.manifestUrl = manifestUrl;
    this.concurrency = concurrency;
    this.loaded = 0;
    this.total = 0;
    this.done = 0;
    this.count = 0;
    this.failed = null;
    this.cacheOk = true;
    this.lastPaint = 0;
  }

  async run() {
    const manifest = await this.fetchManifest();
    this.manifest = manifest;

    // 过滤掉 .keep 等隐藏占位文件；它们不是游戏素材，也不应该参与门禁。
    const files = (manifest.files || []).filter((f) => f && f.url && !isHiddenFile(f.url));
    this.total = files.reduce((n, f) => n + (f.bytes || 0), 0);
    this.count = files.length;
    $("pl-total").textContent = (this.total / MB).toFixed(0);
    this.setStatus("正在检查本地缓存…");
    this.paint(true);

    let cache = null;
    if ("caches" in window) {
      try { cache = await caches.open(ASSET_CACHE); }
      catch (err) { console.warn("[Preload] Cache API 不可用", err); this.cacheOk = false; }
    } else {
      this.cacheOk = false;
    }

    const queue = files.slice();
    const workers = Array.from(
      { length: Math.min(this.concurrency, queue.length) },
      () => this.worker(queue, cache)
    );
    await Promise.all(workers);

    this.loaded = this.total;
    this.done = this.count;
    this.paint(true);
    this.setStatus("资源就绪，正在进入雨境…");
    await this.waitForServiceWorker();
  }

  async fetchManifest() {
    const res = await fetch(this.manifestUrl, { cache: "no-cache" });
    if (!res.ok) throw new Error(`资源清单读取失败（HTTP ${res.status}）`);
    return res.json();
  }

  async worker(queue, cache) {
    while (queue.length) {
      const file = queue.shift();
      if (!file || !file.url) continue;
      try {
        await this.one(file, cache);
      } catch (err) {
        this.failed = { file, err };
        throw err;
      }
      this.loaded += file.bytes || 0;
      this.done++;
      this.paint();
    }
  }

  async one(file, cache) {
    const url = new URL(file.url, location.href).href;

    if (cache) {
      try {
        const hit = await cache.match(url);
        if (hit) return;
      } catch (err) {
        console.warn("[Preload] 缓存查询失败", url, err);
      }
    }

    const { buffer, contentType } = await this.fetchWithRetry(url);

    if (cache) {
      try {
        const headers = new Headers();
        if (contentType) headers.set("content-type", contentType);
        await cache.put(url, new Response(buffer, { status: 200, headers }));
      } catch (err) {
        // 配额不足时仍然继续：本次可以玩，只是下次要重新下载。
        this.cacheOk = false;
        console.warn("[Preload] 写入缓存失败", file.url, err);
      }
    }
  }

  async fetchWithRetry(url) {
    let lastErr = null;

    for (let attempt = 0; attempt <= RETRIES; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
      try {
        const res = await fetch(url, { cache: "no-cache", signal: controller.signal });
        if (!res.ok) throw new Error(`${url} 下载失败（HTTP ${res.status}）`);
        const buffer = await res.arrayBuffer();
        return { buffer, contentType: res.headers.get("content-type") };
      } catch (err) {
        lastErr = err;
        if (attempt < RETRIES) await sleep(400 * (attempt + 1));
      } finally {
        clearTimeout(timer);
      }
    }

    if (lastErr && lastErr.name === "AbortError") {
      throw new Error(`${url} 下载超时（${TIMEOUT_MS / 1000} 秒）`);
    }
    throw lastErr || new Error(`${url} 下载失败`);
  }

  paint(force = false) {
    const now = performance.now();
    if (!force && now - this.lastPaint < 80) return;
    this.lastPaint = now;
    const pct = this.total > 0 ? Math.min(100, (this.loaded / this.total) * 100) : 0;
    const fill = $("pl-fill");
    if (fill) fill.style.width = pct.toFixed(2) + "%";
    const p = $("pl-percent");
    if (p) p.textContent = pct.toFixed(pct >= 99.95 ? 0 : 1) + "%";
    const b = $("pl-bytes");
    if (b) b.textContent = `${(this.loaded / MB).toFixed(1)} / ${(this.total / MB).toFixed(1)} MB`;
    if (pct < 99.95) {
      this.setStatus(`正在下载高清素材 ${this.done} / ${this.count}`);
    }
    window.__AMANE_PRELOAD_STATE__ = {
      loaded: this.loaded,
      total: this.total,
      pct,
      done: this.done,
      count: this.count,
    };
  }

  setStatus(text) {
    const el = $("pl-status");
    if (el) el.textContent = text;
  }

  async waitForServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    try {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise((resolve) => {
          const timer = setTimeout(resolve, 2500);
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            () => { clearTimeout(timer); resolve(); },
            { once: true }
          );
        });
      }
    } catch (err) {
      console.warn("[Preload] Service Worker 未就绪", err);
    }
  }

  fail(err) {
    console.error("[Preload] 失败", err);
    const root = $("preloader");
    if (root) root.classList.add("error");
    this.setStatus("下载中断：" + (err && err.message ? err.message : String(err)));
    const btn = $("pl-retry");
    if (btn) {
      btn.hidden = false;
      btn.onclick = () => location.reload();
    }
    window.__AMANE_PRELOADING__ = false;
  }

  finish() {
    const root = $("preloader");
    if (root) {
      root.classList.add("done");
      setTimeout(() => root.remove(), 800);
    }
    document.body.classList.remove("is-preloading");
    window.__AMANE_PRELOADING__ = false;
  }
}

export async function preloadAllAssets() {
  const p = new AssetPreloader();
  try {
    await p.run();
    return p;
  } catch (err) {
    p.fail(err);
    throw err;
  }
}

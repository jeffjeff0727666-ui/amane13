/**
 * AssetPreloader.js — 全量资源预载门禁
 *
 * 目标：首页出现之前，把 assets/asset-manifest.json 里列出的全部素材
 * 下载并写入 Cache API；Service Worker 之后直接从这里返回，
 * 避免立绘、背景、CG 在台词开始后才慢慢出现。
 */
export const ASSET_CACHE = "amane-assets-v3";

const $ = (id) => document.getElementById(id);
const MB = 1024 * 1024;

export class AssetPreloader {
  constructor({ manifestUrl = "assets/asset-manifest.json", concurrency = 6 } = {}) {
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
    this.total = manifest.files.reduce((n, f) => n + (f.bytes || 0), 0);
    this.count = manifest.files.length;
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

    const queue = manifest.files.slice();
    const workers = Array.from({ length: Math.min(this.concurrency, queue.length) }, () => this.worker(queue, cache));
    await Promise.all(workers);

    this.loaded = this.total;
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
      const hit = await cache.match(url);
      if (hit) return;
    }
    const res = await fetch(url, { cache: "no-cache" });
    if (!res.ok) throw new Error(`${file.url} 下载失败（HTTP ${res.status}）`);
    if (cache) {
      try {
        await cache.put(url, res.clone());
      } catch (err) {
        // 配额不足时仍然继续：本次可以玩，只是下次要重新下载。
        this.cacheOk = false;
        console.warn("[Preload] 写入缓存失败", file.url, err);
      }
    }
    // 确保响应体完整读完，避免连接提前释放。
    await res.arrayBuffer();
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
    window.__AMANE_PRELOAD_STATE__ = { loaded: this.loaded, total: this.total, pct, done: this.done, count: this.count };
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
          navigator.serviceWorker.addEventListener("controllerchange", () => { clearTimeout(timer); resolve(); }, { once: true });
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

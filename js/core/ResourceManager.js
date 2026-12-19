/**
 * ResourceManager.js — 资源加载与缓存
 * 背景与 CG 均为程序化矢量，这里负责预解码与缓存，避免切换时闪白。
 */
import { backgroundData, backgroundURL, backgroundList } from "../art/backgrounds.js";

export class ResourceManager {
  constructor() {
    this.loaded = new Set();
    this.pending = new Map();
    this.queue = [];
    this.maxParallel = 4;
    this.active = 0;
  }

  getBackground(id) {
    return backgroundURL(id);
  }

  load(id) {
    if (!id) return Promise.resolve();
    if (this.loaded.has(id)) return Promise.resolve();
    if (this.pending.has(id)) return this.pending.get(id);
    const p = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { this.loaded.add(id); this.pending.delete(id); resolve(); };
      img.onerror = () => { this.pending.delete(id); resolve(); };
      img.src = backgroundData(id);
    });
    this.pending.set(id, p);
    return p;
  }

  preload(ids = []) {
    return Promise.all(ids.filter(Boolean).map((id) => this.load(id)));
  }

  /** 首屏不预载全部背景（约 11MB）：只做进度占位，真正的图片按章节懒加载 */
  preloadAll(progressCb) {
    if (progressCb) progressCb(1);
    return Promise.resolve();
  }

  /** 预载指定章节用到的背景，进入章节前调用 */
  preloadChapter(ids = []) {
    return Promise.all(ids.map((id) => this.load(id)));
  }

  isLoaded(id) { return this.loaded.has(id); }
}

/**
 * imageLoader.js — 图片加载 / 解码缓存
 * 同一个 URL 只解码一次；SceneManager 与预载逻辑共用，
 * 保证「先出图，再出字」。
 */
const pending = new Map();

export function decodeImage(img) {
  if (!img) return Promise.resolve();
  if (img.complete && img.naturalWidth > 0) {
    return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  }
  return new Promise((resolve) => {
    const done = () => {
      if (img.decode) img.decode().catch(() => {}).then(resolve);
      else resolve();
    };
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", resolve, { once: true });
  });
}

export function loadImage(src) {
  if (!src) return Promise.resolve();
  if (pending.has(src)) return pending.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (img.decode) img.decode().catch(() => {}).then(() => resolve(img));
      else resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  pending.set(src, p);
  return p;
}

export function isImageReady(img) {
  return !!(img && img.complete && img.naturalWidth > 0);
}

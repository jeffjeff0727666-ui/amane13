/**
 * Overlay.js — 全屏界面容器
 */
export function openScreen({ title, sub = "", body = "", onClose = null, className = "", actions = "" }) {
  const root = document.getElementById("overlay-root");
  const el = document.createElement("div");
  el.className = `screen ${className}`;
  el.innerHTML = `
    <div class="screen-head">
      <div class="screen-title">${title}${sub ? `<small>${sub}</small>` : ""}</div>
      <div style="display:flex;align-items:center;gap:10px">${actions}<button class="screen-close" aria-label="关闭">✕</button></div>
    </div>
    <div class="screen-body scroll">${body}</div>`;
  root.appendChild(el);

  const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  const close = () => {
    el.classList.add("out");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => el.remove(), 220);
    if (onClose) onClose();
  };
  el.querySelector(".screen-close").addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  return { el, close, body: el.querySelector(".screen-body") };
}

export function confirmDialog({ title = "确认", text = "", ok = "确认", cancel = "取消" }) {
  return new Promise((resolve) => {
    const layer = document.createElement("div");
    layer.className = "confirm";
    layer.innerHTML = `<div class="confirm-box">
      <h3>${title}</h3><p>${text}</p>
      <div class="confirm-actions">
        <button class="btn ghost" data-a="cancel">${cancel}</button>
        <button class="btn primary" data-a="ok">${ok}</button>
      </div></div>`;
    document.getElementById("app").appendChild(layer);
    const done = (v) => { layer.remove(); resolve(v); };
    layer.querySelector('[data-a="ok"]').addEventListener("click", () => done(true));
    layer.querySelector('[data-a="cancel"]').addEventListener("click", () => done(false));
    layer.addEventListener("click", (e) => { if (e.target === layer) done(false); });
  });
}

export function toast(kicker, text, ms = 2600) {
  const root = document.getElementById("toast-root");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span class="toast-k">${kicker}</span>${text}`;
  root.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 320);
  }, ms);
}

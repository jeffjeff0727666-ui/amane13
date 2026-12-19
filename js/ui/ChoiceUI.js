/**
 * ChoiceUI.js — 分支选择视图
 */
export class ChoiceUI {
  constructor(root, events) {
    this.root = root;
    this.events = events;
    this.el = null;
    this.keyHandler = null;
    this.resolveFn = null;
  }

  ask(prompt, options) {
    this.close();
    const layer = document.createElement("div");
    layer.className = "choice-layer";
    const box = document.createElement("div");
    box.className = "choice-box";
    box.innerHTML = `<div class="choice-prompt">${prompt || "……"}</div>`;
    const list = document.createElement("div");
    list.className = "choice-list";
    options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "choice-item";
      btn.type = "button";
      btn.innerHTML = `<span class="ci-idx">${String(i + 1).padStart(2, "0")}</span><span class="ci-text"></span>`;
      btn.querySelector(".ci-text").textContent = opt.text;
      if (opt.note) {
        const note = document.createElement("span");
        note.className = "ci-note";
        note.textContent = opt.note;
        btn.appendChild(note);
      }
      btn.addEventListener("mouseenter", () => this.events.emit("sfx", "sfx_hover"));
      btn.addEventListener("click", (e) => { e.stopPropagation(); this.choose(i); });
      list.appendChild(btn);
    });
    box.appendChild(list);
    layer.appendChild(box);
    this.root.appendChild(layer);
    this.el = layer;
    this.options = options;
    if (typeof window !== "undefined") window.__AMANE_CHOICE__ = options;
    requestAnimationFrame(() => layer.classList.add("on"));

    this.keyHandler = (e) => {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= options.length) { e.preventDefault(); this.choose(n - 1); }
    };
    window.addEventListener("keydown", this.keyHandler);

    return new Promise((resolve) => { this.resolveFn = resolve; });
  }

  choose(i) {
    const opt = this.options[i];
    if (!opt) return;
    this.events.emit("sfx", "sfx_choice");
    this.events.emit("choice", opt);
    const r = this.resolveFn;
    this.resolveFn = null;
    this.close();
    if (r) r(opt);
  }

  close() {
    if (this.keyHandler) window.removeEventListener("keydown", this.keyHandler);
    this.keyHandler = null;
    if (this.el) {
      this.el.classList.remove("on");
      const el = this.el;
      setTimeout(() => el.remove(), 260);
      this.el = null;
    }
  }
}

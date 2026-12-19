/**
 * ExplorationSystem.js — 场景探索：可调查对象、一次性结算、退出
 */
import { EXPLORE } from "../data/explore.js";
import { backgroundURL } from "../art/backgrounds.js";

export class ExplorationSystem {
  constructor({ state, events, memory }) {
    this.state = state;
    this.events = events;
    this.memory = memory;
    this.el = null;
    this.resolveFn = null;
  }

  getDialog(id) { return EXPLORE[id]; }

  isDone(spotId) { return this.state.hasFlag(`spot_${spotId}`); }

  async open(id) {
    const data = EXPLORE[id];
    if (!data) { console.warn("[Explore] 未知场景", id); return; }
    this.close();
    this.data = data;
    const el = document.createElement("div");
    el.className = "explore";
    el.innerHTML = `
      <div class="explore-stage">
        <div class="explore-bg" style="background-image:${backgroundURL(data.bg)}"></div>
        <div class="explore-head">
          <div class="explore-title">${data.title}<small>${data.sub || "EXPLORE"}</small></div>
          <div style="display:flex;align-items:center;gap:14px">
            <span class="explore-count" id="exp-count"></span>
            <button class="btn ghost" id="exp-exit">离开</button>
          </div>
        </div>
        <div id="exp-spots"></div>
        <div class="explore-panel" id="exp-panel" style="display:none">
          <h4 id="exp-title"></h4>
          <p id="exp-text"></p>
          <div class="ep-actions">
            <span class="explore-hint" id="exp-hint"></span>
            <button class="btn" id="exp-close">继续调查</button>
          </div>
        </div>
        <div class="explore-panel" id="exp-intro">
          <p>${data.intro || ""}</p>
          <div class="ep-actions"><span class="explore-hint">点击光点进行调查</span><button class="btn primary" id="exp-start">开始</button></div>
        </div>
      </div>`;
    document.getElementById("app").appendChild(el);
    this.el = el;

    const spotsRoot = el.querySelector("#exp-spots");
    data.spots.forEach((spot) => {
      const b = document.createElement("button");
      b.className = "hotspot" + (this.isDone(spot.id) ? " done" : "");
      b.style.left = spot.x + "%";
      b.style.top = spot.y + "%";
      b.innerHTML = `<span class="hs-ring"></span><span class="hs-ring"></span><span class="hs-core"></span><span class="hs-label">${spot.label}</span>`;
      b.addEventListener("click", () => this.select(spot, b));
      spotsRoot.appendChild(b);
    });

    const updateCount = () => {
      const total = data.spots.length;
      const done = data.spots.filter((s) => this.isDone(s.id)).length;
      const c = el.querySelector("#exp-count");
      if (c) c.textContent = `${done} / ${total}`;
    };
    this.updateCount = updateCount;
    updateCount();

    el.querySelector("#exp-start").addEventListener("click", () => {
      el.querySelector("#exp-intro").style.display = "none";
      this.events.emit("sfx", "sfx_click");
    });
    el.querySelector("#exp-exit").addEventListener("click", () => this.exit());
    el.querySelector("#exp-close").addEventListener("click", () => {
      el.querySelector("#exp-panel").style.display = "none";
      this.events.emit("sfx", "sfx_click");
    });

    return new Promise((resolve) => { this.resolveFn = resolve; });
  }

  select(spot, btn) {
    const panel = this.el.querySelector("#exp-panel");
    const title = this.el.querySelector("#exp-title");
    const text = this.el.querySelector("#exp-text");
    const hint = this.el.querySelector("#exp-hint");
    title.textContent = spot.label;
    text.textContent = spot.text;
    panel.style.display = "";
    this.events.emit("sfx", "sfx_page");

    if (!this.isDone(spot.id)) {
      this.state.flag(`spot_${spot.id}`);
      if (spot.set) this.state.apply(spot.set);
      if (spot.aff) this.state.applyAff(spot.aff);
      if (spot.echo && this.memory) this.memory.collect(spot.echo);
      if (spot.fx) this.events.emit("fx", spot.fx);
      btn.classList.add("done");
      hint.textContent = "已记入调查记录";
      this.events.emit("state-changed", this.state.summary());
      if (this.updateCount) this.updateCount();
    } else {
      hint.textContent = "已经调查过";
    }
  }

  exit() {
    this.events.emit("sfx", "sfx_cancel");
    this.close();
    if (this.resolveFn) { const r = this.resolveFn; this.resolveFn = null; r(); }
  }

  close() {
    if (this.el) { this.el.remove(); this.el = null; }
  }
}

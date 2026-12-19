/**
 * GalleryUI.js — 回忆图鉴 / 结局图鉴 / 人物档案
 */
import { openScreen } from "./Overlay.js";
import { ECHOES } from "../data/echoes.js";
import { ENDINGS, ENDING_IDS } from "../data/endings.js";
import { CG } from "../art/cg.js";
import { cgHTML } from "../art/cg.js";
import { cgSrc, cgThumbSrc, endingSrc, endingThumbSrc } from "../art/artManifest.js";
import { backgroundURL } from "../art/backgrounds.js";
import { CHARACTERS, CHAR_IDS } from "../data/characters.js";
import { characterCardHTML } from "./CharacterUI.js";

export class GalleryUI {
  constructor({ profile, achievements, events }) {
    this.profile = profile;
    this.achievements = achievements;
    this.events = events;
    this.screen = null;
  }

  show(tab = "echo") {
    const body = `
      <div class="gallery-tabs">
        <button data-tab="echo">残响记录</button>
        <button data-tab="cg">剧情 CG</button>
        <button data-tab="char">人物档案</button>
        <button data-tab="ending">结局</button>
      </div>
      <div id="gallery-body"></div>`;
    this.screen = openScreen({ title: "回忆图鉴", sub: "ARCHIVE", body });
    this.screen.body.parentElement.querySelectorAll(".gallery-tabs button").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
      b.addEventListener("click", () => {
        this.events.emit("sfx", "sfx_click");
        this.screen.body.parentElement.querySelectorAll(".gallery-tabs button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        this.render(b.dataset.tab);
      });
    });
    this.render(tab);
  }

  render(tab) {
    const root = this.screen.body.querySelector("#gallery-body");
    if (!root) return;
    if (tab === "echo") {
      const got = ECHOES.filter((e) => this.profile.echoes.includes(e.id)).length;
      root.innerHTML = `<p class="faint" style="font-size:11px;letter-spacing:.16em;margin-bottom:14px">已收集 ${got} / ${ECHOES.length}</p>
        <div class="grid cols-2">${ECHOES.map((e) => {
          const unlocked = this.profile.echoes.includes(e.id);
          return `<div class="echo-item ${unlocked ? "got" : "locked"}">
            <h4>${unlocked ? e.title : "未解锁的残响"}</h4>
            <div class="echo-meta">${e.no} · ${e.chapter}</div>
            <p>${unlocked ? e.text.replace(/\n/g, "<br>") : "这段记忆仍被删除。继续调查，或让它在下一次重置里被想起。"}</p>
          </div>`;
        }).join("")}</div>`;
    } else if (tab === "cg") {
      const ids = Object.keys(CG);
      root.innerHTML = `<p class="faint" style="font-size:11px;letter-spacing:.16em;margin-bottom:14px">已解锁 ${this.profile.cg.length} / ${ids.length}</p>
        <div class="cg-grid">${ids.map((id) => {
          const got = this.profile.cg.includes(id);
          const cg = CG[id];
          return `<button class="cg-card ${got ? "" : "locked"}" data-cg="${id}">
            <div class="cg-thumb" style="background-image:${got ? `url('${cgThumbSrc(id) || cgSrc(id)}')` : "none"}"></div>
            <div class="cg-meta"><span>${got ? cg.title : "???"}</span><small>${got ? cg.caption : "尚未抵达的场景"}</small></div>
          </button>`;
        }).join("")}</div>`;
      root.querySelectorAll("[data-cg]").forEach((btn) => {
        if (btn.classList.contains("locked")) return;
        btn.addEventListener("click", () => this.viewCG(btn.dataset.cg));
      });
    } else if (tab === "char") {
      root.innerHTML = `<div class="grid cols-2">${CHAR_IDS.map((id) => characterCardHTML(id, { unlocked: true })).join("")}</div>`;
    } else if (tab === "ending") {
      const got = this.profile.endings || [];
      root.innerHTML = `<p class="faint" style="font-size:11px;letter-spacing:.16em;margin-bottom:14px">已抵达 ${got.length} / 10</p>
        <div class="grid cols-2">${ENDING_IDS.map((id) => {
          const e = ENDINGS[id];
          const unlocked = got.includes(id);
          return `<div class="end-item ${unlocked ? "" : "locked"}">
            ${unlocked ? `<img class="end-art" src="${endingThumbSrc(id)}" alt="" loading="lazy" decoding="async">` : ""}
            <div class="e-no">${e.no}${e.secret ? " · SECRET" : ""}</div>
            <h4>${unlocked ? e.title : "？？？"}</h4>
            <p>${unlocked ? e.desc : "尚未抵达的结局。"}</p>
            ${!unlocked ? `<p class="faint" style="margin-top:8px">提示：${e.hint}</p>` : ""}
          </div>`;
        }).join("")}</div>`;
    }
  }

  viewCG(id) {
    const layer = document.createElement("div");
    layer.className = "cg-viewer";
    layer.innerHTML = `${cgHTML(id)}<button class="cg-close">✕</button>`;
    layer.addEventListener("click", (e) => { if (e.target === layer || e.target.classList.contains("cg-close")) layer.remove(); });
    document.getElementById("app").appendChild(layer);
  }

  close() { if (this.screen) { this.screen.close(); this.screen = null; } }
}

export class EndingGallery {
  constructor({ profile, events }) {
    this.profile = profile;
    this.events = events;
  }
  show() {
    const got = this.profile.endings || [];
    openScreen({
      title: "结局图鉴", sub: "ENDINGS",
      body: `<p class="faint" style="font-size:11px;letter-spacing:.16em;margin-bottom:14px">已抵达 ${got.length} / 10</p>
        <div class="grid cols-2">${ENDING_IDS.map((id) => {
          const e = ENDINGS[id];
          const unlocked = got.includes(id);
          return `<div class="end-item ${unlocked ? "" : "locked"}">
            ${unlocked ? `<img class="end-art" src="${endingThumbSrc(id)}" alt="" loading="lazy" decoding="async">` : ""}
            <div class="e-no">${e.no}${e.secret ? " · SECRET" : ""}</div>
            <h4>${unlocked ? e.title : "？？？"}</h4>
            <p>${unlocked ? e.desc : "尚未抵达的结局。"}</p>
            ${!unlocked ? `<p class="faint" style="margin-top:8px">提示：${e.hint}</p>` : ""}
          </div>`;
        }).join("")}</div>`
    });
  }
}

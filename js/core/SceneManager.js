/**
 * SceneManager.js — 舞台渲染：背景 / 人物 / CG / 天气 / 演出效果
 */
import { backgroundData, backgroundURL } from "../art/backgrounds.js";
import { backgroundSrc, cgSrc, portraitSrc } from "../art/artManifest.js";
import { renderPortrait } from "../art/portraits.js";
import { decodeImage, loadImage } from "./imageLoader.js";
import { cgHTML } from "../art/cg.js";
import { CHARACTERS } from "../data/characters.js";

const POS = ["far-left", "left", "center", "right", "far-right"];

export class SceneManager {
  constructor(refs, { animations = true } = {}) {
    this.bg = refs.bgLayer;
    this.charLayer = refs.charLayer;
    this.cgLayer = refs.cgLayer;
    this.weatherLayer = refs.weatherLayer;
    this.stage = refs.stage;
    this.animations = animations;
    this.currentBg = null;
    this.chars = new Map();
    this.cg = null;
    this.weather = "none";
  }

  setBackground(id, { instant = false } = {}) {
    if (!id) return;
    if (this.currentBg === id && !instant) return;
    this.currentBg = id;
    const prev = this.bg.style.backgroundImage;
    if (!prev || instant) {
      this.bg.style.backgroundImage = `${backgroundURL(id)}`;
      this.bg.classList.toggle("swap", !instant && this.animations);
      setTimeout(() => this.bg.classList.remove("swap"), 760);
      return;
    }
    // 双层替换以做交叉淡入
    const img = new Image();
    img.onload = () => {
      this.bg.style.backgroundImage = `${backgroundURL(id)}`;
      this.bg.classList.toggle("swap", this.animations);
      setTimeout(() => this.bg.classList.remove("swap"), 760);
    };
    img.src = backgroundData(id);
  }

  setWeather(type = "none") {
    this.weather = type;
    this.weatherLayer.className = "layer";
    this.weatherLayer.innerHTML = "";
    if (type === "none") return;
    this.weatherLayer.classList.add("on", `weather-${type}`);
    if (type === "rain") {
      this.weatherLayer.innerHTML = `<div class="rain-layer"></div><div class="rain-layer rain-back"></div>`;
    } else if (type === "ash") {
      this.weatherLayer.innerHTML = `<div class="ash-layer"></div>`;
    } else if (type === "snow") {
      this.weatherLayer.innerHTML = `<div class="snow-layer"></div>`;
    }
  }

  async showCharacter(charId, expression = "neutral", pos = "center", opts = {}) {
    if (!CHARACTERS[charId]) return;
    let el = this.chars.get(charId);
    const finalPos = POS.includes(pos) ? pos : "center";
    if (!el) {
      el = document.createElement("div");
      el.className = `char-sprite pos-${finalPos}`;
      el.dataset.who = charId;
      this.charLayer.appendChild(el);
      this.chars.set(charId, el);
    } else {
      el.className = `char-sprite pos-${finalPos} shown`;
    }
    const img = document.createElement("img");
    img.className = "portrait-img";
    img.src = portraitSrc(charId, expression) || "";
    img.alt = `${charId} ${expression}`;
    img.draggable = false;
    img.loading = "eager";
    img.decoding = "async";
    img.setAttribute("fetchpriority", "high");
    el.replaceChildren(img);
    el.dataset.ex = expression;
    el.classList.toggle("dimmed", !!opts.dim);
    await decodeImage(img);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => el.classList.add("shown"));
    });
  }

  async setExpression(charId, expression) {
    const el = this.chars.get(charId);
    if (!el || el.dataset.ex === expression) return;
    const img = document.createElement("img");
    img.className = "portrait-img";
    img.src = portraitSrc(charId, expression) || "";
    img.alt = `${charId} ${expression}`;
    img.draggable = false;
    img.loading = "eager";
    img.decoding = "async";
    el.replaceChildren(img);
    el.dataset.ex = expression;
    await decodeImage(img);
    el.classList.remove("shown");
    requestAnimationFrame(() => el.classList.add("shown"));
  }

  /** 进入场景前把本场会用到的立绘 / 背景 / CG 全部解码好 */
  async preloadScene(scene = {}) {
    const urls = new Set();
    if (scene.bg) urls.add(backgroundSrc(scene.bg));
    if (scene.cg) urls.add(cgSrc(scene.cg));
    for (const line of scene.lines || []) {
      if (line.t === "show" || line.t === "ex" || line.t === "say") {
        if (line.who && line.ex) urls.add(portraitSrc(line.who, line.ex));
      }
      if (line.t === "cg" && line.id) urls.add(cgSrc(line.id));
    }
    await Promise.all(Array.from(urls).filter(Boolean).map((u) => loadImage(u)));
  }

  hideCharacter(charId) {
    const el = this.chars.get(charId);
    if (!el) return;
    el.classList.remove("shown");
    setTimeout(() => {
      if (!el.classList.contains("shown")) {
        el.remove();
        this.chars.delete(charId);
      }
    }, 360);
  }

  hideAllCharacters() {
    for (const id of Array.from(this.chars.keys())) this.hideCharacter(id);
  }

  focusSpeaker(charId) {
    for (const [id, el] of this.chars) {
      el.classList.toggle("dimmed", !!charId && id !== charId);
    }
  }

  async showCG(id) {
    const src = cgSrc(id);
    if (src) await loadImage(src);
    const html = cgHTML(id);
    if (!html) return false;
    this.cgLayer.innerHTML = html;
    this.cg = id;
    await decodeImage(this.cgLayer.querySelector(".cg-art"));
    return true;
  }

  hideCG() {
    if (!this.cg) return;
    const frame = this.cgLayer.querySelector(".cg-frame");
    if (frame) {
      frame.style.transition = "opacity .4s";
      frame.style.opacity = "0";
    }
    setTimeout(() => { this.cgLayer.innerHTML = ""; }, 400);
    this.cg = null;
  }

  fx(name) {
    if (!this.animations && name !== "flash") return;
    if (name === "shake") {
      this.stage.classList.add("shake");
      setTimeout(() => this.stage.classList.remove("shake"), 600);
    } else if (name === "flash") {
      const d = document.createElement("div");
      d.className = "flash-el";
      this.stage.appendChild(d);
      setTimeout(() => d.remove(), 700);
    } else if (name === "glitch") {
      const d = document.createElement("div");
      d.className = "glitch-el";
      this.stage.appendChild(d);
      setTimeout(() => d.remove(), 1600);
    } else if (name === "bloom") {
      const d = document.createElement("div");
      d.className = "bloom-el";
      this.stage.appendChild(d);
      setTimeout(() => d.remove(), 1400);
    } else if (name === "fire") {
      const d = document.createElement("div");
      d.className = "fire-el";
      this.stage.appendChild(d);
      setTimeout(() => d.remove(), 2000);
    } else if (name === "freeze") {
      const d = document.createElement("div");
      d.className = "freeze-el";
      this.stage.appendChild(d);
      setTimeout(() => d.remove(), 1600);
    } else if (name === "dark") {
      const d = document.createElement("div");
      d.className = "dark-el";
      this.stage.appendChild(d);
    } else if (name === "undark") {
      const d = this.stage.querySelector(".dark-el");
      if (d) d.remove();
    }
  }

  titleCard(main, sub = "", no = "") {
    return new Promise((resolve) => {
      const card = document.createElement("div");
      card.className = "title-card";
      card.innerHTML = `
        ${no ? `<div class="tc-no">${no}</div>` : ""}
        <div class="tc-main">${main}</div>
        ${sub ? `<div class="tc-sub">${sub}</div>` : ""}
        <div class="tc-line"></div>`;
      document.getElementById("app").appendChild(card);
      const hold = 2100;
      setTimeout(() => {
        card.classList.add("out");
        setTimeout(() => { card.remove(); resolve(); }, 620);
      }, hold);
    });
  }

  clearStage() {
    document.querySelectorAll("#app > .title-card").forEach((el) => el.remove());
    document.querySelectorAll(".choice-layer").forEach((el) => el.remove());
    this.hideAllCharacters();
    this.hideCG();
    this.setWeather("none");
    this.charLayer.innerHTML = "";
    this.chars.clear();
  }
}

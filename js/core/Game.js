/**
 * Game.js — 游戏总装配与生命周期
 * 负责：状态 / 场景 / 对话 / 选择 / 探索 / 存档 / 音频 / UI 的接线，
 * 以及主菜单、章节选择、菜单浮层、结局结算与自动存档。
 */
import { EventManager } from "./EventManager.js";
import { StateManager } from "./StateManager.js";
import { ResourceManager } from "./ResourceManager.js";
import { SceneManager } from "./SceneManager.js";
import { StoryEngine } from "./StoryEngine.js";
import { Profile } from "./Profile.js";
import { backgroundData } from "../art/backgrounds.js";

import { AudioSystem } from "../systems/AudioSystem.js";
import { DialogueSystem } from "../systems/DialogueSystem.js";
import { ChoiceSystem } from "../systems/ChoiceSystem.js";
import { SaveSystem } from "../systems/SaveSystem.js";
import { MemorySystem } from "../systems/MemorySystem.js";
import { AffinitySystem } from "../systems/AffinitySystem.js";
import { MailSystem } from "../systems/MailSystem.js";
import { ExplorationSystem } from "../systems/ExplorationSystem.js";
import { AchievementSystem } from "../systems/AchievementSystem.js";

import { DialogueUI } from "../ui/DialogueUI.js";
import { ChoiceUI } from "../ui/ChoiceUI.js";
import { MainMenu } from "../ui/MainMenu.js";
import { SaveLoadUI } from "../ui/SaveLoadUI.js";
import { SettingsUI } from "../ui/SettingsUI.js";
import { GalleryUI, EndingGallery } from "../ui/GalleryUI.js";
import { TerminalUI } from "../ui/TerminalUI.js";
import { openScreen, confirmDialog, toast } from "../ui/Overlay.js";

import { ALL_CHAPTERS, MAIN_CHAPTERS } from "../data/chapters/index.js";
import { GAME, CHAPTERS, CHAPTER_INDEX, DEFAULT_SETTINGS } from "../data/config.js";
import { CHARACTERS, CHAR_IDS, charName, charColor } from "../data/characters.js";
import { ENDINGS } from "../data/endings.js";
import { endingSrc } from "../art/artManifest.js";
import { pickEnding, e10Unlocked, endingGateInfo } from "../data/routes.js";
import { AFF_LABELS } from "../systems/AffinitySystem.js";
import { backgroundURL } from "../art/backgrounds.js";

const $ = (id) => document.getElementById(id);

export class Game {
  constructor() {
    this.events = new EventManager();
    this.state = new StateManager();
    this.saves = new SaveSystem();
    this.resources = new ResourceManager();
    this.profile = new Profile();
    this.settings = { ...DEFAULT_SETTINGS };
    this.booted = false;
    this.playing = false;
    this.paused = false;
    this.autosaveBusy = false;
    this.clockTimer = null;
    this.lastTick = 0;
    this.pendingEnd = null;
  }

  /* ── 启动 ─────────────────────────── */
  async boot() {
    const saved = await this.saves.loadProfile();
    this.profile = new Profile(saved || {});
    if (this.profile.settings) this.settings = { ...DEFAULT_SETTINGS, ...this.profile.settings };

    this.refs = {
      stage: $("stage"),
      bgLayer: $("bg-layer"),
      charLayer: $("char-layer"),
      cgLayer: $("cg-layer"),
      weatherLayer: $("weather-layer"),
      dialogue: $("dialogue"),
      nameplate: $("nameplate"),
      speaker: $("speaker"),
      text: $("dialogue-text"),
      indicator: $("next-indicator")
    };

    this.audio = new AudioSystem(this.settings);
    this.scene = new SceneManager(this.refs, { animations: this.settings.animations });
    this.dialogueUI = new DialogueUI(this.refs);
    this.dialogue = new DialogueSystem(this.dialogueUI, {
      settings: this.settings, profile: this.profile, events: this.events
    });
    this.dialogueUI.setFontSize(this.settings.fontSize);

    this.choiceUI = new ChoiceUI($("stage"), this.events);
    this.choice = new ChoiceSystem(this.choiceUI, { state: this.state, events: this.events });
    this.memory = new MemorySystem(this.state, this.profile, this.events);
    this.mail = new MailSystem(this.state, this.profile, this.events);
    this.achievements = new AchievementSystem(this.state, this.profile, this.events);
    this.affinity = new AffinitySystem(this.state, this.events);
    this.explore = new ExplorationSystem({ state: this.state, events: this.events, memory: this.memory });
    this.routes = { pick: pickEnding, e10Unlocked, gate: endingGateInfo };

    this.story = new StoryEngine({
      state: this.state,
      scene: this.scene,
      dialogue: this.dialogue,
      choice: this.choice,
      explore: this.explore,
      memory: this.memory,
      mail: this.mail,
      achievement: this.achievements,
      audio: this.audio,
      events: this.events,
      resources: this.resources,
      routes: this.routes,
      profile: this.profile,
      hooks: { autosave: () => this.autosave() }
    });
    this.story.registerAll(ALL_CHAPTERS);

    this.mainMenu = new MainMenu(this.events);
    this.saveLoadUI = new SaveLoadUI(this.saves, this.events);
    this.settingsUI = new SettingsUI(this.settings, {
      onChange: (k, v) => this.onSettingChange(k, v),
      onReset: () => this.resetSettings(),
      onClearAll: () => this.clearAll()
    });
    this.gallery = new GalleryUI({ profile: this.profile, achievements: this.achievements, events: this.events });
    this.endingGallery = new EndingGallery({ profile: this.profile, events: this.events });
    this.terminal = new TerminalUI({ mail: this.mail, events: this.events });

    this.bindEvents();
    this.bindHud();
    this.bindKeys();
    this.bindAudioUnlock();

    this.events.on("sfx", (id) => this.audio.sfx(id));
    this.events.on("fx", (name) => this.scene.fx(name));
    this.events.on("echo-collected", (echo) => toast("残响记录", `「${echo.title}」已记入图鉴`));
    this.events.on("achievement", (ach) => toast("成就解锁", ach.name || ach.title || ""));
    this.events.on("mail-new", (mail) => toast("新邮件", `${mail.from}：${mail.subject}`));
    this.events.on("chapter-change", (ch) => this.onChapterChange(ch));
    this.events.on("ending", (id) => this.onEnding(id));

    this.startClock();
    this.booted = true;
    this.showTitle();
  }

  /* ── 主菜单 ───────────────────────── */
  async showTitle() {
    this.playing = false;
    this.scene.clearStage();
    this.scene.setBackground("bg_rooftop_dusk", { instant: true });
    this.scene.setWeather("rain");
    this.dialogueUI.hide();
    this.paused = true;
    const records = await this.saves.list();
    const hasSave = Object.keys(records).length > 0;
    this.mainMenu.show({
      hasSave,
      echoes: (this.profile.echoes || []).length,
      endings: (this.profile.endings || []).length,
      version: GAME.version,
      onAction: (act) => this.onMenuAction(act)
    });
  }

  async onMenuAction(act) {
    this.audio.unlock();
    switch (act) {
      case "new": return this.newGame();
      case "continue": return this.loadSlot("auto");
      case "chapter": return this.openChapterSelect();
      case "load": return this.openLoad();
      case "gallery": return this.gallery.show("echo");
      case "endings": return this.endingGallery.show();
      case "achievements": return this.openAchievements();
      case "settings": return this.settingsUI.show();
      case "about": return this.openAbout();
      default: return null;
    }
  }

  async newGame() {
    const hasProgress = (this.profile.echoes || []).length > 0 || (this.profile.endings || []).length > 0;
    if (hasProgress) {
      const ok = await confirmDialog({
        title: "开始新游戏",
        text: "将从头开始序章。图鉴、成就与结局记录会保留。",
        ok: "开始"
      });
      if (!ok) return;
    }
    this.mainMenu.hide();
    this.beginStory();
    this.state.resetAll();
    this.dialogue.reset();
    this.scene.clearStage();
    this.paused = false;
    this.playing = true;
    this.state.playtime = 0;
    this.profile.unlockChapter("prologue");
    await this.saves.saveProfile(this.profile, true);
    this.story.startChapter("prologue");
  }

  beginStory() {
    this.mainMenu.hide();
    this.dialogueUI.show();
    this.refs.dialogue.classList.remove("hidden");
    $("hud").classList.add("on");
    this.paused = false;
    this.playing = true;
  }

  async openChapterSelect() {
    const unlocked = new Set(this.profile.chapters || ["prologue"]);
    const body = `<div class="grid cols-2">${CHAPTERS.map((c) => {
      const ok = unlocked.has(c.id);
      return `<button class="card ${ok ? "" : "locked"}" data-ch="${c.id}" ${ok ? "" : "disabled"}>
        <div class="card-kicker">${c.no}</div>
        <h4>${ok ? c.title : "未解锁"}</h4>
        <p>${ok ? c.en : "随剧情推进解锁"}</p>
      </button>`;
    }).join("")}</div>`;
    const screen = openScreen({ title: "章节选择", sub: "CHAPTER SELECT", body });
    screen.body.querySelectorAll("[data-ch]").forEach((b) => {
      b.addEventListener("click", async () => {
        const id = b.dataset.ch;
        const ok = await confirmDialog({ title: "跳转章节", text: "将从该章开头开始，当前未保存的进度会丢失。", ok: "开始" });
        if (!ok) return;
        screen.close();
        this.beginStory();
        this.state.resetAll();
        this.state.chapterId = id;
        this.profile.unlockChapter(id);
        this.paused = false;
        this.playing = true;
        this.story.startChapter(id);
      });
    });
  }

  openLoad() {
    this.saveLoadUI.show({
      mode: "load",
      onLoad: (slot) => this.loadSlot(slot)
    });
  }

  /* ── 存档 ─────────────────────────── */
  buildMeta() {
    const ch = CHAPTER_INDEX[this.state.chapterId];
    const entry = this.story.getScene(this.state.sceneId);
    return {
      chapterId: this.state.chapterId,
      chapterTitle: ch ? `${ch.no}　${ch.title}` : "",
      sceneTitle: entry && entry.scene && entry.scene.title ? entry.scene.title : "",
      bg: this.scene.currentBg,
      playtime: Math.floor(this.state.playtime),
      line: this.dialogue.current ? this.dialogue.current.text.slice(0, 30) : ""
    };
  }

  /** 生成 320×180 存档缩略图（背景 + 暗角 + 章节号），失败返回 null */
  async captureThumb() {
    try {
      const bgId = this.scene.currentBg || "bg_black";
      const img = new Image();
      img.src = backgroundData(bgId);
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
        setTimeout(rej, 1200);
      });
      const cv = document.createElement("canvas");
      cv.width = 320;
      cv.height = 180;
      const ctx = cv.getContext("2d");
      ctx.drawImage(img, 0, 0, 320, 180);
      const g = ctx.createLinearGradient(0, 90, 0, 180);
      g.addColorStop(0, "rgba(6,8,18,0)");
      g.addColorStop(1, "rgba(6,8,18,.86)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 320, 180);
      const ch = CHAPTER_INDEX[this.state.chapterId];
      ctx.fillStyle = "rgba(233,240,255,.92)";
      ctx.font = "600 15px system-ui, sans-serif";
      ctx.fillText(ch ? `${ch.no}　${ch.title}`.slice(0, 18) : "序章", 14, 158);
      return cv.toDataURL("image/jpeg", 0.72);
    } catch (e) {
      return null;
    }
  }

  async saveSlot(slot) {
    if (!this.playing) return;
    const meta = this.buildMeta();
    meta.thumb = await this.captureThumb();
    await this.saves.save(slot, { meta, data: this.state.snapshot() });
    this.profile.playtime = this.state.playtime;
    await this.saves.saveProfile(this.profile);
    if (slot !== "auto") toast("SAVE", `已保存到「${slot === "quick" ? "快速存档" : "存档 " + slot}」`);
  }

  async autosave() {
    if (!this.playing || this.autosaveBusy) return;
    this.autosaveBusy = true;
    try {
      const meta = this.buildMeta();
      meta.thumb = await this.captureThumb();
      await this.saves.save("auto", { meta, data: this.state.snapshot() });
      this.profile.unlockChapter(this.state.chapterId);
      await this.saves.saveProfile(this.profile);
    } finally {
      setTimeout(() => { this.autosaveBusy = false; }, 600);
    }
  }

  async loadSlot(slot) {
    const rec = await this.saves.load(slot);
    if (!rec) { toast("LOAD", "该存档位是空的"); return; }
    const migrated = this.saves.migrate(rec);
    this.mainMenu.hide();
    this.saveLoadUI.close();
    this.dialogue.reset();
    this.scene.clearStage();
    this.state.restore(migrated.data);
    this.beginStory();
    this.paused = false;
    this.playing = true;
    this.refs.dialogue.classList.remove("hidden");
    if (this.state.sceneId) {
      this.story.run(this.state.sceneId, 0);
    } else {
      this.story.startChapter(this.state.chapterId || "prologue");
    }
    toast("LOAD", "读取完成");
  }

  /* ── 菜单浮层 ─────────────────────── */
  openGameMenu() {
    if (!this.playing) return;
    this.dialogue.setAuto(false);
    this.dialogue.setSkip(false);
    this.syncHud();
    const body = `
      <div class="grid cols-2">
        <button class="card" data-m="resume"><div class="card-kicker">RESUME</div><h4>继续阅读</h4><p>回到当前场景</p></button>
        <button class="card" data-m="save"><div class="card-kicker">SAVE</div><h4>保存进度</h4><p>20 个手动存档位</p></button>
        <button class="card" data-m="load"><div class="card-kicker">LOAD</div><h4>读取进度</h4><p>读取已有存档</p></button>
        <button class="card" data-m="log"><div class="card-kicker">LOG</div><h4>对话历史</h4><p>回看最近 400 句</p></button>
        <button class="card" data-m="terminal"><div class="card-kicker">TERMINAL</div><h4>终端邮件</h4><p>${this.mail.unreadCount()} 封未读</p></button>
        <button class="card" data-m="relation"><div class="card-kicker">RELATION</div><h4>人物关系</h4><p>信任 / 理解 / 决心</p></button>
        <button class="card" data-m="record"><div class="card-kicker">RECORD</div><h4>任务记录</h4><p>残响 ${this.state.echoes.length} / 13</p></button>
        <button class="card" data-m="gallery"><div class="card-kicker">ARCHIVE</div><h4>回忆图鉴</h4><p>CG / 人物 / 结局</p></button>
        <button class="card" data-m="settings"><div class="card-kicker">SETTINGS</div><h4>设置</h4><p>音量 / 文字 / 效果</p></button>
        <button class="card" data-m="title"><div class="card-kicker">TITLE</div><h4>返回标题</h4><p>会先自动存档</p></button>
      </div>`;
    const screen = openScreen({ title: "菜单", sub: "PAUSE", body, onClose: () => this.resumeFromMenu() });
    screen.body.querySelectorAll("[data-m]").forEach((b) => {
      b.addEventListener("click", async () => {
        const act = b.dataset.m;
        if (act === "resume") return screen.close();
        if (act === "save") { screen.close(); this.saveLoadUI.show({ mode: "save", onSave: (id) => this.saveSlot(id) }); return; }
        if (act === "load") { screen.close(); this.openLoad(); return; }
        if (act === "log") return this.openLog();
        if (act === "terminal") { screen.close(); this.terminal.show(); return; }
        if (act === "relation") return this.openRelations();
        if (act === "record") return this.openRecord();
        if (act === "gallery") { screen.close(); this.gallery.show("echo"); return; }
        if (act === "settings") { screen.close(); this.settingsUI.show(); return; }
        if (act === "title") {
          await this.autosave();
          screen.close();
          this.playing = false;
          this.dialogueUI.hide();
          this.scene.clearStage();
          this.showTitle();
        }
      });
    });
  }

  resumeFromMenu() {
    if (this.playing) this.paused = false;
  }

  openLog() {
    const items = this.dialogue.getHistory().slice(-120).reverse();
    const body = `<div class="log-list">${items.map((h) => `
      <div class="log-item">
        <div class="log-name">${h.name || "——"}</div>
        <div class="log-text">${h.text}</div>
      </div>`).join("") || "<p class='faint'>还没有对话记录。</p>"}</div>`;
    openScreen({ title: "对话历史", sub: "LOG", body });
  }

  openRelations() {
    const body = `<div class="grid cols-2">${CHAR_IDS.map((id) => {
      const a = this.state.affinity[id] || {};
      const c = CHARACTERS[id];
      return `<div class="char-card">
        <div class="cc-head"><span class="cc-dot" style="background:${charColor(id)}"></span>
          <div><h4>${c.name}</h4><small>${c.role || ""}</small></div></div>
        <div class="cc-bars">
          ${Object.keys(AFF_LABELS).map((k) => {
            const v = a[k] || 0;
            const pct = Math.round(((v + 10) / 20) * 100);
            return `<div class="cc-bar"><span>${AFF_LABELS[k]}</span><i><b style="width:${pct}%"></b></i><em>${v > 0 ? "+" : ""}${v}</em></div>`;
          }).join("")}
        </div>
        <p class="cc-level">关系：${this.affinity.level(id)}</p>
      </div>`;
    }).join("")}</div>`;
    openScreen({ title: "人物关系", sub: "RELATIONSHIPS", body });
  }

  openRecord() {
    const v = this.state.vars;
    const vars = Object.entries(v).map(([k, val]) => `<div class="cc-bar"><span>${k}</span><i><b style="width:${val * 10}%"></b></i><em>${val}</em></div>`).join("");
    const choices = this.state.choiceLog.slice(-12).reverse().map((c) => `<li>${c.text}</li>`).join("");
    const body = `
      <h4 style="margin-bottom:12px">世界变量</h4>
      <div class="cc-bars">${vars}</div>
      <h4 style="margin:22px 0 12px">最近的选择</h4>
      <ul class="faint" style="font-size:13px;line-height:2">${choices || "<li>还没有做出选择。</li>"}</ul>
      <h4 style="margin:22px 0 12px">残响记录 ${this.state.echoes.length} / 13</h4>
      <p class="faint" style="font-size:12px">${this.state.echoes.join("、") || "尚未收集"}</p>
      <h4 style="margin:22px 0 12px">第十三页解锁条件</h4>
      <div class="cc-bars">${endingGateInfo(this.state).map((g) => `<div class="cc-bar"><span>${g.label}</span><i><b style="width:${g.ok ? 100 : 20}%"></b></i><em>${g.have}/${g.need}</em></div>`).join("")}</div>`;
    openScreen({ title: "任务记录", sub: "RECORD", body });
  }

  openAchievements() {
    const list = this.achievements.list();
    const body = `<p class="faint" style="font-size:11px;letter-spacing:.16em;margin-bottom:14px">
      已解锁 ${this.achievements.count()} / ${this.achievements.total()}</p>
      <div class="grid cols-2">${list.map((a) => `
        <div class="ach-item ${a.got ? "" : "locked"}">
          <div class="ach-k">${a.got ? "UNLOCKED" : "LOCKED"}</div>
          <h4>${a.got ? a.title : "???"}</h4>
          <p>${a.got ? a.desc : a.hint || "继续游玩以解锁。"}</p>
        </div>`).join("")}</div>`;
    openScreen({ title: "成就", sub: "ACHIEVEMENTS", body });
  }

  openAbout() {
    const body = `
      <div class="about">
        <h3>${GAME.titleCN}</h3>
        <p class="about-en">${GAME.titleEN}</p>
        <p>版本 ${GAME.version}　/　存档版本 ${GAME.saveVersion}</p>
        <p>一部原创科幻哲学视觉小说。全部人物、地名、组织、术语与剧情均为本作原创。</p>
        <h4>操作</h4>
        <p>点击画面 / 空格 / 回车：推进　·　A：自动　·　S：跳过　·　L：历史　·　Esc：菜单</p>
        <h4>技术</h4>
        <p>原生 HTML5 + CSS3 + ES Modules；美术为程序化 SVG；音频为 Web Audio 实时合成；存档使用 IndexedDB，不可用时回退 localStorage。</p>
        <h4>致谢</h4>
        <p>感谢你读到第十三页。</p>
      </div>`;
    openScreen({ title: "关于", sub: "ABOUT", body });
  }

  /* ── 事件接线 ─────────────────────── */
  bindEvents() {
    this.events.on("scene-enter", ({ chapterId, id }) => {
      const ch = CHAPTER_INDEX[chapterId];
      if (ch) $("hud-chapter").textContent = `${ch.no}　${ch.title}`;
      if (chapterId) this.profile.unlockChapter(chapterId);
      this.mail.sync();
      this.achievements.check();
    });
    this.events.on("state-changed", () => this.mail.sync());
  }

  bindHud() {
    $("btn-auto").addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      const on = !this.dialogue.auto;
      this.dialogue.setAuto(on);
      this.syncHud();
    });
    $("btn-skip").addEventListener("click", (e) => {
      e.stopPropagation();
      this.audio.unlock();
      const on = !this.dialogue.skip;
      this.dialogue.setSkip(on);
      this.syncHud();
    });
    $("btn-log").addEventListener("click", (e) => { e.stopPropagation(); this.openLog(); });
    $("btn-qsave").addEventListener("click", (e) => { e.stopPropagation(); this.saveSlot("quick"); });
    $("btn-menu").addEventListener("click", (e) => { e.stopPropagation(); this.openGameMenu(); });
    $("btn-history").addEventListener("click", (e) => { e.stopPropagation(); this.openLog(); });
    $("btn-auto2").addEventListener("click", (e) => {
      e.stopPropagation();
      this.dialogue.setAuto(!this.dialogue.auto);
      this.syncHud();
    });

    this.refs.stage.addEventListener("click", (e) => {
      if (e.target.closest("button") || e.target.closest(".screen") || e.target.closest(".explore")) return;
      if (!this.playing || this.paused) return;
      this.audio.unlock();
      if (this.choiceUI.el) return;
      this.dialogue.advance();
    });
  }

  syncHud() {
    $("btn-auto").classList.toggle("on", this.dialogue.auto);
    $("btn-skip").classList.toggle("on", this.dialogue.skip);
  }

  bindKeys() {
    window.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (document.querySelector(".screen") || document.querySelector(".explore") || document.querySelector(".choice-layer")) {
        if (e.key === "Escape") { const s = document.querySelector(".screen .screen-close"); if (s) s.click(); }
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (this.playing && !this.paused && !this.choiceUI.el) this.dialogue.advance();
      } else if (e.key === "a" || e.key === "A") {
        this.dialogue.setAuto(!this.dialogue.auto); this.syncHud();
      } else if (e.key === "s" || e.key === "S") {
        this.dialogue.setSkip(!this.dialogue.skip); this.syncHud();
      } else if (e.key === "l" || e.key === "L") {
        this.openLog();
      } else if (e.key === "Escape") {
        if (this.playing) this.openGameMenu();
      }
    });
  }

  bindAudioUnlock() {
    const unlock = () => { this.audio.unlock(); };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { this.audio.suspend(); this.paused = true; }
      else { this.audio.resume(); this.paused = !this.playing; }
    });
  }

  /* ── 设置 ─────────────────────────── */
  onSettingChange(key, value) {
    this.settings[key] = value;
    this.profile.settings = { ...this.settings };
    this.saves.saveProfile(this.profile);
    if (key === "bgm" || key === "sfx" || key === "amb") this.audio.applyVolumes();
    if (key === "fontSize") this.dialogueUI.setFontSize(value);
    if (key === "animations") this.scene.animations = !!value;
    if (key === "weatherFx" && !value) this.scene.setWeather("none");
  }

  resetSettings() {
    Object.assign(this.settings, DEFAULT_SETTINGS);
    this.profile.settings = { ...this.settings };
    this.audio.applyVolumes();
    this.dialogueUI.setFontSize(this.settings.fontSize);
    this.scene.animations = this.settings.animations;
    this.saves.saveProfile(this.profile);
  }

  async clearAll() {
    await this.saves.clearAll();
    this.profile = new Profile();
    this.state.resetAll();
    this.playing = false;
    this.showTitle();
  }

  /* ── 章节 / 结局 ───────────────────── */
  onChapterChange(ch) {
    if (!ch) return;
    this.profile.unlockChapter(ch.id);
    this.saves.saveProfile(this.profile);
    toast("CHAPTER", `${ch.title}`);
  }

  onEnding(id) {
    const e = ENDINGS[id];
    const isNew = this.profile.unlockEnding(id);
    this.profile.completed = true;
    this.saves.saveProfile(this.profile, true);
    this.achievements.check();
    this.dialogue.setAuto(false);
    this.dialogue.setSkip(false);
    this.syncHud();
    this.playing = false;

    const stats = `
      <div class="muted" style="margin:10px 0 18px">
        残响记录 ${this.state.echoes.length} / 13　·　游玩时间 ${this.fmtTime(this.state.playtime)}<br>
        真结局解锁条件：${e10Unlocked(this.state) ? "已满足" : "未满足"}
      </div>`;
    const body = `
      <div class="ending-card">
        ${endingSrc(id) ? `<img class="end-hero" src="${endingSrc(id)}" alt="" decoding="async">` : ""}
        <div class="e-no">${e ? e.no : ""}${isNew ? "　·　NEW" : ""}</div>
        <h2>${e ? e.title : id}</h2>
        <p class="about-en">${e ? e.en : ""}</p>
        <p>${e ? e.desc : ""}</p>
        ${stats}
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn primary" data-a="gallery">结局图鉴</button>
          <button class="btn" data-a="title">返回标题</button>
        </div>
      </div>`;
    const screen = openScreen({ title: "结局", sub: "ENDING", body });
    screen.body.querySelector('[data-a="gallery"]').addEventListener("click", () => { screen.close(); this.endingGallery.show(); });
    screen.body.querySelector('[data-a="title"]').addEventListener("click", () => { screen.close(); this.showTitle(); });
  }

  /* ── 计时 ─────────────────────────── */
  startClock() {
    this.lastTick = Date.now();
    clearInterval(this.clockTimer);
    this.clockTimer = setInterval(() => {
      const now = Date.now();
      const delta = (now - this.lastTick) / 1000;
      this.lastTick = now;
      if (this.playing && !this.paused && !document.hidden) {
        this.state.playtime += delta;
        this.profile.playtime = this.state.playtime;
      }
    }, 1000);
  }

  fmtTime(sec = 0) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return h > 0 ? `${h} 小时 ${m} 分` : `${m} 分钟`;
  }
}

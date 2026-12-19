/**
 * DialogueSystem.js — 逐字显示、自动播放、跳过、历史记录
 */
import { charName } from "../data/characters.js";

export class DialogueSystem {
  constructor(ui, { settings, profile, events }) {
    this.ui = ui;
    this.settings = settings;
    this.profile = profile;
    this.events = events;
    this.history = [];
    this.auto = false;
    this.skip = false;
    this.typing = false;
    this.pendingResolve = null;
    this.timer = null;
    this.autoTimer = null;
    this.current = null;
    this.skipTick = null;
  }

  get speed() { return Math.max(4, Number(this.settings.textSpeed) || 26); }

  /** 播放一句台词，返回 Promise（玩家点击/自动/跳过时 resolve） */
  say({ who = null, text = "", narration = false, instant = false }) {
    this.ui.show();
    const name = who ? charName(who) : "";
    this.ui.setSpeaker(name, { narration: narration || !who });
    this.ui.setText("");
    this.ui.indicator(false);
    this.current = { who, text, narration };
    this.history.push({ who, name, text, narration: narration || !who });
    if (this.history.length > 400) this.history.shift();
    this.events.emit("line", { who, text, name });

    const lineKey = `${who || "_"}:${text.slice(0, 40)}`;
    const alreadyRead = this.profile.isRead(lineKey);
    this.profile.markRead(lineKey);

    const shouldSkip = this.skip && (this.settings.skipUnread || alreadyRead);
    if (instant) {
      this.ui.setText(text);
      this.ui.indicator(true);
      return Promise.resolve();
    }
    if (shouldSkip) {
      this.ui.setText(text);
      this.ui.indicator(true);
      return new Promise((resolve) => {
        this.pendingResolve = resolve;
        clearTimeout(this.skipTick);
        this.skipTick = setTimeout(() => this.resolve(), 42);
      });
    }

    return new Promise((resolve) => {
      this.pendingResolve = resolve;
      this.typeText(text);
    });
  }

  typeText(text) {
    this.typing = true;
    let i = 0;
    const step = () => {
      if (!this.typing) return;
      i++;
      this.ui.setText(text.slice(0, i));
      if (i >= text.length) {
        this.finishTyping();
        return;
      }
      const ch = text[i - 1];
      const extra = "，。！？…—、；：".includes(ch) ? this.speed * 5 : 0;
      this.timer = setTimeout(step, this.speed + extra);
    };
    this.timer = setTimeout(step, this.speed);
  }

  finishTyping() {
    this.typing = false;
    clearTimeout(this.timer);
    if (this.current) this.ui.setText(this.current.text);
    this.ui.indicator(true);
    if (this.auto) {
      clearTimeout(this.autoTimer);
      this.autoTimer = setTimeout(() => this.resolve(), Math.max(400, Number(this.settings.autoDelay) || 1500));
    }
  }

  /** 点击 / 空格：先把文字打完，再推进 */
  advance() {
    if (this.typing) { this.finishTyping(); return; }
    this.resolve();
  }

  resolve() {
    clearTimeout(this.autoTimer);
    clearTimeout(this.skipTick);
    clearTimeout(this.timer);
    if (this.pendingResolve) {
      const r = this.pendingResolve;
      this.pendingResolve = null;
      this.ui.indicator(false);
      r();
    }
  }

  setAuto(on) {
    this.auto = !!on;
    if (this.auto && !this.typing && this.pendingResolve) {
      clearTimeout(this.autoTimer);
      this.autoTimer = setTimeout(() => this.resolve(), Math.max(400, Number(this.settings.autoDelay) || 1500));
    }
    this.events.emit("auto", this.auto);
  }

  setSkip(on) {
    this.skip = !!on;
    if (this.skip) {
      if (this.typing) this.finishTyping();
      clearTimeout(this.skipTick);
      this.skipTick = setTimeout(() => this.resolve(), 42);
    }
    this.events.emit("skip", this.skip);
  }

  getHistory() { return this.history; }

  reset() {
    clearTimeout(this.timer);
    clearTimeout(this.autoTimer);
    clearTimeout(this.skipTick);
    this.typing = false;
    this.pendingResolve = null;
    this.history = [];
    this.auto = false;
    this.skip = false;
    this.current = null;
  }
}

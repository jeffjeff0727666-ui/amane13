/**
 * SettingsUI.js — 设置面板
 */
import { openScreen, confirmDialog, toast } from "./Overlay.js";

export class SettingsUI {
  constructor(settings, { onChange, onReset, onClearAll }) {
    this.settings = settings;
    this.onChange = onChange;
    this.onReset = onReset;
    this.onClearAll = onClearAll;
    this.screen = null;
  }

  show() {
    const s = this.settings;
    const row = (label, sub, ctrl, value) => `
      <div class="setting-row">
        <div class="s-label">${label}<small>${sub}</small></div>
        <div class="s-ctrl">${ctrl}</div>
        <div class="s-value">${value}</div>
      </div>`;
    const range = (key, min, max, step) =>
      `<input type="range" data-key="${key}" min="${min}" max="${max}" step="${step}" value="${s[key]}">`;
    const toggle = (key) => `<button class="toggle ${s[key] ? "on" : ""}" data-toggle="${key}" aria-pressed="${!!s[key]}"></button>`;

    const body = `<div class="settings-list">
      ${row("音乐音量", "BGM", range("bgm", 0, 1, 0.05), Math.round(s.bgm * 100) + "%")}
      ${row("音效音量", "SFX", range("sfx", 0, 1, 0.05), Math.round(s.sfx * 100) + "%")}
      ${row("环境音音量", "AMBIENCE", range("amb", 0, 1, 0.05), Math.round(s.amb * 100) + "%")}
      ${row("文字速度", "文字逐字出现速度", range("textSpeed", 4, 60, 1), s.textSpeed + "ms")}
      ${row("自动播放间隔", "AUTO", range("autoDelay", 400, 4000, 100), (s.autoDelay / 1000).toFixed(1) + "s")}
      ${row("字体大小", "FONT SIZE", range("fontSize", 14, 26, 1), s.fontSize + "px")}
      ${row("动画效果", "转场 / 演出", toggle("animations"), s.animations ? "开" : "关")}
      ${row("天气效果", "雨 / 灰烬粒子", toggle("weatherFx"), s.weatherFx ? "开" : "关")}
      ${row("跳过未读", "SKIP 未读文本", toggle("skipUnread"), s.skipUnread ? "开" : "关")}
    </div>
    <div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="set-reset">恢复默认</button>
      <button class="btn ghost" id="set-clear">清除全部存档与记录</button>
    </div>
    <p class="faint" style="font-size:11px;margin-top:18px;line-height:1.9">
      提示：Safari / iOS 需要先点击画面才能播放声音。切换标签页时音频会自动暂停。
    </p>`;

    this.screen = openScreen({ title: "设置", sub: "SETTINGS", body });

    this.screen.body.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.dataset.key;
        this.settings[key] = Number(input.value);
        const valEl = input.closest(".setting-row").querySelector(".s-value");
        if (key === "textSpeed") valEl.textContent = input.value + "ms";
        else if (key === "autoDelay") valEl.textContent = (input.value / 1000).toFixed(1) + "s";
        else if (key === "fontSize") valEl.textContent = input.value + "px";
        else valEl.textContent = Math.round(input.value * 100) + "%";
        this.onChange(key, this.settings[key]);
      });
    });

    this.screen.body.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.toggle;
        this.settings[key] = !this.settings[key];
        btn.classList.toggle("on", this.settings[key]);
        btn.setAttribute("aria-pressed", String(this.settings[key]));
        btn.closest(".setting-row").querySelector(".s-value").textContent = this.settings[key] ? "开" : "关";
        this.onChange(key, this.settings[key]);
      });
    });

    this.screen.body.querySelector("#set-reset").addEventListener("click", () => {
      this.onReset();
      this.close();
      this.show();
      toast("SETTINGS", "已恢复默认设置");
    });

    this.screen.body.querySelector("#set-clear").addEventListener("click", async () => {
      const ok = await confirmDialog({
        title: "清除全部数据",
        text: "这会删除所有存档、已读记录、成就与结局记录，且无法恢复。确定继续吗？",
        ok: "全部清除"
      });
      if (ok) { await this.onClearAll(); this.close(); toast("SYSTEM", "全部数据已清除"); }
    });
  }

  close() { if (this.screen) { this.screen.close(); this.screen = null; } }
}

/**
 * SaveLoadUI.js — 存档 / 读档界面
 */
import { openScreen, confirmDialog } from "./Overlay.js";
import { backgroundURL } from "../art/backgrounds.js";
import { CHAPTER_INDEX } from "../data/config.js";

const SLOT_IDS = ["auto", "quick", ...Array.from({ length: 20 }, (_, i) => String(i + 1))];

function fmtTime(sec = 0) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

function fmtDate(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export class SaveLoadUI {
  constructor(saves, events) {
    this.saves = saves;
    this.events = events;
    this.screen = null;
  }

  slotLabel(id) {
    if (id === "auto") return "自动存档";
    if (id === "quick") return "快速存档";
    return `存档 ${String(id).padStart(2, "0")}`;
  }

  async show({ mode = "save", onSave, onLoad, onDelete }) {
    const records = await this.saves.list();
    const body = `<div class="slots" id="slot-grid"></div>
      <p class="faint" style="font-size:11px;margin-top:14px;line-height:1.9">
        ${mode === "save" ? "点击空位保存当前进度；点击已有记录将覆盖。" : "点击记录读取进度。"}
        自动存档不会覆盖手动存档。
      </p>`;
    this.screen = openScreen({
      title: mode === "save" ? "保存进度" : "读取进度",
      sub: mode === "save" ? "SAVE" : "LOAD",
      body
    });
    const grid = this.screen.body.querySelector("#slot-grid");
    SLOT_IDS.forEach((id) => {
      const rec = records[id];
      const meta = rec && rec.meta ? rec.meta : null;
      const chapter = meta && CHAPTER_INDEX[meta.chapterId] ? CHAPTER_INDEX[meta.chapterId] : null;
      const el = document.createElement("button");
      el.className = "slot" + (rec ? "" : " empty");
      const thumb = meta && meta.thumb ? `url("${meta.thumb}")` : (meta && meta.bg ? backgroundURL(meta.bg) : "none");
      el.innerHTML = `
        <div class="slot-thumb" style="background-image:${thumb}">
          <span class="slot-no">${this.slotLabel(id)}</span>
          ${rec ? `<span class="slot-del" title="删除">✕</span>` : ""}
        </div>
        <div class="slot-body">
          <div class="slot-ch">${rec ? `${chapter ? chapter.no + "　" + chapter.title : "进行中"}${meta && meta.sceneTitle ? " · " + meta.sceneTitle : ""}` : "空"}</div>
          <div class="slot-meta"><span>${rec ? fmtDate(rec.savedAt) : "—"}</span><span>${rec && meta ? fmtTime(meta.playtime) : ""}</span></div>
        </div>`;
      el.addEventListener("click", async (e) => {
        if (e.target.closest(".slot-del")) {
          e.stopPropagation();
          const ok = await confirmDialog({ title: "删除存档", text: `确定删除「${this.slotLabel(id)}」吗？`, ok: "删除" });
          if (!ok) return;
          await this.saves.remove(id);
          this.events.emit("sfx", "sfx_cancel");
          this.show({ mode, onSave, onLoad, onDelete });
          return;
        }
        if (mode === "save") {
          if (id === "auto") { this.events.emit("sfx", "sfx_cancel"); return; }
          if (rec) {
            const ok = await confirmDialog({ title: "覆盖存档", text: `「${this.slotLabel(id)}」已有记录，确定覆盖？`, ok: "覆盖" });
            if (!ok) return;
          }
          onSave && onSave(id);
          this.events.emit("sfx", "sfx_confirm");
          setTimeout(() => this.show({ mode, onSave, onLoad, onDelete }), 300);
        } else {
          if (!rec) return;
          this.events.emit("sfx", "sfx_confirm");
          this.close();
          onLoad && onLoad(id);
        }
      });
      grid.appendChild(el);
    });
    return this.screen;
  }

  close() {
    if (this.screen) { this.screen.close(); this.screen = null; }
  }
}

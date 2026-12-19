/**
 * DialogueUI.js — 对话框视图层（只负责渲染）
 */
export class DialogueUI {
  constructor(refs) {
    this.root = refs.dialogue;
    this.nameplate = refs.nameplate;
    this.speaker = refs.speaker;
    this.textEl = refs.text;
    this.indicatorEl = refs.indicator;
    this.fontSizeBase = 19;
  }

  show() { this.root.classList.remove("hidden"); }
  hide() { this.root.classList.add("hidden"); }

  setSpeaker(name, { narration = false } = {}) {
    if (!name) {
      this.nameplate.style.display = "none";
      return;
    }
    this.nameplate.style.display = "";
    this.nameplate.classList.toggle("narration", narration);
    this.speaker.textContent = name;
  }

  setText(text) { this.textEl.textContent = text; }

  append(text) { this.textEl.textContent += text; }

  indicator(on) { this.indicatorEl.classList.toggle("on", !!on); }

  setFontSize(px) {
    this.fontSizeBase = px;
    this.textEl.style.fontSize = px + "px";
  }

  shakeText() {
    this.textEl.classList.remove("shake");
    void this.textEl.offsetWidth;
    this.textEl.classList.add("shake");
  }
}

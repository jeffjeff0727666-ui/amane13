/**
 * TerminalUI.js — 虚拟终端（邮件）
 */
import { openScreen } from "./Overlay.js";

export class TerminalUI {
  constructor({ mail, events }) {
    this.mail = mail;
    this.events = events;
    this.screen = null;
    this.current = null;
  }

  show() {
    const list = this.mail.list();
    const body = `
      <div class="terminal">
        <div class="term-side scroll">
          <div class="term-side-head">INBOX / 雨见原市政终端</div>
          <div id="mail-rows"></div>
        </div>
        <div class="term-main scroll" id="mail-main">
          <div class="mail-view">
            <h3>收件箱</h3>
            <div class="mv-meta">${list.length} 封邮件 · 未读 ${this.mail.unreadCount()}</div>
            <p>选择左侧邮件查看内容。部分邮件会随剧情推进自动出现。</p>
          </div>
        </div>
      </div>`;
    this.screen = openScreen({ title: "终端", sub: "TERMINAL", body, className: "terminal-screen" });
    this.renderRows(list);
    if (list.length) this.open(list[Math.max(0, list.findIndex((m) => !this.mail.profile.mailRead.includes(m.id)))] || list[0]);
  }

  renderRows(list) {
    const root = this.screen.body.querySelector("#mail-rows");
    root.innerHTML = "";
    list.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = "mail-row" + (this.mail.profile.mailRead.includes(m.id) ? "" : " unread");
      btn.innerHTML = `<div class="m-from">${m.from}</div><div class="m-sub">${m.subject}</div><div class="m-time">${m.time}</div>`;
      btn.addEventListener("click", () => { this.events.emit("sfx", "sfx_click"); this.open(m); });
      root.appendChild(btn);
    });
  }

  open(mail) {
    const main = this.screen.body.querySelector("#mail-main");
    main.innerHTML = `<div class="mail-view">
      <h3>${mail.subject}</h3>
      <div class="mv-meta">FROM: ${mail.from}　/　${mail.time}</div>
      ${mail.body.split("\n").map((p) => p.trim() === "" ? "<p></p>" : `<p>${p}</p>`).join("")}
    </div>`;
    this.mail.markRead(mail.id);
    this.renderRows(this.mail.list());
    this.events.emit("sfx", "sfx_page");
  }

  close() { if (this.screen) this.screen.close(); }
}

/**
 * MailSystem.js — 虚拟终端邮件：解锁、已读、未读计数
 */
import { MAILS, MAIL_MAP } from "../data/mails.js";
import { safeEvaluate } from "../core/Condition.js";

export class MailSystem {
  constructor(state, profile, events) {
    this.state = state;
    this.profile = profile;
    this.events = events;
    if (!this.profile.mailRead) this.profile.mailRead = [];
    if (!this.profile.mailUnlocked) this.profile.mailUnlocked = [];
  }

  sync() {
    let changed = false;
    for (const mail of MAILS) {
      if (this.profile.mailUnlocked.includes(mail.id)) continue;
      const ok = !mail.cond || safeEvaluate(mail.cond, this.state, `mail:${mail.id}`);
      if (ok) {
        this.profile.mailUnlocked.push(mail.id);
        changed = true;
        this.events.emit("mail-new", mail);
      }
    }
    return changed;
  }

  unlock(id) {
    if (MAIL_MAP[id] && !this.profile.mailUnlocked.includes(id)) {
      this.profile.mailUnlocked.push(id);
      this.events.emit("mail-new", MAIL_MAP[id]);
    }
  }

  list() {
    return this.profile.mailUnlocked
      .map((id) => MAIL_MAP[id])
      .filter(Boolean)
      .sort((a, b) => (a.time < b.time ? -1 : 1));
  }

  unreadCount() {
    return this.list().filter((m) => !this.profile.mailRead.includes(m.id)).length;
  }

  markRead(id) {
    if (!this.profile.mailRead.includes(id)) {
      this.profile.mailRead.push(id);
      this.events.emit("mail-read", id);
    }
  }
}

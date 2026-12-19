/**
 * Profile.js — 跨周目档案（已读 / CG / 结局 / 成就 / 残响 / 章节解锁 / 设置）
 */
export class Profile {
  constructor(data = {}) {
    this.version = data.version || 1;
    this.read = data.read || {};
    this.endings = data.endings || [];
    this.achievements = data.achievements || [];
    this.echoes = data.echoes || [];
    this.cg = data.cg || [];
    this.mailRead = data.mailRead || [];
    this.mailUnlocked = data.mailUnlocked || [];
    this.chapters = data.chapters || ["prologue"];
    this.playtime = data.playtime || 0;
    this.completed = !!data.completed;
    this.settings = data.settings || null;
  }

  isRead(key) { return !!this.read[key]; }

  markRead(key) {
    if (!this.read[key]) {
      this.read[key] = 1;
      return true;
    }
    return false;
  }

  unlockCG(id) { if (id && !this.cg.includes(id)) this.cg.push(id); }

  unlockEnding(id) {
    if (!id) return false;
    if (this.endings.includes(id)) return false;
    this.endings.push(id);
    return true;
  }

  unlockChapter(id) {
    if (!id) return;
    if (!this.chapters.includes(id)) this.chapters.push(id);
  }

  toJSON() {
    return {
      version: this.version,
      read: this.read,
      endings: this.endings,
      achievements: this.achievements,
      echoes: this.echoes,
      cg: this.cg,
      mailRead: this.mailRead,
      mailUnlocked: this.mailUnlocked,
      chapters: this.chapters,
      playtime: this.playtime,
      completed: this.completed,
      settings: this.settings
    };
  }
}

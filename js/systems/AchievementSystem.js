/**
 * AchievementSystem.js — 成就检测与解锁
 */
import { ACHIEVEMENTS } from "../data/achievements.js";

export class AchievementSystem {
  constructor(state, profile, events) {
    this.state = state;
    this.profile = profile;
    this.events = events;
    if (!this.profile.achievements) this.profile.achievements = [];
  }

  check() {
    const unlocked = [];
    for (const ach of ACHIEVEMENTS) {
      if (this.profile.achievements.includes(ach.id)) continue;
      let ok = false;
      try { ok = !!ach.check(this.state, this.profile); } catch (e) { ok = false; }
      if (ok) {
        this.profile.achievements.push(ach.id);
        unlocked.push(ach);
        this.events.emit("achievement", ach);
      }
    }
    return unlocked;
  }

  list() {
    return ACHIEVEMENTS.map((a) => ({ ...a, got: this.profile.achievements.includes(a.id) }));
  }

  count() { return this.profile.achievements.length; }
  total() { return ACHIEVEMENTS.length; }
}

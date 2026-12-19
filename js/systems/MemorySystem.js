/**
 * MemorySystem.js — 残响记录收集、图鉴持久化
 */
import { ECHOES, ECHO_MAP, ECHO_TOTAL } from "../data/echoes.js";

export class MemorySystem {
  constructor(state, profile, events) {
    this.state = state;
    this.profile = profile;
    this.events = events;
  }

  collect(id) {
    const echo = ECHO_MAP[id];
    if (!echo) return false;
    const isNew = this.state.addEcho(id);
    if (isNew) {
      if (!this.profile.echoes.includes(id)) this.profile.echoes.push(id);
      this.events.emit("echo-collected", echo);
    }
    return isNew;
  }

  has(id) { return this.state.hasEcho(id); }

  count() { return this.state.echoCount(); }
  total() { return ECHO_TOTAL; }

  listAll() {
    return ECHOES.map((e) => ({ ...e, got: this.state.hasEcho(e.id) }));
  }

  unlockedEver() {
    return ECHOES.filter((e) => (this.profile.echoes || []).includes(e.id));
  }
}

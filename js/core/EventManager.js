/**
 * EventManager.js — 轻量事件总线
 */
export class EventManager {
  constructor() { this.map = new Map(); }

  on(type, fn) {
    if (!this.map.has(type)) this.map.set(type, new Set());
    this.map.get(type).add(fn);
    return () => this.off(type, fn);
  }

  once(type, fn) {
    const off = this.on(type, (payload) => { off(); fn(payload); });
    return off;
  }

  off(type, fn) {
    const set = this.map.get(type);
    if (set) set.delete(fn);
  }

  emit(type, payload) {
    const set = this.map.get(type);
    if (set) for (const fn of Array.from(set)) {
      try { fn(payload); } catch (err) { console.error("[EventManager]", type, err); }
    }
    const all = this.map.get("*");
    if (all) for (const fn of Array.from(all)) {
      try { fn({ type, payload }); } catch (err) { console.error("[EventManager]", err); }
    }
  }

  clear() { this.map.clear(); }
}

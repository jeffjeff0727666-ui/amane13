/**
 * AffinitySystem.js — 人物关系数值与阶段描述
 */
export const AFF_LABELS = {
  trust: "信任",
  understanding: "理解",
  determination: "决心"
};

export class AffinitySystem {
  constructor(state, events) {
    this.state = state;
    this.events = events;
  }

  add(charId, key, delta) {
    this.state.aff(charId, key, delta);
    this.events.emit("affinity", { charId, key, value: this.state.getAff(charId, key) });
  }

  get(charId, key) { return this.state.getAff(charId, key); }

  level(charId, key = "trust") {
    const v = this.get(charId, key);
    if (v >= 8) return "深刻";
    if (v >= 5) return "亲近";
    if (v >= 2) return "熟识";
    if (v >= 0) return "普通";
    return "紧张";
  }

  overview() {
    return Object.entries(this.state.affinity).map(([id, v]) => ({ id, ...v, level: this.level(id) }));
  }
}

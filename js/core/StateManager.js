/**
 * StateManager.js — 全局状态（唯一写入入口）
 * 所有变量修改都必须经过本模块的合法范围裁剪。
 */
import { VARS, AFFINITY_KEYS, clampVar, initialVars, initialAffinity, GAME } from "../data/config.js";
import { CHAR_IDS } from "../data/characters.js";

export class StateManager {
  constructor() {
    this.resetAll();
  }

  resetAll() {
    this.vars = initialVars();
    this.flags = {};
    this.echoes = [];
    this.affinity = initialAffinity(CHAR_IDS);
    this.chapterId = "prologue";
    this.sceneId = null;
    this.commandIndex = 0;
    this.playtime = 0;
    this.choiceLog = [];
    this.startedAt = Date.now();
    this.endingId = null;
    this.stats = { lines: 0, choices: 0 };
  }

  /* ── 核心变量 ───────────────────────── */
  get(key) { return this.vars[key]; }

  set(key, value) {
    if (!(key in VARS)) { console.warn("[State] 未知变量", key); return; }
    this.vars[key] = clampVar(key, Number(value) || 0);
  }

  add(key, delta) {
    if (!(key in VARS)) { console.warn("[State] 未知变量", key); return; }
    this.vars[key] = clampVar(key, this.vars[key] + Number(delta || 0));
  }

  /** 增量修改（剧情 set 的默认语义）：{ truth: +1, order: -1 } */
  apply(vars = {}) {
    for (const [k, v] of Object.entries(vars)) {
      const key = k.startsWith("+") ? k.slice(1) : k;
      if (typeof v === "string" && v.startsWith("=")) this.set(key, Number(v.slice(1)));
      else this.add(key, v);
    }
  }

  /** 绝对值写入（仅限引擎内部 / 调试），需要精确置值时使用 */
  applyAbs(vars = {}) {
    for (const [k, v] of Object.entries(vars)) this.set(k, v);
  }

  /* ── 标志 ───────────────────────────── */
  flag(name, value = true) { this.flags[name] = value; }
  hasFlag(name) { return !!this.flags[name]; }

  /* ── 残响记录 ───────────────────────── */
  addEcho(id) {
    if (!id) return false;
    if (this.echoes.includes(id)) return false;
    this.echoes.push(id);
    return true;
  }
  hasEcho(id) { return this.echoes.includes(id); }
  echoCount() { return this.echoes.length; }

  /* ── 人物关系 ───────────────────────── */
  aff(charId, key, delta) {
    if (!this.affinity[charId]) this.affinity[charId] = { trust: 0, understanding: 0, determination: 0 };
    if (!AFFINITY_KEYS.includes(key)) return;
    const next = (this.affinity[charId][key] || 0) + Number(delta || 0);
    this.affinity[charId][key] = Math.max(-10, Math.min(10, next));
  }

  applyAff(map = {}) {
    for (const [char, keys] of Object.entries(map)) {
      for (const [k, v] of Object.entries(keys)) this.aff(char, k, v);
    }
  }

  getAff(charId, key) {
    return this.affinity[charId] ? this.affinity[charId][key] || 0 : 0;
  }

  /* ── 选择记录 ───────────────────────── */
  logChoice(sceneId, text, effects) {
    this.choiceLog.push({ sceneId, text, effects, at: this.playtime });
    if (this.choiceLog.length > 300) this.choiceLog.shift();
    this.stats.choices++;
  }

  /* ── 序列化 ─────────────────────────── */
  snapshot() {
    return {
      version: GAME.saveVersion,
      vars: { ...this.vars },
      flags: { ...this.flags },
      echoes: [...this.echoes],
      affinity: JSON.parse(JSON.stringify(this.affinity)),
      chapterId: this.chapterId,
      sceneId: this.sceneId,
      commandIndex: this.commandIndex,
      playtime: this.playtime,
      choiceLog: this.choiceLog.slice(-60),
      startedAt: this.startedAt,
      stats: { ...this.stats },
      savedAt: Date.now()
    };
  }

  restore(data) {
    if (!data) return false;
    this.vars = { ...initialVars(), ...(data.vars || {}) };
    for (const k of Object.keys(VARS)) this.vars[k] = clampVar(k, this.vars[k]);
    this.flags = { ...(data.flags || {}) };
    this.echoes = Array.isArray(data.echoes) ? [...data.echoes] : [];
    this.affinity = { ...initialAffinity(CHAR_IDS), ...(data.affinity || {}) };
    this.chapterId = data.chapterId || "prologue";
    this.sceneId = data.sceneId || null;
    this.commandIndex = data.commandIndex || 0;
    this.playtime = data.playtime || 0;
    this.choiceLog = Array.isArray(data.choiceLog) ? data.choiceLog : [];
    this.startedAt = data.startedAt || Date.now();
    this.stats = data.stats || { lines: 0, choices: 0 };
    return true;
  }

  /** 用于结局判定的可读摘要 */
  summary() {
    return {
      ...this.vars,
      echoes: this.echoes.length,
      echoList: [...this.echoes],
      flags: { ...this.flags },
      aff: JSON.parse(JSON.stringify(this.affinity))
    };
  }
}

/**
 * SaveSystem.js — IndexedDB 存档（20 个手动位 + 自动 + 快速）与全局档案
 * 带版本号与迁移机制；IndexedDB 不可用时退回 localStorage。
 */
import { GAME } from "../data/config.js";

const DB_NAME = "amane13_db";
const DB_VERSION = 1;
const STORE_SAVES = "saves";
const STORE_PROFILE = "profile";
const LS_KEY = "amane13_backup";

export class SaveSystem {
  constructor() {
    this.db = null;
    this.useLS = false;
    this.profileCache = null;
    this.writeTimer = null;
  }

  async open() {
    if (this.db) return this.db;
    if (!("indexedDB" in window)) { this.useLS = true; return null; }
    return new Promise((resolve) => {
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch (e) { this.useLS = true; resolve(null); return; }
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_SAVES)) db.createObjectStore(STORE_SAVES);
        if (!db.objectStoreNames.contains(STORE_PROFILE)) db.createObjectStore(STORE_PROFILE);
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => { this.useLS = true; resolve(null); };
    });
  }

  tx(store, mode) {
    return this.db.transaction(store, mode).objectStore(store);
  }

  reqPromise(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  /* ── 存档 ───────────────────────────── */
  async save(slot, payload) {
    await this.open();
    const record = {
      id: slot,
      version: GAME.saveVersion,
      savedAt: Date.now(),
      meta: payload.meta,
      data: payload.data
    };
    if (this.db) {
      await this.reqPromise(this.tx(STORE_SAVES, "readwrite").put(record, slot));
    } else {
      const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      all.saves = all.saves || {};
      all.saves[slot] = record;
      localStorage.setItem(LS_KEY, JSON.stringify(all));
    }
    return record;
  }

  async load(slot) {
    await this.open();
    if (this.db) return this.reqPromise(this.tx(STORE_SAVES, "readonly").get(slot));
    const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
    return (all.saves || {})[slot] || null;
  }

  async list() {
    await this.open();
    if (this.db) {
      const keys = await this.reqPromise(this.tx(STORE_SAVES, "readonly").getAllKeys());
      const vals = await this.reqPromise(this.tx(STORE_SAVES, "readonly").getAll());
      const map = {};
      keys.forEach((k, i) => { map[k] = vals[i]; });
      return map;
    }
    const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
    return all.saves || {};
  }

  async remove(slot) {
    await this.open();
    if (this.db) return this.reqPromise(this.tx(STORE_SAVES, "readwrite").delete(slot));
    const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
    if (all.saves) delete all.saves[slot];
    localStorage.setItem(LS_KEY, JSON.stringify(all));
  }

  /* ── 全局档案 ───────────────────────── */
  async loadProfile() {
    await this.open();
    let profile = null;
    if (this.db) {
      profile = await this.reqPromise(this.tx(STORE_PROFILE, "readonly").get("main"));
    } else {
      const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      profile = all.profile || null;
    }
    if (!profile) {
      profile = {
        version: GAME.saveVersion,
        read: {},
        endings: [],
        achievements: [],
        echoes: [],
        cg: [],
        chapters: ["prologue"],
        playtime: 0,
        completed: false,
        settings: null
      };
    }
    this.profileCache = profile;
    return profile;
  }

  async saveProfile(profile, immediate = false) {
    this.profileCache = profile;
    if (!immediate) {
      clearTimeout(this.writeTimer);
      this.writeTimer = setTimeout(() => this.saveProfile(profile, true), 400);
      return;
    }
    await this.open();
    if (this.db) {
      await this.reqPromise(this.tx(STORE_PROFILE, "readwrite").put(profile, "main"));
    } else {
      const all = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      all.profile = profile;
      localStorage.setItem(LS_KEY, JSON.stringify(all));
    }
  }

  async clearAll() {
    await this.open();
    if (this.db) {
      await this.reqPromise(this.tx(STORE_SAVES, "readwrite").clear());
      await this.reqPromise(this.tx(STORE_PROFILE, "readwrite").clear());
    } else {
      localStorage.removeItem(LS_KEY);
    }
  }

  /** 版本迁移：旧版本存档补齐缺失字段 */
  migrate(record) {
    if (!record || !record.data) return record;
    if (record.version === GAME.saveVersion) return record;
    const data = record.data;
    if (!data.vars) data.vars = {};
    if (!data.flags) data.flags = {};
    if (!data.echoes) data.echoes = [];
    if (!data.affinity) data.affinity = {};
    record.version = GAME.saveVersion;
    return record;
  }
}

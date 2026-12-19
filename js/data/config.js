/**
 * config.js — 全局配置、变量定义、章节表
 * 命名空间：AMANE-13
 */

export const GAME = {
  id: "AMANE-13",
  titleCN: "雨境十三页",
  titleEN: "AMANE: THE THIRTEENTH PAGE",
  version: "1.0.0",
  saveVersion: 3,
  author: "AMANE-13 Project",
  tagline: "如果幸福可以被计算，人类还需要自由吗？"
};

/** 核心变量：初始值 / 合法范围 / 说明 */
export const VARS = {
  humanity:           { init: 5, min: 0, max: 10, label: "人性", desc: "你仍然把自己当作人的程度。" },
  freedom:            { init: 4, min: 0, max: 10, label: "自由", desc: "你为选择权付出的重量。" },
  order:              { init: 6, min: 0, max: 10, label: "秩序", desc: "你对稳定与安全的信赖。" },
  truth:              { init: 0, min: 0, max: 10, label: "真相", desc: "你愿意看见多少被删除的历史。" },
  aiRights:           { init: 3, min: 0, max: 10, label: "人工智能权利", desc: "你承认机器人格的程度。" },
  nagiTrust:          { init: 2, min: 0, max: 10, label: "凪的信任", desc: "白鷺凪愿意让你看见的部分。" },
  amatsuraAffinity:   { init: 2, min: 0, max: 10, label: "天泷亲和", desc: "你与天泷之间的理解程度。" }
};

export const AFFINITY_KEYS = ["trust", "understanding", "determination"];

export const CHAPTERS = [
  { id: "prologue", no: "序章", title: "世界醒来之前", en: "BEFORE THE WORLD WAKES", file: "prologue.js" },
  { id: "ch01", no: "第一章", title: "没有阴天的城市", en: "THE CITY WITHOUT CLOUDS", file: "ch01.js" },
  { id: "ch02", no: "第二章", title: "不存在的人", en: "THE PERSON WHO ISN'T", file: "ch02.js" },
  { id: "ch03", no: "第三章", title: "第七次日落", en: "THE SEVENTH SUNSET", file: "ch03.js" },
  { id: "ch04", no: "第四章", title: "被删除的历史", en: "DELETED HISTORY", file: "ch04.js" },
  { id: "ch05", no: "第五章", title: "不存在的战争", en: "THE WAR THAT NEVER WAS", file: "ch05.js" },
  { id: "ch06", no: "第六章", title: "记忆的价格", en: "THE PRICE OF MEMORY", file: "ch06.js" },
  { id: "ch07", no: "第七章", title: "机械也会做梦", en: "MACHINES DREAM TOO", file: "ch07.js" },
  { id: "ch08", no: "第八章", title: "最后的人类", en: "THE LAST HUMAN", file: "ch08.js" },
  { id: "ch09", no: "第九章", title: "自由的代价", en: "THE COST OF FREEDOM", file: "ch09.js" },
  { id: "ch10", no: "第十章", title: "第一段记忆", en: "THE FIRST MEMORY", file: "ch10.js" },
  { id: "ch11", no: "第十一章", title: "最后一次重置", en: "THE LAST RESET", file: "ch11.js" },
  { id: "ch12", no: "第十二章", title: "雨境十三页", en: "THE THIRTEENTH PAGE", file: "ch12.js" },
  { id: "finale", no: "终章", title: "明天由谁决定", en: "WHO DECIDES TOMORROW", file: "finale.js" }
];

export const CHAPTER_INDEX = Object.fromEntries(CHAPTERS.map((c, i) => [c.id, { ...c, index: i }]));

export const DEFAULT_SETTINGS = {
  bgm: 0.55,
  sfx: 0.7,
  amb: 0.45,
  textSpeed: 26,
  autoDelay: 1500,
  fontSize: 19,
  animations: true,
  particles: true,
  weatherFx: true,
  skipUnread: false
};

export function clampVar(key, value) {
  const def = VARS[key];
  if (!def) return value;
  return Math.max(def.min, Math.min(def.max, value));
}

export function initialVars() {
  const out = {};
  for (const k of Object.keys(VARS)) out[k] = VARS[k].init;
  return out;
}

export function initialAffinity(charIds) {
  const out = {};
  for (const id of charIds) out[id] = { trust: 0, understanding: 0, determination: 0 };
  return out;
}

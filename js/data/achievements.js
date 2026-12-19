/**
 * achievements.js — 成就定义
 * check(state, profile) 返回布尔值；不依赖随机数。
 */
const spotCount = (state) => Object.keys(state.flags).filter((k) => k.startsWith("spot_")).length;

export const ACHIEVEMENTS = [
  { id: "ach_start", name: "第一行字", desc: "翻开第一页。", icon: "Ⅰ", check: (s) => s.hasFlag("game_started") },
  { id: "ach_ch01", name: "没有阴天的城市", desc: "完成第一章。", icon: "雨", check: (s) => s.hasFlag("ch01_done") },
  { id: "ach_ch03", name: "第七次日落", desc: "完成第三章。", icon: "夕", check: (s) => s.hasFlag("ch03_done") },
  { id: "ach_ch06", name: "记忆的价格", desc: "完成第六章。", icon: "忆", check: (s) => s.hasFlag("ch06_done") },
  { id: "ach_ch09", name: "自由的代价", desc: "完成第九章。", icon: "焰", check: (s) => s.hasFlag("ch09_done") },
  { id: "ach_ch12", name: "雨境十三页", desc: "抵达第十二章。", icon: "頁", check: (s) => s.hasFlag("ch12_started") },
  { id: "ach_echo3", name: "残响收集者", desc: "收集 3 条残响记录。", icon: "◈", check: (s) => s.echoCount() >= 3 },
  { id: "ach_echo6", name: "裂缝中的耳朵", desc: "收集 6 条残响记录。", icon: "◈", check: (s) => s.echoCount() >= 6 },
  { id: "ach_echo10", name: "记得太多的人", desc: "收集 10 条残响记录。", icon: "◈", check: (s) => s.echoCount() >= 10 },
  { id: "ach_echo13", name: "完整的第十三页", desc: "收集全部 13 条残响记录。", icon: "✧", check: (s) => s.echoCount() >= 13 },
  { id: "ach_explore", name: "观察者", desc: "调查 15 个场景热点。", icon: "◎", check: (s) => spotCount(s) >= 15 },
  { id: "ach_nagi_high", name: "她愿意让你看见", desc: "凪的信任达到 8。", icon: "凪", check: (s) => s.get("nagiTrust") >= 8 },
  { id: "ach_ai_high", name: "机械之心", desc: "人工智能权利达到 8。", icon: "心", check: (s) => s.get("aiRights") >= 8 },
  { id: "ach_truth_high", name: "不留情面的真相", desc: "真值达到 9。", icon: "真", check: (s) => s.get("truth") >= 9 },
  { id: "ach_choice10", name: "犹豫的人", desc: "做出 10 次选择。", icon: "⇄", check: (s) => s.stats.choices >= 10 },
  { id: "ach_end1", name: "一个结局", desc: "抵达任意一个结局。", icon: "终", check: (s, p) => (p.endings || []).length >= 1 },
  { id: "ach_end5", name: "分岔的命运", desc: "抵达 5 个不同结局。", icon: "终", check: (s, p) => (p.endings || []).length >= 5 },
  { id: "ach_end10", name: "所有可能的明天", desc: "抵达全部 10 个结局。", icon: "✵", check: (s, p) => (p.endings || []).length >= 10 },
  { id: "ach_allside", name: "旁听者", desc: "完成全部 8 条支线。", icon: "支", check: (s) => ["ss_nagi", "ss_memory", "ss_heart", "ss_ash", "ss_archive", "ss_daylight", "ss_family", "ss_dream"].every((f) => s.hasFlag(f)) },
  { id: "ach_true", name: "第十三页的署名", desc: "抵达隐藏结局「雨境十三页」。", icon: "✎", check: (s, p) => (p.endings || []).includes("E10") }
];

export const ACH_MAP = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));

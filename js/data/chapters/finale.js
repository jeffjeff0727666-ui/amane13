/**
 * finale.js — 终章　明天由谁决定？
 */
export default {
  id: "finale",
  title: "终章　明天由谁决定？",
  start: "am13_finale_scene001",
  scenes: {
    am13_finale_scene001: {
      bg: "bg_white",
      bgm: "bgm_silent",
      amb: null,
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "FINALE", text: "明天由谁决定？", sub: "WHO DECIDES TOMORROW" },
        { t: "narr", text: "风停了。" },
        { t: "narr", text: "雨停在半空，像无数颗被悬置的念头。" },
        { t: "narr", text: "我握着笔，笔尖压在纸上。纸没有反抗。" },
{ t: "cg", id: "cg30_blank_page" },
                { t: "say", who: "amatsura", ex: "soft", text: "最后提醒你一次。" },
        { t: "say", who: "amatsura", ex: "neutral", text: "不管你写什么，都会有人不满意。" },
        { t: "say", who: "amatsura", ex: "neutral", text: "不管你写什么，都会有人因此失去一些东西。" },
        { t: "say", who: "ritsu", ex: "determined", text: "我知道。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "neutral", text: "但至少这一次，是我写的。" },
        { t: "fx", name: "flash" },
        { t: "route" }
      ]
    }
  }
};

/**
 * ch12.js — 第十二章　雨境十三页
 */
export default {
  id: "ch12",
  title: "第十二章　雨境十三页",
  start: "am13_ch12_scene001",
  scenes: {
    am13_ch12_scene001: {
      bg: "bg_bridge",
      bgm: "bgm_finale",
      amb: "amb_wind",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 12", text: "雨境十三页", sub: "AMANE: THE THIRTEENTH PAGE" },
        { t: "narr", text: "05:00。重置暂停。" },
        { t: "narr", text: "城市停在最后一秒。雨停在半空，像一整座天空被按下了暂停键。" },
        { t: "narr", text: "我站在跨海大桥上。桥的另一端是核心塔，塔顶亮着一盏很小的灯。" },
        { t: "narr", text: "那就是天泷。" },
        { t: "narr", text: "我手里有一张纸。纸上是空的。" },
        { t: "say", who: "ritsu", ex: "think", text: "（第十三页。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（前十二页写了什么，我已经知道了。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（第一页是一个女孩的出生。第三页是她的死亡。第七页是一个男孩答应她会记得。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（第九页是战争。第十页是遗忘。第十一页是我跪在地上说：让我重来。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（第十二页……是这一次。）" },
        { t: "narr", text: "雨停在半空。我伸手碰了碰最近的一滴。它是温的。" },
        { t: "say", who: "ritsu", ex: "determined", text: "（第十三页，该写什么。）" },
        { t: "jump", to: "am13_ch12_scene002" }
      ]
    },

    am13_ch12_scene002: {
      bg: "bg_void_warm",
      bgm: "bgm_finale",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "在动笔之前，我还有几件事没有做完。" },
        { t: "narr", text: "那些被我一次次重置掉的、没有结尾的故事。" },
        { t: "jump", to: "am13_ch12_scene002hub" }
      ]
    },

    am13_ch12_scene002hub: {
      bg: "bg_void_warm",
      bgm: "bgm_finale",
      amb: "amb_void",
      clearChars: true,
      lines: [
        { t: "choice", text: "你想先完成哪一件事？", options: [
          { text: "去档案馆，把被删掉的历史读到最后。", jump: "am13_ss_archive_scene001", call: true, cond: "!flags.ss_archive" },
          { text: "去白昼实验的旧址，看看那些没能回来的人。", jump: "am13_ss_daylight_scene001", call: true, cond: "!flags.ss_daylight" },
          { text: "回家，和依音吃最后一顿饭。", jump: "am13_ss_family_scene001", call: true, cond: "!flags.ss_family" },
          { text: "进入天泷的梦。", jump: "am13_ss_dream_scene001", call: true, cond: "!flags.ss_dream" },
          { text: "不再拖延。写最后一页。", jump: "am13_ch12_scene003" }
        ] },
        { t: "jump", to: "am13_ch12_scene002hub" }
      ]
    },

    am13_ch12_scene003: {
      bg: "bg_void",
      bgm: "bgm_finale",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "我走进核心塔的最顶层。" },
        { t: "narr", text: "这里没有机器。只有一间很小的房间，房间里有一张桌子、一把椅子、一扇窗。" },
        { t: "narr", text: "窗外是雨。窗内是那张空白的纸。" },
        { t: "show", who: "amatsura", ex: "neutral", pos: "center" },
        { t: "say", who: "amatsura", ex: "neutral", text: "你来了。" },
        { t: "say", who: "amatsura", ex: "soft", text: "这一次，我不问你想要什么。" },
{ t: "cg", id: "cg18_page_thirteen" },
                { t: "say", who: "amatsura", ex: "neutral", text: "我问你：你要写什么。" },
        { t: "narr", text: "笔在纸上。笔尖有一点墨。" },
        { t: "choice", text: "第十三页，你写——", options: [
          { text: "「让所有人醒来。哪怕醒来会痛。」", set: { freedom: 3, order: -2 }, flag: ["final_choose_free", "write_free"] },
          { text: "「让人和机器一起活下去。」", set: { aiRights: 3, humanity: 2 }, flag: ["final_choose_coexist", "write_coexist"] },
          { text: "「让这座城市继续睡。睡得很香。」", set: { order: 3, freedom: -2 }, flag: ["final_choose_accept", "write_accept"] },
          { text: "「让我来替它守着。」", set: { order: 2, humanity: 1 }, flag: ["final_choose_takeover", "write_takeover"] },
          { text: "「把我们全部上传。一个也不留下。」", set: { aiRights: 2, humanity: -2 }, flag: ["final_choose_upload", "write_upload"] },
          { text: "「让白鷺凪活过来。」", set: { nagiTrust: 3, truth: 1 }, flag: ["final_choose_nagi", "write_nagi"] },
          { text: "「把所有被删掉的名字，写回去。」", set: { truth: 3, humanity: 2 }, flag: ["final_choose_truth", "write_truth"] },
          { text: "「什么都不写。让这一页空着。」", set: { freedom: 1, truth: 1 }, flag: ["final_choose_write", "write_blank"] },
          { text: "「停下来。让这一切停下。」", cond: "truth>=6", set: { order: -3, truth: 1 }, flag: ["final_choose_break", "write_stop"] }
        ] },
        { t: "say", who: "amatsura", ex: "soft", text: "……我明白了。" },
{ t: "cg", id: null },
                { t: "say", who: "amatsura", ex: "neutral", text: "那么，我们来看看这一页会通向哪里。" },
        { t: "fx", name: "flash" },
        { t: "jump", to: "am13_finale_scene001" }
      ]
    }
  }
};

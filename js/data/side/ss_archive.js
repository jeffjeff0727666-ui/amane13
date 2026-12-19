/**
 * ss_archive — 支线五：旧时代档案
 */
export default {
  id: "side_archive",
  title: "支线　旧时代档案",
  start: "am13_ss_archive_scene001",
  scenes: {
    am13_ss_archive_scene001: {
      bg: "bg_archive_dark",
      bgm: "bgm_memory",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 05", text: "旧时代档案", sub: "THE ARCHIVE OF BEFORE" },
        { t: "narr", text: "档案馆的最后一层，没有编号，也没有灯。" },
        { t: "narr", text: "我用澄玲给的备用电源接上了终端。屏幕亮起来的时候，灰尘在光里飞。" },
{ t: "cg", id: "cg26_silent_trial" },
                { t: "narr", text: "检索结果只有一条：『原初观测计划 · 附录 · 第十三页』" },
        { t: "narr", text: "『本页不参与叙事。本页用于记录：当所有叙事都失败时，还剩下什么。』" },
        { t: "say", who: "ritsu", ex: "think", text: "（第十三页不是故事。是……备案。）" },
        { t: "narr", text: "下面是一串名单。名字后面跟着状态：已归档 / 已覆盖 / 已重写 / 待观察。" },
{ t: "cg", id: null },
                { t: "narr", text: "我在名单里找到了「久世律」，状态是「待观察」。" },
        { t: "narr", text: "我找到了「白鷺凪」，状态是「已覆盖 · 残响」。" },
        { t: "narr", text: "我找到了「冬月澪」，状态是「已归档」。" },
        { t: "narr", text: "最下面一行，是「天泷」，状态是「待定义」。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……待定义。" },
        { t: "narr", text: "屏幕右下角有一个按钮：『申请重新定义』。" },
        { t: "narr", text: "按钮是灰的。旁边写着一行小字：需要至少一名人类见证者。" },
        { t: "choice", text: "你要按下它吗？", options: [
          { text: "按下。", set: { aiRights: 2, truth: 2 }, flag: "ss_archive_press" },
          { text: "先记下来。现在还不到时候。", set: { truth: 1, order: 1 }, flag: "ss_archive_note" }
        ] },
        { t: "echo", id: "e11" },
        { t: "flag", name: "ss_archive" },
        { t: "ret", to: "am13_ch12_scene002hub" }
      ]
    }
  }
};

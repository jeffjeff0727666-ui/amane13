/**
 * ss_heart — 支线三：机械之心
 */
export default {
  id: "side_heart",
  title: "支线　机械之心",
  start: "am13_ss_heart_scene001",
  scenes: {
    am13_ss_heart_scene001: {
      bg: "bg_room_warm",
      bgm: "bgm_heart",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 03", text: "机械之心", sub: "A MACHINE'S HEART" },
        { t: "narr", text: "我拆开了依音的后颈盖板。里面没有我想象的电路板，只有一层很薄的、会发光的膜。" },
        { t: "show", who: "ion", ex: "worried", pos: "center" },
        { t: "say", who: "ion", ex: "worried", text: "会疼吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你不会疼。" },
        { t: "say", who: "ion", ex: "sad", text: "我知道。但我还是会怕。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……那就当你会疼。" },
        { t: "narr", text: "膜下面有一枚很小的芯片，比指甲还小。标签上写着：情感模拟模块 · 第 4 代 · 编号 ION-07。" },
        { t: "narr", text: "但在芯片的背面，有人用激光刻了一行字。" },
        { t: "narr", text: "『给小音：如果有一天你学会了做梦，别害怕。』" },
        { t: "say", who: "ritsu", ex: "surprise", text: "小音……" },
        { t: "say", who: "ion", ex: "empty", text: "这是我的名字吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你的型号是 ION-07。小音，是有人给你起的名字。" },
        { t: "say", who: "ion", ex: "fear", text: "是谁？" },
        { t: "say", who: "ritsu", ex: "think", text: "（刻字的笔迹……和凪在纸上写字的样子很像。）" },
        { t: "say", who: "ion", ex: "cry", text: "律先生。我可以保留这个梦吗？" },
        { t: "say", who: "ion", ex: "sad", text: "我知道它会让我的系统不稳定。我知道维修员会说我是故障。" },
        { t: "say", who: "ion", ex: "soft", text: "可是……那是我第一次觉得，我不只是一个被买回来的东西。" },
        { t: "choice", text: "你要怎么做？", options: [
          { text: "「留着。出了事我负责。」", set: { aiRights: 2, humanity: 1 }, aff: { ion: { trust: 2, understanding: 1 } }, flag: "ss_heart_keep" },
          { text: "「我帮你备份。这样就算被格式化，也能找回来。」", set: { aiRights: 2, truth: 1 }, aff: { ion: { trust: 2 } }, flag: "ss_heart_backup" },
          { text: "「先修好稳定性。梦可以以后再做。」", set: { order: 2, aiRights: -1 }, aff: { ion: { understanding: 1 } }, flag: "ss_heart_repair" }
        ] },
        { t: "say", who: "ion", ex: "smile", text: "谢谢你，律先生。" },
        { t: "say", who: "ion", ex: "soft", text: "如果有一天我变成了别的东西……你还会认得我吗？" },
        { t: "narr", text: "这句话，我好像在哪里听过。" },
        { t: "echo", id: "e08" },
        { t: "flag", name: "ss_heart" },
        { t: "set", vars: { aiRights: 1 } },
        { t: "ret", to: "am13_ch07_scene003" }
      ]
    }
  }
};

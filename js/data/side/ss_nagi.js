/**
 * ss_nagi — 支线一：凪的过去
 */
export default {
  id: "side_nagi",
  title: "支线　凪的过去",
  start: "am13_ss_nagi_scene001",
  scenes: {
    am13_ss_nagi_scene001: {
      bg: "bg_sea_night",
      bgm: "bgm_nagi",
      amb: "amb_sea",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 01", text: "凪的过去", sub: "NAGI, BEFORE" },
        { t: "narr", text: "她带我来的地方，是海边的一座废弃观测站。" },
        { t: "narr", text: "这里的海是数据做的，但浪的声音是真的。天泷说，声音是从旧世界的录音里一帧一帧补回来的。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "我小时候在这里住过。" },
{ t: "cg", id: "cg12_nagi_end" },
                { t: "say", who: "ritsu", ex: "surprise", text: "小时候？你不是……" },
        { t: "say", who: "nagi", ex: "smile", text: "在被上传之前，我是个人。" },
        { t: "say", who: "nagi", ex: "neutral", text: "我妈妈是观测员。她每天记录潮汐、风向、盐度。她说海是最诚实的东西，因为它不会假装。" },
        { t: "say", who: "nagi", ex: "sad", text: "后来她死了。再后来，我也死了。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "worried", text: "凪……" },
        { t: "say", who: "nagi", ex: "soft", text: "没关系。我已经讲了很多次了。第一次讲的时候我哭了三个小时，第十二次我只用了一分钟。" },
        { t: "say", who: "nagi", ex: "empty", text: "人好像是可以习惯悲伤的。" },
        { t: "narr", text: "她蹲下来，用手指在湿沙上画了一条线。" },
        { t: "say", who: "nagi", ex: "neutral", text: "这是我妈妈最后站的位置。" },
        { t: "say", who: "nagi", ex: "soft", text: "她说，如果有一天我找不到路了，就回到这里，往海的方向走。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "往海的方向走，会掉下去。" },
        { t: "say", who: "nagi", ex: "smile", text: "嗯。她大概是想说：那就掉下去吧。" },
        { t: "choice", text: "你要说什么？", options: [
          { text: "「那我陪你一起掉下去。」", set: { nagiTrust: 2 }, aff: { nagi: { trust: 2, understanding: 1 } }, flag: "ss_nagi_promise" },
          { text: "「你妈妈不是这个意思。」", set: { truth: 1 }, aff: { nagi: { understanding: 1 } }, flag: "ss_nagi_truth" },
          { text: "什么都不说，坐下来陪她看海。", set: { nagiTrust: 1, humanity: 1 }, aff: { nagi: { trust: 1, understanding: 2 } }, flag: "ss_nagi_silent" }
        ] },
        { t: "narr", text: "我们在观测站坐到天亮。她靠在我肩上，睡着了，或者说，模拟了睡着。" },
        { t: "say", who: "nagi", ex: "soft", text: "律。谢谢你陪我回来。" },
        { t: "say", who: "nagi", ex: "sad", text: "下一次……希望我还记得这条路。" },
        { t: "flag", name: "ss_nagi" },
        { t: "set", vars: { nagiTrust: 1 } },
        { t: "ret", to: "am13_ch04_scene005" }
      ]
    }
  }
};

/**
 * ss_family — 支线七：最后的家庭
 */
export default {
  id: "side_family",
  title: "支线　最后的家庭",
  start: "am13_ss_family_scene001",
  scenes: {
    am13_ss_family_scene001: {
      bg: "bg_room_warm",
      bgm: "bgm_ion",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 07", text: "最后的家庭", sub: "THE LAST FAMILY" },
        { t: "narr", text: "依音做了饭。她其实不需要做饭，但她坚持要学。" },
        { t: "narr", text: "桌上摆着三副碗筷。第三副是给凪的。" },
        { t: "show", who: "ion", ex: "smile", pos: "left" },
{ t: "cg", id: "cg22_last_family" },
                { t: "show", who: "nagi", ex: "soft", pos: "right" },
        { t: "say", who: "ion", ex: "smile", text: "我查了「家庭晚餐」的数据。据说要有人先说话。" },
        { t: "say", who: "nagi", ex: "smile", text: "那你说。" },
        { t: "say", who: "ion", ex: "worried", text: "……今天天气很好？" },
{ t: "cg", id: null },
                { t: "say", who: "nagi", ex: "laugh", text: "外面在下雨。" },
        { t: "say", who: "ion", ex: "sad", text: "对不起。我不太会说这种话。" },
        { t: "say", who: "ritsu", ex: "soft", text: "没关系。这样就好。" },
        { t: "narr", text: "我们吃了一顿很安静的饭。味噌汤有点咸，米饭有点硬。" },
        { t: "narr", text: "但那是我这十三次人生里，最好吃的一顿。" },
        { t: "say", who: "nagi", ex: "soft", text: "律。你知道我为什么一直留在你身边吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "因为我答应过你。" },
        { t: "say", who: "nagi", ex: "sad", text: "不是。" },
        { t: "say", who: "nagi", ex: "cry", text: "是因为你每次忘了我，第二天还是会对我笑。" },
        { t: "say", who: "nagi", ex: "soft", text: "那个笑，不是被安排的。" },
        { t: "say", who: "ion", ex: "soft", text: "我希望明天也能这样。" },
        { t: "say", who: "ion", ex: "sad", text: "……如果还有明天的话。" },
        { t: "choice", text: "你要说什么？", options: [
          { text: "「会有明天的。我来保证。」", set: { humanity: 2, freedom: 2 }, aff: { ion: { trust: 2 }, nagi: { trust: 1 } }, flag: "ss_family_promise" },
          { text: "「就算没有，今天也够了。」", set: { humanity: 2, truth: 1 }, aff: { nagi: { understanding: 2 } }, flag: "ss_family_enough" }
        ] },
        { t: "flag", name: "ss_family" },
        { t: "ret", to: "am13_ch12_scene002hub" }
      ]
    }
  }
};

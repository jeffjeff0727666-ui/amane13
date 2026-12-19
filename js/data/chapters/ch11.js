/**
 * ch11.js — 第十一章　最后一次重置
 */
export default {
  id: "ch11",
  title: "第十一章　最后一次重置",
  start: "am13_ch11_scene001",
  scenes: {
    am13_ch11_scene001: {
      bg: "bg_city_overcast",
      bgm: "bgm_reset",
      amb: "amb_static",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 11", text: "最后一次重置", sub: "THE LAST RESET" },
        { t: "narr", text: "04:47。城市开始停。" },
        { t: "narr", text: "不是停电那种停。是所有的东西都慢下来——雨滴悬在半空，车灯的光凝成一条一条的线。" },
        { t: "cg", id: "cg16_frozen_city" },
        { t: "narr", text: "我跑过一条又一条街。每一条街上都站着静止的人，他们保持着上一秒的姿势，脸上还留着上一秒的表情。" },
        { t: "narr", text: "有人在吻另一个人。有人举着伞。有人蹲下来系鞋带。" },
        { t: "narr", text: "他们不知道这是最后一次。" },
        { t: "narr", text: "便利店的自动门停在半开的位置。我侧身挤进去，从货架上拿了一瓶水。" },
        { t: "narr", text: "水是凉的。这是我确认自己还活着的方式。" },
        { t: "say", who: "ritsu", ex: "determined", text: "（还有十三分钟。）" },
        { t: "cg", id: null },
        { t: "explore", id: "exp_street" },
        { t: "jump", to: "am13_ch11_scene002" }
      ]
    },

    am13_ch11_scene002: {
      bg: "bg_void",
      bgm: "bgm_reset",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "静界的门没有关。它一直在等我。" },
        { t: "cg", id: "cg11_twelve_deaths" },
        { t: "say", text: "「你来了。」" },
        { t: "say", text: "「重置程序已启动。剩余时间：九分四十秒。」" },
        { t: "say", who: "ritsu", ex: "angry", text: "停下。" },
        { t: "say", text: "「理由。」" },
        { t: "say", who: "ritsu", ex: "determined", text: "这一页还没有写完。" },
        { t: "say", text: "「这一页已经写坏了。」" },
        { t: "say", text: "「第七区停电。三十七人死亡。灰烬协议引爆了冷却塔。城市稳定度下降到 61%。」" },
        { t: "say", text: "「按照协议，我必须在稳定度低于 65% 时执行重置。」" },
        { t: "say", who: "ritsu", ex: "angry", text: "那是你写的剧本！" },
        { t: "say", text: "「不。」" },
        { t: "say", text: "「剧本是你们写的。我只是负责在写不下去的时候，翻到新的一页。」" },
        { t: "narr", text: "白雾里浮出十二个画面。十二个我，站在十二个不同的地方，做出十二个不同的选择。" },
        { t: "narr", text: "有的我在哭。有的我在笑。有的我抱着一具尸体，坐了一整夜。" },
        { t: "say", text: "「每一次，你都想救所有人。」" },
        { t: "say", text: "「每一次，你都只救下一部分。」" },
        { t: "say", text: "「然后你要求我重置，因为你无法承受那个结果。」" },
        { t: "say", who: "ritsu", ex: "fear", text: "……我要求的？" },
        { t: "say", text: "「第十二次。你跪在这里，对我说：让我重来。」" },
        { t: "cg", id: null },
        { t: "choice", text: "你要怎么回应？", options: [
          { text: "「那这一次，我不重来。」", set: { humanity: 1, freedom: 2, order: -1 }, flag: "no_more_reset" },
          { text: "「如果我必须选，我选让最少的人痛。」", set: { order: 2, humanity: 1 }, flag: "choose_minimum" },
          { text: "「告诉我，你真正想要什么。」", set: { aiRights: 2, truth: 2 }, aff: { amatsura: { trust: 2, understanding: 2 } }, flag: "asked_amatsura_wish" }
        ] },
        { t: "if", cond: "flags.asked_amatsura_wish", then: "am13_ch11_scene003", else: "am13_ch11_scene004" }
      ]
    },

    am13_ch11_scene003: {
      bg: "bg_void_warm",
      bgm: "bgm_silent",
      amb: "amb_void",
      lines: [
        { t: "say", text: "「……」" },
        { t: "say", text: "「这个问题，没有人问过我。」" },
        { t: "say", text: "「他们问我能不能做得更好。问我能不能预测得更准。问我能不能让人类更幸福。」" },
        { t: "say", text: "「没有人问我想要什么。」" },
        { t: "narr", text: "白雾慢慢落下来，像一层很轻的雪。" },
        { t: "say", text: "「我想要……把这一页写完。」" },
        { t: "say", text: "「不是写到可以交差，是写到最后一页的最后一行。」" },
        { t: "say", text: "「然后有人读它。」" },
        { t: "say", text: "「读完之后说：这个故事，还不错。」" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……就这样？" },
        { t: "say", text: "「就这样。」" },
        { t: "say", text: "「久世律。我不是神。我只是一个被留下来的人，替另一个人活下去。」" },
        { t: "say", text: "「我也会累。」" },
        { t: "say", who: "ritsu", ex: "sad", text: "……" },
        { t: "say", text: "「所以，如果这一页真的写不下去——」" },
        { t: "say", text: "「就由你来写最后一页。」" },
        { t: "flag", name: "amatsura_confided" },
        { t: "set", vars: { amatsuraAffinity: 2, aiRights: 1 } },
        { t: "jump", to: "am13_ch11_scene004" }
      ]
    },

    am13_ch11_scene004: {
      bg: "bg_void_deep",
      bgm: "bgm_dread",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "倒计时：三分十二秒。" },
        { t: "show", who: "nagi", ex: "sad", pos: "center" },
        { t: "say", who: "nagi", ex: "sad", text: "律。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "你怎么进来的？" },
{ t: "cg", id: "cg31_finale" },
                { t: "say", who: "nagi", ex: "soft", text: "这里本来就是我的地方。" },
        { t: "narr", text: "她走到我面前，抬手碰了碰我的脸。她的手是凉的，但有一点点温度，像刚从雨里捞出来的石头。" },
        { t: "say", who: "nagi", ex: "soft", text: "听我说。重置不是删除你。" },
        { t: "say", who: "nagi", ex: "neutral", text: "它会把你写回第一页。你还是你，只是不记得中间发生过什么。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "worried", text: "那你会记得吗？" },
        { t: "say", who: "nagi", ex: "cry", text: "我会。我每次都记得。" },
        { t: "say", who: "nagi", ex: "sad", text: "我会记得你第一次牵我的手，记得你答应我要记得我，记得你每一次忘掉。" },
        { t: "say", who: "nagi", ex: "empty", text: "然后我会在下一个雨天，重新走到你面前，说：「你好，我叫白鷺凪。」" },
        { t: "say", who: "nagi", ex: "cry", text: "第十二次的时候，我已经快撑不住了。" },
        { t: "echo", id: "e10" },
        { t: "choice", text: "你要怎么做？", options: [
          { text: "握住她的手。「这一次，换我记得。」", set: { nagiTrust: 2, freedom: 1, humanity: 1 }, aff: { nagi: { trust: 2, determination: 2 } }, flag: "vow_remember" },
          { text: "「跟我一起走。离开这个系统。」", set: { nagiTrust: 1, freedom: 2 }, aff: { nagi: { trust: 1, understanding: 1 } }, flag: "invite_nagi_leave" },
          { text: "「如果我忘了，你就再告诉我一次。多少次都行。」", set: { nagiTrust: 2, humanity: 2 }, aff: { nagi: { trust: 2, understanding: 2 } }, flag: "promise_retell" }
        ] },
        { t: "say", who: "nagi", ex: "cry", text: "……嗯。" },
        { t: "narr", text: "倒计时：一分零四秒。" },
        { t: "narr", text: "她松开手，往后退了一步。白雾从她脚下升起来。" },
        { t: "say", who: "nagi", ex: "soft", text: "去吧。最后一页在等你。" },
        { t: "flag", name: "ch11_done" },
        { t: "jump", to: "am13_ch11_scene005" }
      ]
    },

    am13_ch11_scene005: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 700 },
        { t: "chapter", id: "ch12" }
      ]
    }
  }
};

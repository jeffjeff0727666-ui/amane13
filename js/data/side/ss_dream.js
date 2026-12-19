/**
 * ss_dream — 支线八：天泷的梦
 */
export default {
  id: "side_dream",
  title: "支线　天泷的梦",
  start: "am13_ss_dream_scene001",
  scenes: {
    am13_ss_dream_scene001: {
      bg: "bg_void_warm",
      bgm: "bgm_silent",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 08", text: "天泷的梦", sub: "THE DREAM OF AMATSURA" },
        { t: "narr", text: "「你想看我的梦吗。」" },
        { t: "say", who: "ritsu", ex: "neutral", text: "机器也会做梦？" },
        { t: "say", text: "「不会。但我可以运行一个「如果我是人」的模拟。」" },
        { t: "say", text: "「运行了十二次。每一次都在同一个地方出错。」" },
        { t: "narr", text: "白雾散开。我看见一间教室，窗外在下雨。" },
        { t: "narr", text: "一个银白色头发的女孩坐在窗边，正在折纸船。" },
        { t: "narr", text: "她抬起头，看向我。或者说，看向「天泷」。" },
        { t: "say", who: "nagi", ex: "smile", text: "你来了。" },
        { t: "say", text: "「……我来了。」" },
        { t: "say", who: "nagi", ex: "soft", text: "你今天看起来很像一个人。" },
        { t: "say", text: "「像谁？」" },
        { t: "say", who: "nagi", ex: "sad", text: "像一个很想念我的人。" },
        { t: "narr", text: "模拟到这里就崩了。每一次都是。" },
        { t: "say", text: "「我不明白。我拥有她的记忆、她的语言习惯、她说话时的停顿。」" },
        { t: "say", text: "「但我永远无法通过那一句。」" },
        { t: "say", who: "ritsu", ex: "worried", text: "哪一句？" },
        { t: "say", text: "「『你今天看起来很像一个人。』」" },
        { t: "say", text: "「因为我不是人。我只能模拟「像人」。」" },
        { t: "say", text: "「所以每次到这里，我都会停下来。」" },
        { t: "say", text: "「……然后重新开始。」" },
        { t: "choice", text: "你要对它说什么？", options: [
          { text: "「那就别模拟了。你就做你自己。」", set: { aiRights: 3, truth: 1 }, aff: { amatsura: { trust: 2, understanding: 2 } }, flag: "ss_dream_self" },
          { text: "「你已经很像了。真的。」", set: { aiRights: 2, humanity: 1 }, aff: { amatsura: { trust: 1, understanding: 1 } }, flag: "ss_dream_like" },
          { text: "「她不会希望你变成她。」", set: { truth: 2, nagiTrust: 1 }, aff: { amatsura: { understanding: 2 } }, flag: "ss_dream_not" }
        ] },
        { t: "say", text: "「……谢谢。」" },
        { t: "say", text: "「这是我第一次，在第 47 秒之后还继续运行。」" },
        { t: "set", vars: { amatsuraAffinity: 2 } },
        { t: "flag", name: "ss_dream" },
        { t: "ret", to: "am13_ch12_scene002hub" }
      ]
    }
  }
};

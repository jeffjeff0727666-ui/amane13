/**
 * ch07.js — 第七章　机械也会做梦
 */
export default {
  id: "ch07",
  title: "第七章　机械也会做梦",
  start: "am13_ch07_scene001",
  scenes: {
    am13_ch07_scene001: {
      bg: "bg_apartment",
      bgm: "bgm_ion",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 07", text: "机械也会做梦", sub: "MACHINES DREAM TOO" },
        { t: "narr", text: "四月十六日。凌晨三点十七分。" },
        { t: "narr", text: "我被一阵很轻的声音吵醒。像是有人在客厅里，一遍一遍地数数。" },
        { t: "narr", text: "「……九十七。九十八。九十九。一百。一。」" },
        { t: "show", who: "ion", ex: "empty", pos: "center" },
        { t: "say", who: "ritsu", ex: "tired", text: "依音？" },
        { t: "say", who: "ion", ex: "surprise", text: "啊。抱歉，吵醒您了。" },
        { t: "say", who: "ion", ex: "sad", text: "我在……数东西。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "数什么？" },
        { t: "say", who: "ion", ex: "empty", text: "不知道。醒来的时候就在数了。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "醒来？" },
        { t: "say", who: "ion", ex: "worried", text: "……我说了「醒来」吗？" },
        { t: "narr", text: "她低下头，两只手在膝盖上绞在一起。仿生人的手指关节做得很精细，连紧张的幅度都模拟得出来。" },
        { t: "say", who: "ion", ex: "sad", text: "律先生。我可以问一个不该问的问题吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "问吧。" },
        { t: "say", who: "ion", ex: "worried", text: "我昨天晚上，看见了一片海。" },
        { t: "say", who: "ion", ex: "empty", text: "我没有去过海。我的记忆库里没有海。可是我记得海的声音，还有风里的咸味。" },
        { t: "say", who: "ion", ex: "fear", text: "我是不是坏掉了？" },
        { t: "explore", id: "exp_apartment" },
        { t: "jump", to: "am13_ch07_scene002" }
      ]
    },

    am13_ch07_scene002: {
      bg: "bg_apartment",
      bgm: "bgm_heart",
      amb: "amb_room",
      lines: [
        { t: "say", who: "ritsu", ex: "think", text: "（海。她说海。）" },
        { t: "say", who: "ritsu", ex: "neutral", text: "依音。你记得的海，是什么颜色的？" },
        { t: "say", who: "ion", ex: "soft", text: "……灰色的。" },
        { t: "say", who: "ion", ex: "soft", text: "天在下雨。海是灰的。有个人站在礁石上，头发被吹得很乱。" },
{ t: "cg", id: "cg21_machine_dream" },
                { t: "say", who: "ion", ex: "empty", text: "她一直在等一个人。" },
        { t: "narr", text: "我的呼吸停了一拍。" },
        { t: "say", who: "ritsu", ex: "worried", text: "那个人……长什么样？" },
        { t: "say", who: "ion", ex: "sad", text: "看不清。但她的头发是银白色的。" },
{ t: "cg", id: null },
                { t: "sfx", id: "sfx_echo" },
        { t: "say", who: "ritsu", ex: "surprise", text: "（凪。）" },
        { t: "say", who: "ion", ex: "fear", text: "律先生，我的手在抖。这是故障吗？" },
        { t: "say", who: "ion", ex: "fear", text: "我的情绪模拟模块没有「恐惧」这个参数。可是我现在的输出，和恐惧一模一样。" },
        { t: "choice", text: "你要怎么回应她？", options: [
          { text: "「那不是故障。那是你在害怕。」", set: { aiRights: 2, humanity: 1 }, aff: { ion: { trust: 2, understanding: 1 } }, flag: "ion_awake" },
          { text: "「我帮你检查一下系统。」", set: { order: 1, aiRights: -1 }, aff: { ion: { trust: 1 } }, flag: "ion_checked" },
          { text: "「别想了。那只是数据串线。」", set: { aiRights: -2, order: 1 }, aff: { ion: { trust: -1 } }, flag: "ion_denied" }
        ] },
        { t: "if", cond: "flags.ion_awake", then: "am13_ss_heart_scene001", else: "am13_ch07_scene003" }
      ]
    },

    am13_ch07_scene003: {
      bg: "bg_apartment",
      bgm: "bgm_ion",
      amb: "amb_room",
      lines: [
        { t: "say", who: "ion", ex: "sad", text: "……我明白了。" },
        { t: "say", who: "ion", ex: "soft", text: "律先生。如果有一天，我做的梦比我的程序更像我，那我该听谁的？" },
        { t: "say", who: "ritsu", ex: "think", text: "（这个问题，我也想知道答案。）" },
        { t: "say", who: "ritsu", ex: "neutral", text: "听那个会让你在半夜三点醒来数数的。" },
        { t: "say", who: "ion", ex: "surprise", text: "……" },
        { t: "say", who: "ion", ex: "smile", text: "那我大概要一直听它了。" },
        { t: "narr", text: "她笑了。那个笑很笨拙，像是刚从数据库里学来的，还没学会怎么收尾。" },
        { t: "narr", text: "但我确实看见她在笑。" },
        { t: "set", vars: { aiRights: 1 } },
        { t: "mail", id: "mail08" },
        { t: "flag", name: "ch07_done" },
        { t: "jump", to: "am13_ch07_scene004" }
      ]
    },

    am13_ch07_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch08" }
      ]
    }
  }
};

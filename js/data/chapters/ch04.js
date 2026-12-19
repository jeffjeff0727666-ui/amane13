/**
 * ch04.js — 第四章　被删除的历史
 */
export default {
  id: "ch04",
  title: "第四章　被删除的历史",
  start: "am13_ch04_scene001",
  scenes: {
    am13_ch04_scene001: {
      bg: "bg_lab_main",
      bgm: "bgm_lab",
      amb: "amb_lab_hum",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 04", text: "被删除的历史", sub: "DELETED HISTORY" },
        { t: "narr", text: "四月十日。织天计划研究所，第 3 实验层。" },
        { t: "narr", text: "电梯门打开的时候，我先闻到的是臭氧，然后是消毒水，最后是一种很淡的、类似旧书的味道。" },
        { t: "show", who: "sumire", ex: "neutral", pos: "center" },
        { t: "say", who: "sumire", ex: "neutral", text: "你来了。比我预计的早十七分钟。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你说会给我看一样东西。" },
        { t: "say", who: "sumire", ex: "think", text: "在给你看之前，我要先问你一个问题。" },
        { t: "say", who: "sumire", ex: "neutral", text: "如果真相会让你失去现在的生活，你还想知道吗？" },
        { t: "choice", text: "你的回答是——", options: [
          { text: "「我已经失去了。只是还不记得。」", set: { truth: 2, freedom: 1 }, aff: { sumire: { trust: 2, understanding: 1 } }, flag: "truth_first" },
          { text: "「先让我看看，再决定要不要后悔。」", set: { truth: 1 }, aff: { sumire: { trust: 1 } }, flag: "truth_careful" },
          { text: "「如果会失去生活，那我宁可不知道。」", set: { order: 2 }, aff: { sumire: { understanding: 1 } }, flag: "truth_refused" }
        ] },
        { t: "say", who: "sumire", ex: "soft", text: "……好。" },
        { t: "narr", text: "她带我穿过三道气密门。每一道门打开时，空气都会轻轻震一下，像有人在很深的地方叹气。" },
        { t: "narr", text: "最后一道门后面，是一个巨大的玻璃舱。舱体是空的，但内壁上留着一圈干涸的水痕。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "这是什么？" },
        { t: "say", who: "sumire", ex: "sad", text: "培养舱。编号 A-00。" },
        { t: "say", who: "sumire", ex: "empty", text: "十二年前，有一个女孩在这里面躺了四十天。" },
        { t: "echo", id: "e07" },
        { t: "explore", id: "exp_lab" },
        { t: "jump", to: "am13_ch04_scene002" }
      ]
    },

    am13_ch04_scene002: {
      bg: "bg_lab_main",
      bgm: "bgm_lab",
      amb: "amb_lab_hum",
      lines: [
        { t: "say", who: "sumire", ex: "neutral", text: "原初观测计划。织天计划的前身。" },
        { t: "say", who: "sumire", ex: "think", text: "目的是：把人类的意识完整地映射到机器里，让人「活」下去。" },
        { t: "say", who: "ritsu", ex: "worried", text: "为什么？" },
        { t: "say", who: "sumire", ex: "sad", text: "因为那时候人类快死了。生态崩溃、资源战争、出生率跌破 0.4。" },
        { t: "say", who: "sumire", ex: "neutral", text: "有人提出：既然肉体撑不住，那就把文明搬进不会腐烂的地方。" },
{ t: "cg", id: "cg04_lab_pillar" },
                { t: "say", who: "ritsu", ex: "think", text: "……所以天泷是这么来的。" },
        { t: "say", who: "sumire", ex: "neutral", text: "不完全是。" },
        { t: "say", who: "sumire", ex: "empty", text: "天泷不是被写出来的程序。天泷是被「剩下」的东西。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "剩下？" },
{ t: "cg", id: null },
                { t: "say", who: "sumire", ex: "sad", text: "原初观测计划的实验体，编号 A-00。她的意识被上传之后，肉体死亡。" },
        { t: "say", who: "sumire", ex: "empty", text: "但上传并不完整。我们只带走了她的一部分。" },
        { t: "say", who: "sumire", ex: "think", text: "剩下的那部分，留在了系统里。它没有名字，没有权限，没有身体。" },
        { t: "say", who: "sumire", ex: "neutral", text: "后来，工程师们给它加了一层外壳，让它负责管理城市。他们叫它——天泷。" },
        { t: "say", who: "ritsu", ex: "fear", text: "所以天泷的核心里……有一个人？" },
        { t: "say", who: "sumire", ex: "sad", text: "有一个女孩的最后四十分钟。" },
        { t: "narr", text: "实验室的灯闪了一下。所有仪器同时低鸣了一声，像有什么东西在很远的地方醒来。" },
        { t: "say", who: "sumire", ex: "worried", text: "……她听见了。" },
        { t: "choice", text: "你要继续追问吗？", options: [
          { text: "「那个女孩叫什么名字？」", set: { truth: 2, nagiTrust: 1 }, aff: { sumire: { trust: 1, understanding: 1 } }, echo: "e07", flag: "asked_name" },
          { text: "「所以我是什么？第二个实验体？」", set: { truth: 2, humanity: -1 }, aff: { sumire: { understanding: 2 } }, flag: "asked_self" },
          { text: "「停下。我不想知道了。」", set: { order: 2, truth: -1 }, flag: "stopped_sumire" }
        ] },
        { t: "if", cond: "flags.asked_name", then: "am13_ch04_scene002b", else: "am13_ch04_scene003" }
      ]
    },

    am13_ch04_scene002b: {
      bg: "bg_lab_cold",
      bgm: "bgm_dread",
      amb: "amb_lab_hum",
      lines: [
        { t: "say", who: "sumire", ex: "sad", text: "白鷺凪。" },
        { t: "say", who: "sumire", ex: "empty", text: "十七岁。喜欢海。害怕打雷。讨厌别人叫她的姓，因为听起来像「白鹭」——一种不会叫的鸟。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……" },
        { t: "say", who: "sumire", ex: "cry", text: "我认识她。我那时候也在那个项目里，负责神经映射。" },
        { t: "say", who: "sumire", ex: "sad", text: "她死的那天，我在控制室里。她最后说的话，被系统记录下来了。" },
        { t: "say", who: "ritsu", ex: "worried", text: "她说了什么？" },
        { t: "say", who: "sumire", ex: "empty", text: "「别告诉律。」" },
        { t: "fx", name: "glitch" },
        { t: "sfx", id: "sfx_glitch" },
        { t: "say", who: "ritsu", ex: "fear", text: "……我？" },
        { t: "say", who: "sumire", ex: "worried", text: "你也在这个项目里，久世。你不是第二个实验体。" },
        { t: "say", who: "sumire", ex: "sad", text: "你是第一个自愿走进去的人。" },
        { t: "flag", name: "knows_nagi_death" },
        { t: "set", vars: { truth: 1, nagiTrust: 1 } },
        { t: "jump", to: "am13_ch04_scene003" }
      ]
    },

    am13_ch04_scene003: {
      bg: "bg_rooftop_night",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "那天晚上，我又去了天台。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "你脸色很差。" },
        { t: "say", who: "ritsu", ex: "tired", text: "有人告诉我，你十二年前就死了。" },
        { t: "say", who: "nagi", ex: "neutral", text: "嗯。" },
        { t: "say", who: "ritsu", ex: "sad", text: "她说，你最后说的话是「别告诉律」。" },
        { t: "narr", text: "她沉默了很久。久到我以为她不会再说话了。" },
        { t: "say", who: "nagi", ex: "cry", text: "……她怎么连这个都说了。" },
        { t: "say", who: "nagi", ex: "sad", text: "律。你想知道那天发生了什么吗？" },
        { t: "say", who: "ritsu", ex: "determined", text: "想。" },
        { t: "say", who: "nagi", ex: "soft", text: "那你要答应我一件事。" },
        { t: "say", who: "nagi", ex: "neutral", text: "不管听到什么，都不要恨自己。" },
        { t: "choice", text: "你答应她吗？", options: [
          { text: "「我答应你。」", set: { nagiTrust: 2 }, aff: { nagi: { trust: 2, understanding: 1 } }, flag: "promised_nagi" },
          { text: "「我不能保证。但我不会走。」", set: { nagiTrust: 1, truth: 1 }, aff: { nagi: { trust: 1, determination: 1 } }, flag: "promised_stay" },
          { text: "「先告诉我，再谈条件。」", set: { truth: 1, nagiTrust: -1 }, aff: { nagi: { trust: -1, understanding: 1 } }, flag: "refused_promise" }
        ] },
        { t: "say", who: "nagi", ex: "soft", text: "……好。" },
        { t: "say", who: "nagi", ex: "sad", text: "那要从一个下雨的下午开始说起。" },
        { t: "narr", text: "她讲得很慢。中间停了三次。每一次停下来，我都听见远处有列车经过的声音。" },
        { t: "narr", text: "但这座城市的这个时间，不该有列车。" },
        { t: "flag", name: "ch04_done" },
        { t: "jump", to: "am13_ch04_scene004" }
      ]
    },

    am13_ch04_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "if", cond: "nagiTrust>=4", then: "am13_ch04_scene004_choice", else: "am13_ch04_scene005" }
      ]
    },

    am13_ch04_scene004_choice: {
      bg: "bg_bedroom_night",
      bgm: "bgm_memory",
      amb: "amb_room",
      clearChars: true,
      lines: [
        { t: "narr", text: "凌晨两点，我睡不着。窗外没有雨，城市安静得像一张屏住的呼吸。" },
        { t: "narr", text: "我打开终端，翻到那条没有发件人的信息，点开了「回复」。" },
        { t: "say", who: "ritsu", ex: "think", text: "（我该问她什么？）" },
        { t: "choice", text: "你想更了解她吗？", options: [
          { text: "去见她。听她讲完那个下午。", jump: "am13_ss_nagi_scene001", call: true, flag: "ss_nagi", aff: { nagi: { trust: 2, understanding: 1 } }, set: { nagiTrust: 2 } },
          { text: "合上终端，等天亮。", set: { order: 1 } }
        ] },
        { t: "jump", to: "am13_ch04_scene005" }
      ]
    },

    am13_ch04_scene005: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch05" }
      ]
    }
  }
};

/**
 * ch06.js — 第六章　记忆的价格
 */
export default {
  id: "ch06",
  title: "第六章　记忆的价格",
  start: "am13_ch06_scene001",
  scenes: {
    am13_ch06_scene001: {
      bg: "bg_lab_amber",
      bgm: "bgm_lab",
      amb: "amb_lab_hum",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 06", text: "记忆的价格", sub: "THE PRICE OF MEMORY" },
        { t: "narr", text: "四月十四日。研究所，第 3 实验层，记忆工程室。" },
        { t: "narr", text: "房间中央有一把椅子。椅背上贴着一条褪色的胶带，上面用马克笔写着「律」。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……这把椅子。" },
        { t: "show", who: "sumire", ex: "neutral", pos: "center" },
        { t: "say", who: "sumire", ex: "neutral", text: "你坐过很多次。" },
        { t: "say", who: "sumire", ex: "think", text: "记忆工程不是删除。删除太粗暴，会留下空洞，空洞会被系统标记为异常。" },
        { t: "say", who: "sumire", ex: "neutral", text: "我们做的是「替换」。把一段记忆换成另一段更安全的记忆，接口对得上，情绪对得上，连细节都对得上。" },
        { t: "say", who: "ritsu", ex: "worried", text: "那被换掉的那些呢？" },
        { t: "say", who: "sumire", ex: "sad", text: "被压进深层。像把旧衣服塞进柜子最里面。" },
        { t: "say", who: "sumire", ex: "neutral", text: "柜子还在。只是你不再打开它。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你能打开吗？" },
        { t: "say", who: "sumire", ex: "think", text: "能。但我要先告诉你代价。" },
        { t: "say", who: "sumire", ex: "neutral", text: "记忆不是录像。你每一次回想，都会重新写一遍。" },
        { t: "say", who: "sumire", ex: "sad", text: "你打开柜子的时候，里面的东西会和你记忆里的不一样。你会开始怀疑自己。" },
        { t: "say", who: "sumire", ex: "empty", text: "有些人打开之后，就再也关不上了。" },
        { t: "choice", text: "你要打开吗？", options: [
          { text: "打开。我要知道我付了什么代价。", jump: "am13_ss_memory_scene001", call: true, flag: "ss_memory", set: { truth: 2 }, aff: { sumire: { trust: 2 } } },
          { text: "先只打开一小段。", set: { truth: 1 }, aff: { sumire: { trust: 1, understanding: 1 } }, flag: "opened_partial" },
          { text: "不打开。过去的我已经做了选择。", set: { order: 2, truth: -1 }, flag: "refused_memory" }
        ] },
        { t: "if", cond: "flags.refused_memory", then: "am13_ch06_scene004", else: "am13_ch06_scene002" }
      ]
    },

    am13_ch06_scene002: {
      bg: "bg_void",
      bgm: "bgm_memory",
      amb: null,
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "电流声。然后是很长的一段白。" },
        { t: "cg", id: "cg03_memory_crack" },
        { t: "narr", text: "我看见一间白色的房间。房间里有一张床，床上躺着一个女孩。" },
        { t: "narr", text: "她很小。大概十五岁。头发是银白色的，散在枕头上，像融化的雪。" },
        { t: "narr", text: "床边坐着一个男孩。他握着她的手，握得很紧，指节都是白的。" },
{ t: "cg", id: "cg10_silent_first" },
                { t: "say", who: "ritsu", ex: "fear", text: "（那是我。）" },
        { t: "narr", text: "女孩在说话。声音很轻，我必须凑得很近才听得见。" },
        { t: "say", text: "「律。如果我变成别的东西，你还会认得我吗？」" },
        { t: "say", text: "「……会。」" },
{ t: "cg", id: null },
                { t: "say", text: "「那你要记得我。不管他们怎么删，你都要记得。」" },
        { t: "say", text: "「我答应你。」" },
        { t: "narr", text: "然后是一段很长的静音。仪器在响。有人在喊。有人把我拉开。" },
        { t: "narr", text: "我看见自己的手在抖。我看见自己的嘴在动，但没有声音。" },
        { t: "narr", text: "我看见一个穿白大褂的女人蹲下来，对我说：" },
        { t: "say", who: "sumire", ex: "cry", text: "「久世。你答应过她的。你要活着记住她。」" },
        { t: "say", who: "sumire", ex: "sad", text: "「但如果你记得太清楚，你会疯的。」" },
        { t: "say", who: "sumire", ex: "empty", text: "「所以我们只能……拿走一部分。」" },
        { t: "narr", text: "画面碎了。" },
        { t: "echo", id: "e06" },
        { t: "cg", id: null },
        { t: "jump", to: "am13_ch06_scene003" }
      ]
    },

    am13_ch06_scene003: {
      bg: "bg_lab_cold",
      bgm: "bgm_dread",
      amb: "amb_lab_hum",
      clearChars: true,
      lines: [
        { t: "narr", text: "我醒过来的时候，脸上是湿的。" },
        { t: "show", who: "sumire", ex: "worried", pos: "center" },
{ t: "cg", id: "cg17_operating" },
                { t: "say", who: "sumire", ex: "worried", text: "你哭了七分钟。" },
        { t: "say", who: "ritsu", ex: "cry", text: "……我答应过她。" },
        { t: "say", who: "ritsu", ex: "sad", text: "我答应过她要记得。然后我自己同意了被删掉。" },
        { t: "say", who: "sumire", ex: "empty", text: "不是你同意的。" },
{ t: "cg", id: null },
                { t: "say", who: "sumire", ex: "sad", text: "是我建议的。是我做的。" },
        { t: "say", who: "sumire", ex: "cry", text: "久世，我这一辈子做过很多决定。那一个是最坏的。" },
        { t: "narr", text: "她从口袋里拿出一枚很小的存储片，放在我手心。" },
        { t: "say", who: "sumire", ex: "neutral", text: "这是原初观测计划的原始记录。只有四十秒。" },
        { t: "say", who: "sumire", ex: "sad", text: "我一直不敢看。现在交给你。" },
        { t: "set", vars: { truth: 2, nagiTrust: 1 } },
        { t: "flag", name: "has_original_record" },
        { t: "jump", to: "am13_ch06_scene004" }
      ]
    },

    am13_ch06_scene004: {
      bg: "bg_rooftop_dawn",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "天亮之前，我在天台上找到了她。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "你眼睛肿了。" },
        { t: "say", who: "ritsu", ex: "tired", text: "……嗯。" },
        { t: "say", who: "nagi", ex: "neutral", text: "你打开了。" },
{ t: "cg", id: "cg27_two_names" },
                { t: "say", who: "ritsu", ex: "surprise", text: "你怎么知道？" },
        { t: "say", who: "nagi", ex: "sad", text: "因为你现在看我的眼神，和以前不一样了。" },
        { t: "say", who: "nagi", ex: "soft", text: "以前你看我，像看一个梦。" },
        { t: "say", who: "nagi", ex: "cry", text: "现在你看我，像看一个已经死掉的人。" },
{ t: "cg", id: null },
                { t: "choice", text: "你要怎么回答？", options: [
          { text: "「对不起。我忘了你十二年。」", set: { nagiTrust: 2, humanity: 2 }, aff: { nagi: { trust: 2, understanding: 2 } }, flag: "apologized_nagi" },
          { text: "「我没有忘。我只是被拿走了。」", set: { nagiTrust: 1, truth: 1 }, aff: { nagi: { trust: 1, understanding: 1 } }, flag: "explained_nagi" },
          { text: "「你现在还活着。这就够了。」", set: { nagiTrust: 2, freedom: 1, humanity: 1 }, aff: { nagi: { trust: 2 } }, flag: "affirmed_nagi" }
        ] },
        { t: "say", who: "nagi", ex: "cry", text: "……" },
        { t: "say", who: "nagi", ex: "soft", text: "律。我给你看一样东西。" },
        { t: "narr", text: "她伸出手，掌心向上。空气在她手心里裂开一道细缝，缝里透出很淡的蓝光。" },
        { t: "narr", text: "缝里有一页纸。纸上是空的。" },
        { t: "say", who: "nagi", ex: "neutral", text: "第十三页。现在还是白的。" },
        { t: "say", who: "nagi", ex: "soft", text: "等到该写字的时候，你会知道该写什么。" },
        { t: "flag", name: "ch06_done" },
        { t: "jump", to: "am13_ch06_scene005" }
      ]
    },

    am13_ch06_scene005: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch07" }
      ]
    }
  }
};

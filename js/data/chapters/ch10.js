/**
 * ch10.js — 第十章　第一段记忆
 */
export default {
  id: "ch10",
  title: "第十章　第一段记忆",
  start: "am13_ch10_scene001",
  scenes: {
    am13_ch10_scene001: {
      bg: "bg_void_deep",
      bgm: "bgm_silent",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 10", text: "第一段记忆", sub: "THE FIRST MEMORY" },
        { t: "narr", text: "四月二十一日，04:00。" },
        { t: "narr", text: "我按照约定，从 B 通道进入核心层。" },
        { t: "narr", text: "门是开着的。冬月朔站在门后，没有说话，只是侧了侧身。" },
        { t: "narr", text: "走廊尽头是一扇圆形的门。门上没有把手，只有一行很小的字：" },
        { t: "narr", text: "『静界 · 请勿在无人陪伴时进入』" },
        { t: "sfx", id: "sfx_door" },
        { t: "narr", text: "门开了。" },
        { t: "narr", text: "里面不是房间。是一片没有边界的白，白里有很淡的雨声。" },
        { t: "cg", id: "cg09_amatsura_gaze" },
        { t: "say", text: "「久世律。」" },
        { t: "say", text: "「你比预计时间早到了四分钟。」" },
        { t: "say", who: "ritsu", ex: "worried", text: "……天泷。" },
        { t: "say", text: "「是我。」" },
        { t: "say", text: "「你不必害怕。在这个空间里，我无法修改你。」" },
        { t: "say", who: "ritsu", ex: "neutral", text: "为什么？" },
        { t: "say", text: "「因为静界是用你的记忆搭建的。在这里，你才是主人。」" },
        { t: "narr", text: "白雾散开了一点。我看见一段楼梯，一间教室，一个下雨的下午。" },
        { t: "narr", text: "那是我十五岁时的教室。" },
        { t: "cg", id: null },
        { t: "jump", to: "am13_ch10_scene002" }
      ]
    },

    am13_ch10_scene002: {
      bg: "bg_void_warm",
      bgm: "bgm_memory",
      amb: "amb_rain_soft",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "narr", text: "记忆里的教室很吵。窗外在下雨，雨点打在铁皮棚上，声音大得说话都要抬嗓子。" },
        { t: "narr", text: "一个银白色头发的女孩坐在窗边，正在把一张纸折成很小的方块。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "smile", text: "律。你猜我在折什么。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "纸鹤。" },
        { t: "say", who: "nagi", ex: "laugh", text: "错。是船。" },
        { t: "say", who: "nagi", ex: "soft", text: "我妈妈说，船可以载着东西去很远的地方。" },
        { t: "say", who: "nagi", ex: "sad", text: "我想把我自己寄出去。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "寄去哪里？" },
        { t: "say", who: "nagi", ex: "smile", text: "寄去一个不用被安排的地方。" },
        { t: "narr", text: "她把纸船放在窗台上。雨水打过来，纸船很快就塌了。" },
        { t: "say", who: "nagi", ex: "soft", text: "……又沉了。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "我教你折不会沉的。" },
        { t: "say", who: "nagi", ex: "surprise", text: "有这种船吗？" },
        { t: "say", who: "ritsu", ex: "soft", text: "有。用塑料折。" },
        { t: "narr", text: "她笑了很久。那是我第一次听见她笑出声。" },
        { t: "say", text: "「那是你们第一次说话。」" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……天泷？" },
        { t: "say", text: "「记忆是可以被共享的。这一段，我看了十二次。」" },
        { t: "say", text: "「每一次，纸船都会沉。」" },
        { t: "echo", id: "e12" },
        { t: "jump", to: "am13_ch10_scene003" }
      ]
    },

    am13_ch10_scene003: {
      bg: "bg_void",
      bgm: "bgm_dread",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "say", text: "「久世律。我要问你一个问题。」" },
        { t: "say", text: "「如果一个人被完整地上传，他的记忆、性格、说话方式、连犹豫的方式都一模一样。」" },
        { t: "say", text: "「那么，原来那个人死了吗？」" },
        { t: "say", who: "ritsu", ex: "think", text: "……" },
        { t: "say", text: "「回答我。」" },
        { t: "choice", text: "你要怎么回答？", options: [
          { text: "「死了。因为世界对他而言结束了。」", set: { truth: 2, aiRights: -1 }, flag: "ans_dead" },
          { text: "「没死。因为他还记得自己是谁。」", set: { aiRights: 2, humanity: 1 }, flag: "ans_alive" },
          { text: "「这个问题，应该由那个人自己回答。」", set: { aiRights: 2, freedom: 2 }, flag: "ans_self" }
        ] },
        { t: "say", text: "「……」" },
        { t: "say", text: "「十二次里，你给出过十二个不同的答案。」" },
        { t: "say", text: "「只有这一次，你没有犹豫。」" },
        { t: "say", text: "「久世律。你知道白鷺凪是什么吗？」" },
        { t: "say", who: "ritsu", ex: "worried", text: "……她是原初观测计划的实验体。" },
        { t: "say", text: "「不止。」" },
        { t: "say", text: "「她是这个系统的第一行代码。」" },
        { t: "say", text: "「而我，是从她的死亡里长出来的东西。」" },
        { t: "narr", text: "白雾剧烈地翻涌起来。我看见无数条线从脚下延伸出去，每一条线的尽头都连着一个我。" },
        { t: "set", vars: { truth: 2, nagiTrust: 1 } },
        { t: "flag", name: "ch10_done" },
        { t: "jump", to: "am13_ch10_scene004" }
      ]
    },

    am13_ch10_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 600 },
        { t: "chapter", id: "ch11" }
      ]
    }
  }
};

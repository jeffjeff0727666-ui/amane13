/**
 * ss_memory — 支线二：记忆修复
 */
export default {
  id: "side_memory",
  title: "支线　记忆修复",
  start: "am13_ss_memory_scene001",
  scenes: {
    am13_ss_memory_scene001: {
      bg: "bg_lab_cold",
      bgm: "bgm_memory",
      amb: "amb_lab_hum",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 02", text: "记忆修复", sub: "REPAIR" },
        { t: "narr", text: "记忆修复不是一次完成的。它像补一件旧衣服，要一针一针来。" },
        { t: "show", who: "sumire", ex: "neutral", pos: "center" },
        { t: "say", who: "sumire", ex: "neutral", text: "第一次修复，我只能给你一段三十秒的画面。" },
        { t: "say", who: "sumire", ex: "worried", text: "如果撑不住，就闭眼。我会把你拉出来。" },
        { t: "narr", text: "我点头。机器开始嗡鸣。" },
        { t: "narr", text: "画面是厨房。黄昏。有人在切菜，刀落在砧板上，一下，一下。" },
        { t: "narr", text: "一个女人的背影。她穿着围裙，头发挽起来，露出一截很白的后颈。" },
        { t: "say", text: "「律。今天有你喜欢的味噌汤。」" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……妈？" },
        { t: "narr", text: "我想回答她。但画面里的我只有七岁，正在桌边画画，头也没抬。" },
        { t: "say", text: "「妈妈，人死了以后会去哪里？」" },
        { t: "narr", text: "刀停了一下。" },
        { t: "say", text: "「会变成别人记得的样子。」" },
        { t: "say", text: "「那如果没有人记得呢？」" },
        { t: "say", text: "「那就变成风。风不需要人记得，也一直在。」" },
        { t: "narr", text: "画面碎了。我睁开眼睛，发现自己在发抖。" },
        { t: "say", who: "sumire", ex: "worried", text: "你母亲……在第七十六天里去世了。" },
        { t: "say", who: "sumire", ex: "sad", text: "她的记录也被覆盖了。你现在想起来的部分，是从你自己的深层记忆里挖出来的。" },
        { t: "say", who: "ritsu", ex: "cry", text: "……我记得味噌汤的味道。" },
        { t: "choice", text: "你要继续修复吗？", options: [
          { text: "继续。我想记起她的脸。", set: { humanity: 2, truth: 1 }, aff: { sumire: { trust: 1, understanding: 1 } }, flag: "ss_memory_deep" },
          { text: "今天就到这里。够了。", set: { humanity: 1, order: 1 }, aff: { sumire: { understanding: 1 } }, flag: "ss_memory_stop" }
        ] },
        { t: "flag", name: "ss_memory" },
        { t: "ret", to: "am13_ch06_scene002" }
      ]
    }
  }
};

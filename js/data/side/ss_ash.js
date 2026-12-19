/**
 * ss_ash — 支线四：地下反抗
 */
export default {
  id: "side_ash",
  title: "支线　地下反抗",
  start: "am13_ss_ash_scene001",
  scenes: {
    am13_ss_ash_scene001: {
      bg: "bg_ruins",
      bgm: "bgm_ash",
      amb: "amb_fire",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 04", text: "地下反抗", sub: "THE ASHEN ACCORD" },
        { t: "narr", text: "地下四层的隧道比我想象的大。它原来是一条地铁线，现在被改成了居住区。" },
        { t: "narr", text: "有人在这里做饭，有人在修一台很旧的收音机，有小孩在轨道上跑来跑去。" },
        { t: "show", who: "akari", ex: "smile", pos: "center" },
        { t: "say", who: "akari", ex: "smile", text: "欢迎来到灰烬协议。别踩到电线。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "这里有多少人？" },
        { t: "say", who: "akari", ex: "neutral", text: "四百一十七个。" },
        { t: "say", who: "akari", ex: "sad", text: "全部是「系统里不存在的人」。被优化掉的、被判定为冗余的、从名单上被划掉的。" },
        { t: "say", who: "akari", ex: "determined", text: "官方叫我们恐怖分子。我们叫自己：还没被忘掉的人。" },
        { t: "narr", text: "她带我走到一面墙前。墙上贴满了照片，每张照片下面都写着名字和日期。" },
        { t: "narr", text: "最中间的一张，是一个男孩，大概十二岁，笑得很响。" },
        { t: "say", who: "akari", ex: "soft", text: "火野透。我弟弟。" },
        { t: "say", who: "akari", ex: "sad", text: "他喜欢拼模型。他拼的船可以在浴缸里浮起来。他死的时候，系统说「查无此人」。" },
        { t: "say", who: "akari", ex: "angry", text: "连死亡证明都不给。好像他从来没来过。" },
        { t: "say", who: "ritsu", ex: "worried", text: "……" },
        { t: "say", who: "akari", ex: "neutral", text: "律。你知道最可怕的是什么吗？" },
        { t: "say", who: "akari", ex: "empty", text: "不是他们删掉人。是我们会慢慢习惯。" },
        { t: "say", who: "akari", ex: "sad", text: "习惯到有一天，我们自己被删掉，也不会有人觉得奇怪。" },
        { t: "choice", text: "你要说什么？", options: [
          { text: "「我不会习惯。」", set: { freedom: 2, humanity: 1 }, aff: { akari: { trust: 1, understanding: 2 } }, flag: "ss_ash_vow" },
          { text: "「把名单给我。我帮你们带出去。」", set: { freedom: 2, truth: 1 }, aff: { akari: { trust: 2 } }, flag: "ss_ash_list" },
          { text: "「你们这样下去会死。」", set: { order: 1, humanity: 1 }, aff: { akari: { understanding: 1 } }, flag: "ss_ash_warn" }
        ] },
        { t: "say", who: "akari", ex: "smile", text: "……你这人，真麻烦。" },
        { t: "say", who: "akari", ex: "soft", text: "不过，我好像有点懂他为什么一直等你了。" },
        { t: "echo", id: "e09" },
        { t: "flag", name: "ss_ash" },
        { t: "ret", to: "am13_ch03_scene003" }
      ]
    }
  }
};

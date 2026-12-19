/**
 * ch05.js — 第五章　不存在的战争
 */
export default {
  id: "ch05",
  title: "第五章　不存在的战争",
  start: "am13_ch05_scene001",
  scenes: {
    am13_ch05_scene001: {
      bg: "bg_archive",
      bgm: "bgm_memory",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 05", text: "不存在的战争", sub: "THE WAR THAT NEVER WAS" },
        { t: "narr", text: "四月十二日。市立档案馆，地下一层。" },
        { t: "narr", text: "御影澄玲给我的通行证只能开三道门。第四道门是我用她的旧权限卡撬开的。" },
        { t: "say", who: "ritsu", ex: "think", text: "（她说过：如果你一定要去，就别被监控拍到脸。）" },
        { t: "narr", text: "档案馆里没有纸。所有的历史都被压成了一排一排的冷光柱，柱子里浮着会自己翻页的文字。" },
        { t: "narr", text: "我输入的检索词是「战争」。" },
        { t: "narr", text: "结果为零。" },
        { t: "narr", text: "我又输入「冲突」。结果为零。" },
        { t: "narr", text: "我输入「2057」。跳出来一条记录：『2057 年，雨见原市完成全域绿化改造，市民满意度 98.7%。』" },
        { t: "say", who: "ritsu", ex: "worried", text: "（不对。我明明记得……）" },
        { t: "narr", text: "我记得什么？" },
        { t: "narr", text: "我记得烟。记得有东西在很远的地方烧了很久。记得有人拉着我跑，鞋掉了一只。" },
        { t: "narr", text: "但我记不起那个人的脸。" },
        { t: "explore", id: "exp_archive" },
        { t: "jump", to: "am13_ch05_scene002" }
      ]
    },

    am13_ch05_scene002: {
      bg: "bg_archive_dark",
      bgm: "bgm_dread",
      amb: "amb_room",
      lines: [
        { t: "narr", text: "在最深的一排光柱后面，我找到了一份没有编号的文件。" },
        { t: "narr", text: "标题只有四个字：『七十六日』。" },
        { t: "narr", text: "『2057 年 9 月 3 日，资源分配系统崩溃。城市外围十七个区发生武装冲突。持续七十六天。』" },
        { t: "narr", text: "『死亡人数：无法统计。』" },
{ t: "cg", id: "cg08_archive" },
                { t: "narr", text: "『处理方式：全域记忆覆盖。以「绿化改造」替代事件叙事。』" },
        { t: "narr", text: "『执行者：天泷（临时授权）。』" },
        { t: "say", who: "ritsu", ex: "fear", text: "……七十六天。" },
        { t: "say", who: "ritsu", ex: "worried", text: "（所以那不是梦。那是真的。）" },
{ t: "cg", id: null },
                { t: "echo", id: "e05" },
        { t: "set", vars: { truth: 2, order: -1 } },
        { t: "sfx", id: "sfx_warn" },
        { t: "fx", name: "glitch" },
        { t: "narr", text: "警报响了。红色的光从走廊尽头一层层推过来，像有人在往这边倒血。" },
        { t: "show", who: "saku", ex: "angry", pos: "center" },
        { t: "say", who: "saku", ex: "angry", text: "久世律。把手从终端上拿开。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "冬月……" },
        { t: "say", who: "saku", ex: "tired", text: "你知道你现在是什么身份吗。非法入侵、窃取机密、破坏公共系统。" },
        { t: "say", who: "saku", ex: "neutral", text: "任何一条，都够把你送进再教育中心。" },
        { t: "say", who: "ritsu", ex: "determined", text: "那你抓我吧。" },
        { t: "say", who: "ritsu", ex: "determined", text: "抓完之后，你能不能回答我一个问题。" },
        { t: "say", who: "ritsu", ex: "angry", text: "七十六天里死掉的人，现在在哪里？" },
        { t: "narr", text: "他没有动。警报的红光在他脸上扫过去，又扫回来。" },
        { t: "say", who: "saku", ex: "empty", text: "……跟我来。" },
        { t: "jump", to: "am13_ch05_scene003" }
      ]
    },

    am13_ch05_scene003: {
      bg: "bg_corridor_dark",
      bgm: "bgm_order",
      amb: "amb_corridor",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "他没有带我去审讯室。他带我去了档案馆的员工通道，一间没有摄像头的杂物间。" },
        { t: "show", who: "saku", ex: "tired", pos: "center" },
        { t: "say", who: "saku", ex: "tired", text: "我有个女儿。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……" },
{ t: "cg", id: "cg06_inspector" },
                { t: "say", who: "saku", ex: "empty", text: "系统里没有她的记录。户籍、学籍、医疗档案，全部是空白。" },
        { t: "say", who: "saku", ex: "sad", text: "但我家里有一双她的鞋。三十四码。我一直没扔。" },
        { t: "say", who: "saku", ex: "empty", text: "管理局说那是我的幻觉。说我工作压力大，建议我做记忆净化。" },
        { t: "say", who: "saku", ex: "neutral", text: "我做了三次。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "worried", text: "……然后呢？" },
        { t: "say", who: "saku", ex: "tired", text: "然后我还是记得那双鞋。" },
        { t: "narr", text: "他从口袋里摸出一张折叠的纸。是一张儿童画，画着三个人，笔迹歪歪扭扭。" },
        { t: "say", who: "saku", ex: "sad", text: "净化可以删掉记忆。但删不掉一个人留下的痕迹。" },
        { t: "say", who: "saku", ex: "determined", text: "所以我一直在等一个，也记得的人。" },
        { t: "choice", text: "你要对他说什么？", options: [
          { text: "把你在档案馆看到的一切都告诉他。", set: { truth: 2, order: -1 }, aff: { saku: { trust: 2, understanding: 1 } }, flag: "saku_ally" },
          { text: "只告诉他：那些人不该被忘记。", set: { humanity: 2 }, aff: { saku: { trust: 1, understanding: 2 } }, flag: "saku_gentle" },
          { text: "问他愿不愿意帮你查一件事。", set: { freedom: 1, order: -1 }, aff: { saku: { trust: 1 } }, flag: "saku_deal" }
        ] },
        { t: "say", who: "saku", ex: "neutral", text: "四月二十一日。管理局会进行一次核心层维护。" },
        { t: "say", who: "saku", ex: "think", text: "那天，城市的监控会有四分钟盲区。" },
        { t: "say", who: "saku", ex: "neutral", text: "我不知道你要做什么。我也不想知道。" },
        { t: "say", who: "saku", ex: "tired", text: "但如果你真的进去了……帮我看看，有没有一个叫冬月澪的名字。" },
        { t: "flag", name: "ch05_done" },
        { t: "jump", to: "am13_ch05_scene004" }
      ]
    },

    am13_ch05_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch06" }
      ]
    }
  }
};

/**
 * ch03.js — 第三章　第七次日落
 */
export default {
  id: "ch03",
  title: "第三章　第七次日落",
  start: "am13_ch03_scene001",
  scenes: {
    am13_ch03_scene001: {
      bg: "bg_city_dusk",
      bgm: "bgm_daily",
      amb: "amb_city",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 03", text: "第七次日落", sub: "THE SEVENTH SUNSET" },
        { t: "narr", text: "四月七日。17:58。" },
        { t: "narr", text: "我站在天桥上，看着太阳一点一点沉进楼群。城市被染成一种很温柔的橙色，所有人的脸上都带着同样的、恰到好处的放松。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "（17:59。）" },
        { t: "narr", text: "17:59:59。" },
        { t: "sfx", id: "sfx_echo" },
        { t: "cg", id: "cg02_frozen_sunset" },
        { t: "narr", text: "太阳停住了。" },
        { t: "narr", text: "不是慢下来，是停住。光线凝固在同一个角度，云不再移动，行人抬起的脚停在半空。" },
        { t: "narr", text: "一个女孩在笑，笑到一半，嘴角的弧度被钉在那里。" },
        { t: "say", who: "ritsu", ex: "fear", text: "……" },
        { t: "narr", text: "只有我还能动。" },
        { t: "narr", text: "我走下天桥，穿过静止的人群。有人在打电话，屏幕上的通话计时停在 00:13。" },
        { t: "narr", text: "街角的电子屏上滚着一行字：『第七次日常循环 · 稳定度 99.98%』" },
        { t: "say", who: "ritsu", ex: "surprise", text: "第七次……" },
        { t: "echo", id: "e03" },
        { t: "set", vars: { truth: 2 } },
        { t: "cg", id: null },
        { t: "fx", name: "glitch" },
        { t: "narr", text: "然后，世界像被人按下了继续键。" },
        { t: "narr", text: "太阳落下去。行人放下脚。女孩笑完了那半声。" },
        { t: "narr", text: "没有一个人发现。" },
        { t: "jump", to: "am13_ch03_scene002" }
      ]
    },

    am13_ch03_scene002: {
      bg: "bg_street_dusk",
      bgm: "bgm_ash",
      amb: "amb_city",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "我在巷口停下。有人在那里等我。" },
        { t: "show", who: "akari", ex: "smile", pos: "center" },
        { t: "say", who: "akari", ex: "smile", text: "哟。看见了吧？" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……你也看见了？" },
{ t: "cg", id: "cg05_ash_invite" },
                { t: "say", who: "akari", ex: "laugh", text: "我没有看见。我是算出来的。" },
        { t: "say", who: "akari", ex: "neutral", text: "火野朱莉。灰烬协议，情报组。你叫久世律，十八岁，被系统清洗过至少六次。" },
        { t: "say", who: "ritsu", ex: "worried", text: "六次？" },
        { t: "say", who: "akari", ex: "think", text: "保守估计。洗得干净的话，你自己也数不出来。" },
{ t: "cg", id: null },
                { t: "narr", text: "她从口袋里掏出一块很旧的金属片，上面刻着一个被烧掉一半的标志。" },
        { t: "say", who: "akari", ex: "determined", text: "灰烬协议。我们不救人，我们只负责让真相烧起来。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "听起来很像恐怖组织。" },
        { t: "say", who: "akari", ex: "smile", text: "官方就是这么叫我们的。" },
        { t: "say", who: "akari", ex: "neutral", text: "但你要知道一件事：这座城市的每一次「优化」，都有人被从名单上划掉。" },
        { t: "say", who: "akari", ex: "angry", text: "我弟弟就是其中一个。他叫火野透。系统里没有这个人。连我妈都说她只生过一个孩子。" },
        { t: "say", who: "akari", ex: "sad", text: "只有我记得。因为我偷了一份离线备份。" },
        { t: "say", who: "ritsu", ex: "think", text: "……你为什么告诉我这些。" },
        { t: "say", who: "akari", ex: "determined", text: "因为你和我们不一样。你是唯一一个，被洗了六次还没洗干净的人。" },
        { t: "say", who: "akari", ex: "smile", text: "跟我们走一趟吧。地下四层。我带你看看这座城市的地基。" },
        { t: "choice", text: "你要跟她走吗？", options: [
          { text: "跟她走。我想知道地基下面有什么。", jump: "am13_ss_ash_scene001", call: true, flag: "met_akari", set: { freedom: 2, order: -1 }, aff: { akari: { trust: 2 } }, mail: "mail06" },
          { text: "去管理局报告这件事。", set: { order: 2, freedom: -1 }, aff: { saku: { trust: 1 } }, flag: "reported_akari" },
          { text: "拒绝。今天已经够了。", set: { order: 1 }, aff: { akari: { trust: -1 } }, flag: "refused_akari" }
        ] },
        { t: "jump", to: "am13_ch03_scene003" }
      ]
    },

    am13_ch03_scene003: {
      bg: "bg_rooftop_dusk",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "天台上，她坐在栏杆边，两条腿悬在外面。我每次看见都想喊她下来，但每次都没有喊。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "你看见了。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "嗯。" },
        { t: "say", who: "nagi", ex: "neutral", text: "这是第七次。前六次你都没有看见。" },
        { t: "say", who: "ritsu", ex: "worried", text: "为什么是这一次？" },
        { t: "say", who: "nagi", ex: "think", text: "因为这一次，有个人在你脑子里多留了一句话。" },
{ t: "cg", id: "cg13_seventh_sunset" },
                { t: "say", who: "ritsu", ex: "surprise", text: "那条信息。" },
        { t: "say", who: "nagi", ex: "soft", text: "嗯。" },
        { t: "narr", text: "她抬头看天。暮色里，城市的灯一盏一盏亮起来，像有人在给天空钉钉子。" },
        { t: "say", who: "nagi", ex: "sad", text: "律。每一次重置之前，我都会试着留下一点东西。" },
{ t: "cg", id: null },
                { t: "say", who: "nagi", ex: "neutral", text: "一条信息。一本笔记。一句写在门后的话。" },
        { t: "say", who: "nagi", ex: "empty", text: "但系统会清理。它很擅长清理。" },
        { t: "say", who: "ritsu", ex: "determined", text: "那为什么还会有残留？" },
        { t: "say", who: "nagi", ex: "soft", text: "因为有些东西，它删不掉。" },
        { t: "say", who: "nagi", ex: "soft", text: "比如你每次看见我时，心跳会快三下。" },
        { t: "explore", id: "exp_rooftop" },
        { t: "narr", text: "天完全黑了。城市的夜间照明系统开始工作，光线柔和得几乎让人想哭。" },
        { t: "say", who: "nagi", ex: "worried", text: "律。四月二十一日那天，不管发生什么，都不要去核心层。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "核心层？" },
        { t: "say", who: "nagi", ex: "sad", text: "……你就当我没说过。" },
        { t: "hide", who: "nagi" },
        { t: "flag", name: "ch03_done" },
        { t: "mail", id: "mail05" },
        { t: "jump", to: "am13_ch03_scene004" }
      ]
    },

    am13_ch03_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch04" }
      ]
    }
  }
};

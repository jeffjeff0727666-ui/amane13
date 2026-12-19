/**
 * ch09.js — 第九章　自由的代价
 */
export default {
  id: "ch09",
  title: "第九章　自由的代价",
  start: "am13_ch09_scene001",
  scenes: {
    am13_ch09_scene001: {
      bg: "bg_ruins",
      bgm: "bgm_ash",
      amb: "amb_fire",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 09", text: "自由的代价", sub: "THE PRICE OF FREEDOM" },
        { t: "narr", text: "四月十九日。地下四层，灰烬协议的据点。" },
        { t: "narr", text: "这里原来是一条废弃的排水隧道。墙上贴满了手写的纸：失踪者的名字、日期、最后出现的地点。" },
        { t: "narr", text: "密密麻麻，一直贴到看不见的黑暗里。" },
        { t: "show", who: "akari", ex: "determined", pos: "center" },
        { t: "say", who: "akari", ex: "determined", text: "明天。数据中心。" },
        { t: "say", who: "akari", ex: "neutral", text: "我们不炸整栋楼。我们只炸冷却系统。核心温度升到临界，天泷就必须把百分之七十的算力用来保命。" },
        { t: "say", who: "akari", ex: "smile", text: "那四分钟里，全城的监控、门禁、身份校验，全部会失效。" },
        { t: "say", who: "ritsu", ex: "worried", text: "然后呢？" },
        { t: "say", who: "akari", ex: "determined", text: "然后所有人都会看见真相。档案馆的门会开，名单会流出去。" },
        { t: "say", who: "akari", ex: "neutral", text: "系统最怕的不是炸弹，是有人知道。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "会有人死吗？" },
        { t: "narr", text: "她沉默了两秒。" },
        { t: "say", who: "akari", ex: "tired", text: "冷却系统故障，第七区会停电。第七区有三家医院。" },
        { t: "say", who: "akari", ex: "determined", text: "……但每年被系统「优化」掉的人，比这多得多。" },
        { t: "say", who: "ritsu", ex: "think", text: "（这就是代价。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（用一些人的命，换另一些人知道真相的权利。）" },
        { t: "choice", text: "你要怎么做？", options: [
          { text: "加入行动。我来负责进入核心层。", set: { freedom: 3, order: -2, humanity: -1 }, aff: { akari: { trust: 3 } }, flag: "joined_ash" },
          { text: "拒绝。但我不会告发你们。", set: { humanity: 2, freedom: 1 }, aff: { akari: { understanding: 2 } }, flag: "refused_ash" },
          { text: "离开，然后通知冬月朔。", set: { order: 3, freedom: -2 }, aff: { akari: { trust: -3 }, saku: { trust: 2 } }, flag: "warned_saku" }
        ] },
        { t: "if", cond: "flags.joined_ash", then: "am13_ch09_scene002", else: "am13_ch09_scene003" }
      ]
    },

    am13_ch09_scene002: {
      bg: "bg_flooded_street",
      bgm: "bgm_reset",
      amb: "amb_static",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "narr", text: "四月二十日，21:40。" },
        { t: "narr", text: "雨下得很大。系统没有预告这场雨——它已经忙不过来了。" },
        { t: "cg", id: "cg19_arson" },
{ t: "cg", id: "cg29_flooded_old" },
                { t: "narr", text: "数据中心的外墙在冒白烟。冷却管道被切开的那一刻，整栋楼发出一声很低的呻吟。" },
        { t: "say", who: "akari", ex: "laugh", text: "成了！律，走！" },
        { t: "narr", text: "我们冲进地下通道。警报声追在身后，像一群被惊动的鸟。" },
        { t: "narr", text: "然后我听见了另一个声音。" },
{ t: "cg", id: null },
                { t: "narr", text: "很远的地方，有玻璃碎裂的声音。然后是尖叫。" },
        { t: "say", who: "ritsu", ex: "fear", text: "……第七区。" },
        { t: "say", who: "akari", ex: "worried", text: "别回头。回头就来不及了。" },
        { t: "narr", text: "我没有回头。我一直跑到核心层的门前。" },
        { t: "narr", text: "但我一直记得那个声音。" },
        { t: "cg", id: null },
        { t: "flag", name: "arson_night" },
        { t: "set", vars: { humanity: -2, order: -2 } },
        { t: "jump", to: "am13_ch09_scene004" }
      ]
    },

    am13_ch09_scene003: {
      bg: "bg_office",
      bgm: "bgm_order",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "管理局，第三问询室。墙是白的，桌子是白的，连空气都像是白的。" },
        { t: "show", who: "saku", ex: "tired", pos: "center" },
        { t: "say", who: "saku", ex: "tired", text: "你说灰烬协议要在明天动手。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "嗯。" },
        { t: "say", who: "saku", ex: "neutral", text: "你知道这意味着什么吗。他们会全部被捕，包括那个红头发的女孩。" },
{ t: "cg", id: "cg20_order_cost" },
                { t: "say", who: "ritsu", ex: "sad", text: "我知道。" },
        { t: "say", who: "saku", ex: "think", text: "……你为什么告诉我？" },
        { t: "say", who: "ritsu", ex: "tired", text: "因为第七区有三家医院。" },
        { t: "narr", text: "他看着我，看了很久。然后他从抽屉里拿出一份空白的表格。" },
{ t: "cg", id: null },
                { t: "say", who: "saku", ex: "neutral", text: "明天下午四点，核心层维护。我会在门口。" },
        { t: "say", who: "saku", ex: "soft", text: "如果你要来，就从 B 通道进。那里没有摄像头。" },
        { t: "flag", name: "saku_opened_door" },
        { t: "set", vars: { order: 2, truth: 1 } },
        { t: "jump", to: "am13_ch09_scene004" }
      ]
    },

    am13_ch09_scene004: {
      bg: "bg_rooftop_night",
      bgm: "bgm_dread",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "四月二十日，23:59。" },
        { t: "narr", text: "我在天台上等她。她来得很慢，像是走了很远的路。" },
        { t: "show", who: "nagi", ex: "sad", pos: "center" },
        { t: "say", who: "nagi", ex: "sad", text: "你身上有烟味。" },
        { t: "say", who: "ritsu", ex: "tired", text: "……嗯。" },
{ t: "cg", id: "cg23_before_end" },
                { t: "say", who: "nagi", ex: "empty", text: "明天，天泷会做最后一次判断。" },
        { t: "say", who: "nagi", ex: "neutral", text: "如果它认为这一页写坏了，它会把整页撕掉。" },
        { t: "say", who: "ritsu", ex: "worried", text: "撕掉之后呢？" },
        { t: "say", who: "nagi", ex: "soft", text: "重新写。从第一页开始写。写到第十三页，再撕掉。" },
{ t: "cg", id: null },
                { t: "say", who: "nagi", ex: "cry", text: "已经十二次了，律。" },
        { t: "say", who: "ritsu", ex: "fear", text: "……" },
        { t: "say", who: "nagi", ex: "sad", text: "每一次，你都会在最后关头做同一个选择。" },
        { t: "say", who: "nagi", ex: "empty", text: "每一次，你都会失败。" },
        { t: "say", who: "ritsu", ex: "determined", text: "那这一次呢？" },
        { t: "say", who: "nagi", ex: "soft", text: "这一次，你手上有第十三页。" },
        { t: "narr", text: "她把那页空白的纸放进我手里。纸是凉的，摸起来像雨。" },
        { t: "say", who: "nagi", ex: "soft", text: "写什么，由你决定。" },
        { t: "say", who: "nagi", ex: "sad", text: "但不管你写什么……我都会记得你。" },
        { t: "flag", name: "ch09_done" },
        { t: "jump", to: "am13_ch09_scene005" }
      ]
    },

    am13_ch09_scene005: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch10" }
      ]
    }
  }
};

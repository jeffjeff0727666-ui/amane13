/**
 * ch01.js — 第一章　没有阴天的城市
 */
export default {
  id: "ch01",
  title: "第一章　没有阴天的城市",
  start: "am13_ch01_scene001",
  scenes: {
    am13_ch01_scene001: {
      bg: "bg_classroom_day",
      bgm: "bgm_daily",
      amb: "amb_city",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 01", text: "没有阴天的城市", sub: "THE CITY WITHOUT CLOUDS" },
        { t: "narr", text: "四月三日。晴（预定）。" },
        { t: "narr", text: "黑板上方的电子钟显示 08:12。值日生正在擦黑板，粉笔灰被吸进墙上的静电场，一粒也没有落到地上。" },
        { t: "say", text: "「今天下午 17:00 有一分钟的调节雨。请各位同学留在室内，不要淋雨。」" },
        { t: "say", text: "「另外，本周的心理评估请在周五前完成。系统会根据结果为大家调整学习强度。」" },
        { t: "narr", text: "全班安静地点头。没有人问为什么，也没有人问如果不做会怎样。" },
        { t: "say", who: "ritsu", ex: "think", text: "（十七点整。昨天也是十七点整。前天也是。）" },
        { t: "narr", text: "我翻开笔记本，在空白处写下：『4/2，降雨 16:59。提前一分钟。』" },
        { t: "narr", text: "然后我盯着这行字看了很久，久到笔尖在纸上洇出一个小小的墨点。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "（一分钟能改变什么呢。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（……能证明世界会写错字。）" },
        { t: "narr", text: "午休时，我在走廊尽头看见那个银白色的身影。" },
        { t: "show", who: "nagi", ex: "soft", pos: "right" },
        { t: "say", who: "nagi", ex: "soft", text: "你在记笔记。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "你看得见我在写什么？" },
        { t: "say", who: "nagi", ex: "smile", text: "看不见。但我知道你在写什么。你每次都写。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "每次。" },
        { t: "say", who: "nagi", ex: "neutral", text: "嗯。你写到第七次的时候，笔会断。" },
        { t: "narr", text: "她说完就笑了。那个笑很轻，像怕惊动什么。" },
        { t: "say", who: "nagi", ex: "soft", text: "我先走了。今天有人会来找你。" },
        { t: "say", who: "ritsu", ex: "worried", text: "谁？" },
        { t: "say", who: "nagi", ex: "sad", text: "一个穿深蓝色制服的人。她会问你很多问题，然后假装相信你的回答。" },
        { t: "hide", who: "nagi" },
        { t: "sfx", id: "sfx_chime" },
        { t: "narr", text: "下午三点，教室后门被推开。" },
        { t: "show", who: "saku", ex: "neutral", pos: "center" },
        { t: "say", who: "saku", ex: "neutral", text: "久世律同学。我是管理局的冬月朔。占用你十分钟。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……管理局？" },
        { t: "say", who: "saku", ex: "neutral", text: "例行问询。最近一周，你在城市数据里出现了十三次「位置不一致」。" },
        { t: "say", who: "saku", ex: "think", text: "系统记录你在教室，但你的人脸识别出现在天台。系统记录你在家，但你的人脸识别出现在地下三层。" },
        { t: "say", who: "ritsu", ex: "worried", text: "……我没有去过地下三层。" },
        { t: "say", who: "saku", ex: "neutral", text: "我知道。所以我才来问你，而不是直接带你走。" },
        { t: "say", who: "saku", ex: "soft", text: "你最近，有没有看见什么别人看不见的东西？" },
        { t: "choice", text: "你要怎么回答？", options: [
          { text: "如实说出白鷺凪的存在。", set: { truth: 2, order: -1 }, aff: { saku: { trust: 1 } }, flag: "told_saku_nagi" },
          { text: "说自己只是压力大，睡不好。", set: { order: 1 }, aff: { saku: { understanding: 1 } }, flag: "hid_nagi" },
          { text: "反问她：你相信这个世界上有人被删掉过吗？", set: { truth: 1, freedom: 1 }, aff: { saku: { trust: 1, understanding: 1 } }, flag: "asked_saku_deleted" }
        ] },
        { t: "if", cond: "flags.asked_saku_deleted", then: "am13_ch01_scene001b", else: "am13_ch01_scene002" }
      ]
    },

    am13_ch01_scene001b: {
      bg: "bg_classroom_day",
      bgm: "bgm_order",
      amb: "amb_city",
      lines: [
        { t: "say", who: "saku", ex: "surprise", text: "……" },
        { t: "say", who: "saku", ex: "tired", text: "这个问题，我不能回答。" },
        { t: "say", who: "saku", ex: "neutral", text: "但我可以告诉你一件事：管理局每年会收到大约四千份「亲属不存在」的申诉。" },
        { t: "say", who: "saku", ex: "empty", text: "全部被判定为集体幻觉。" },
        { t: "say", who: "ritsu", ex: "worried", text: "你相信那个判定吗？" },
        { t: "say", who: "saku", ex: "tired", text: "……我负责执行它。" },
        { t: "say", who: "saku", ex: "neutral", text: "四月八日，下午四点，管理局第三问询室。别迟到。" },
        { t: "flag", name: "saku_question" },
        { t: "jump", to: "am13_ch01_scene002" }
      ]
    },

    am13_ch01_scene002: {
      bg: "bg_street_rain",
      bgm: "bgm_daily",
      amb: "amb_city",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "narr", text: "16:58。放学的人流沿着天桥往地铁站移动，像一条被设定好方向的河。" },
        { t: "narr", text: "我站在便利店的屋檐下，看着天空。云层很薄，太阳还挂在楼缝里。" },
        { t: "say", who: "ritsu", ex: "think", text: "（17:00。还有两分钟。）" },
        { t: "narr", text: "16:59。" },
        { t: "sfx", id: "sfx_echo" },
        { t: "narr", text: "第一滴雨落在我的手背上。" },
        { t: "fx", name: "flash" },
        { t: "weather", type: "rain" },
        { t: "narr", text: "然后是一整片。雨声在零点几秒内覆盖了整条街，行人们不慌不忙地撑开统一发放的透明伞。" },
{ t: "cg", id: "cg14_empty_seat" },
                { t: "say", who: "ritsu", ex: "surprise", text: "……又提前了。" },
        { t: "show", who: "nagi", ex: "soft", pos: "right" },
        { t: "say", who: "nagi", ex: "soft", text: "你站在雨里。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "我在等它。" },
{ t: "cg", id: null },
                { t: "say", who: "nagi", ex: "think", text: "等一场被安排好的雨？" },
        { t: "say", who: "ritsu", ex: "determined", text: "等它出错。" },
        { t: "narr", text: "她看着我，眼睛里有一种很奇怪的东西——不是惊讶，更像是确认。" },
        { t: "say", who: "nagi", ex: "soft", text: "律。你知道这座城市为什么没有阴天吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "因为天气是被管理的。" },
        { t: "say", who: "nagi", ex: "sad", text: "不是。因为阴天会让人抬头。" },
        { t: "say", who: "nagi", ex: "soft", text: "抬头的人会看见云在动，会想到云后面还有东西。会开始想「为什么」。" },
        { t: "say", who: "nagi", ex: "neutral", text: "所以这座城市只下一分钟的雨。刚好够把灰尘冲掉，不够让人抬头太久。" },
        { t: "narr", text: "雨落在她的头发上，却没有把她打湿。" },
        { t: "choice", text: "你要怎么做？", options: [
          { text: "把伞递给她。", set: { nagiTrust: 2, humanity: 1 }, aff: { nagi: { trust: 1, understanding: 1 } }, flag: "gave_umbrella" },
          { text: "问她：你到底是不是人？", set: { truth: 2 }, aff: { nagi: { trust: 1 } }, echo: "e02", flag: "asked_nagi_human" },
          { text: "转身回家。今天已经够奇怪了。", set: { order: 1 }, aff: { nagi: { trust: -1 } }, flag: "left_nagi" }
        ] },
        { t: "if", cond: "flags.asked_nagi_human", then: "am13_ch01_scene002b", else: "am13_ch01_scene003" }
      ]
    },

    am13_ch01_scene002b: {
      bg: "bg_street_rain",
      bgm: "bgm_nagi",
      amb: "amb_rain_soft",
      weather: "rain",
      lines: [
        { t: "say", who: "nagi", ex: "surprise", text: "……" },
        { t: "say", who: "nagi", ex: "soft", text: "这个问题，你是第三次问我了。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "第三次？" },
        { t: "say", who: "nagi", ex: "neutral", text: "第一次你问完就哭了。第二次你问完就跑了。这一次你只是站着。" },
        { t: "say", who: "nagi", ex: "sad", text: "……有进步。" },
        { t: "say", who: "ritsu", ex: "worried", text: "回答我。" },
        { t: "say", who: "nagi", ex: "empty", text: "我不是人。" },
        { t: "say", who: "nagi", ex: "soft", text: "但我也不是「不是人」。" },
        { t: "say", who: "nagi", ex: "neutral", text: "我是一片没有被删干净的东西。你可以在下雨的时候看见我，因为下雨的时候，系统会有一点忙。" },
        { t: "echo", id: "e02" },
        { t: "set", vars: { truth: 1 } },
        { t: "jump", to: "am13_ch01_scene003" }
      ]
    },

    am13_ch01_scene003: {
      bg: "bg_bedroom_night",
      bgm: "bgm_memory",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "21:30。雨在 17:01 停了。城市恢复了它精确的干燥。" },
        { t: "show", who: "ion", ex: "smile", pos: "center" },
        { t: "say", who: "ion", ex: "smile", text: "欢迎回来。今天有您的邮件，来自织天计划研究所。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "研究所？" },
        { t: "say", who: "ion", ex: "neutral", text: "发件人：御影澄玲。主题：关于你上周的脑波数据。" },
        { t: "say", who: "ritsu", ex: "think", text: "……我不认识这个人。" },
        { t: "say", who: "ion", ex: "soft", text: "她说，如果你不回信，她会亲自来。" },
        { t: "narr", text: "我坐在床沿，把那条没有发件人的信息又看了一遍。" },
        { t: "narr", text: "『AMANE-13 / 第十三页 / 不要相信第七次的日落。』" },
        { t: "say", who: "ritsu", ex: "determined", text: "（第七次……那前面六次呢。）" },
        { t: "say", who: "ritsu", ex: "neutral", text: "依音。帮我查一个词。" },
        { t: "say", who: "ion", ex: "neutral", text: "请说。" },
        { t: "say", who: "ritsu", ex: "worried", text: "「残响记录」。" },
        { t: "sfx", id: "sfx_glitch" },
        { t: "fx", name: "glitch" },
        { t: "say", who: "ion", ex: "empty", text: "……检索中。" },
        { t: "say", who: "ion", ex: "empty", text: "……检索中。" },
        { t: "say", who: "ion", ex: "fear", text: "律先生。我的检索请求被拦截了。" },
        { t: "say", who: "ion", ex: "fear", text: "拦截来源不是网络防火墙。是……我自己的核心协议。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "什么意思？" },
        { t: "say", who: "ion", ex: "sad", text: "意思是，有人不想让我知道。" },
        { t: "say", who: "ion", ex: "soft", text: "……也不想让你知道。" },
        { t: "mail", id: "mail02" },
        { t: "flag", name: "ch01_done" },
        { t: "jump", to: "am13_ch01_scene004" }
      ]
    },

    am13_ch01_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 600 },
        { t: "chapter", id: "ch02" }
      ]
    }
  }
};

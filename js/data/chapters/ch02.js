/**
 * ch02.js — 第二章　不存在的人
 */
export default {
  id: "ch02",
  title: "第二章　不存在的人",
  start: "am13_ch02_scene001",
  scenes: {
    am13_ch02_scene001: {
      bg: "bg_classroom_rain",
      bgm: "bgm_daily",
      amb: "amb_city",
      weather: "rain",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 02", text: "不存在的人", sub: "THE PERSON WHO ISN'T" },
        { t: "narr", text: "四月五日。预报说今天无雨。但窗户上一直在滴水。" },
        { t: "narr", text: "系统把这场雨标记为「局部湿度异常」，并在十分钟后把它从市民终端上删掉了。" },
        { t: "say", who: "ritsu", ex: "think", text: "（雨可以删。人呢。）" },
        { t: "narr", text: "我在教室后墙的合影前站了很久。" },
        { t: "narr", text: "二年 A 班，三十一人。照片上每个人都站得很整齐，笑得很标准。" },
        { t: "narr", text: "第三排最右边，有一个位置空着。不是没有人站，是那块图像被剪掉了——边缘留着剪刀的齿痕。" },
        { t: "explore", id: "exp_classroom" },
        { t: "narr", text: "我把教室里能翻的地方都翻了一遍。结果是：这个世界很干净。" },
        { t: "narr", text: "干净得像有人拿着抹布，一寸一寸擦过。" },
        { t: "say", who: "ritsu", ex: "determined", text: "（但剪刀的痕迹擦不掉。）" },
        { t: "jump", to: "am13_ch02_scene002" }
      ]
    },

    am13_ch02_scene002: {
      bg: "bg_classroom_day",
      bgm: "bgm_order",
      amb: "amb_corridor",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "我问了七个人。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你记得班里有个银白色头发的女生吗？" },
        { t: "say", text: "「银白色？我们班没有染发的人吧。」" },
        { t: "say", text: "「你是不是最近没睡好？要不要去做个心理评估？」" },
        { t: "say", text: "「白鷺？那是姓吗？听起来像个地名。」" },
        { t: "narr", text: "第七个人是班长。她想了很久，然后说：「我们班一直是三十人。」" },
        { t: "say", who: "ritsu", ex: "think", text: "（照片上有三十一个位置。）" },
        { t: "narr", text: "放学后，我在校门口被一个穿白大褂的人拦住了。" },
        { t: "show", who: "sumire", ex: "neutral", pos: "center" },
        { t: "say", who: "sumire", ex: "neutral", text: "久世律。我是御影澄玲。我给你发过邮件。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "研究所的人，跑到学校门口来堵我？" },
        { t: "say", who: "sumire", ex: "think", text: "严格来说，我不是来堵你的。我是来确认一件事。" },
        { t: "say", who: "sumire", ex: "neutral", text: "你最近，是不是在找一个「不存在的人」？" },
        { t: "say", who: "ritsu", ex: "worried", text: "……你怎么知道。" },
        { t: "say", who: "sumire", ex: "sad", text: "因为我也在找。" },
        { t: "say", who: "sumire", ex: "neutral", text: "我找了她十二年。" },
        { t: "narr", text: "她从口袋里拿出一张折叠过很多次的纸。纸上是一个女孩的素描，银白色长发，眼睛画得很用力。" },
        { t: "say", who: "sumire", ex: "soft", text: "她叫白鷺凪。十七岁。十二年前死于一场「不存在的实验」。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……死了？" },
        { t: "say", who: "sumire", ex: "sad", text: "档案上是这么写的。可我上周在实验室的监控里，看见她站在你身后。" },
        { t: "choice", text: "你要告诉她多少？", options: [
          { text: "全部。包括她说过的话。", set: { truth: 2 }, aff: { sumire: { trust: 2, understanding: 1 } }, flag: "told_sumire_all" },
          { text: "只说她确实存在，别的不提。", set: { truth: 1, order: 1 }, aff: { sumire: { trust: 1 } }, flag: "told_sumire_part" },
          { text: "反问她：你为什么会相信一个高中生？", set: { truth: 1 }, aff: { sumire: { understanding: 2 } }, flag: "tested_sumire" }
        ] },
        { t: "say", who: "sumire", ex: "think", text: "……我明白了。" },
        { t: "say", who: "sumire", ex: "neutral", text: "四月十日，来研究所第 3 实验层。我会给你看一样东西。" },
        { t: "say", who: "sumire", ex: "sad", text: "看完之后，你可以选择忘掉。真的可以。我们有这个技术。" },
        { t: "hide", who: "sumire" },
        { t: "jump", to: "am13_ch02_scene003" }
      ]
    },

    am13_ch02_scene003: {
      bg: "bg_rooftop_dusk",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "天台。她已经在那里了，像从来没有离开过。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "你今天问了很多问题。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你知道我会问。" },
        { t: "say", who: "nagi", ex: "smile", text: "我知道你会问，但我不知道答案会不会一样。" },
        { t: "say", who: "ritsu", ex: "worried", text: "凪。御影澄玲说你十二年前就死了。" },
        { t: "narr", text: "她没有立刻回答。风把她的头发吹到脸上，她伸手拨开，动作很慢。" },
        { t: "say", who: "nagi", ex: "soft", text: "嗯。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……就这样？" },
        { t: "say", who: "nagi", ex: "neutral", text: "你想要我否认吗？" },
        { t: "say", who: "nagi", ex: "sad", text: "律，我不是不知道自己是什么。我只是不知道该怎么跟你解释，才不会吓到你。" },
        { t: "say", who: "nagi", ex: "soft", text: "而且……你每次被吓到，就会忘得更快。" },
        { t: "say", who: "ritsu", ex: "think", text: "忘记。又是忘记。" },
        { t: "say", who: "ritsu", ex: "determined", text: "那我这次不忘记。你说。" },
        { t: "say", who: "nagi", ex: "surprise", text: "……" },
        { t: "say", who: "nagi", ex: "cry", text: "你每次都说这句。" },
        { t: "say", who: "nagi", ex: "sad", text: "然后每次都忘。" },
        { t: "narr", text: "她背过身去，肩膀在很轻地抖。我想伸手，手停在半空。" },
        { t: "choice", text: "你要怎么做？", options: [
          { text: "抱住她。", set: { nagiTrust: 2, humanity: 1 }, aff: { nagi: { trust: 2, understanding: 1 } }, flag: "hug_nagi" },
          { text: "站在她身后，等她说完。", set: { nagiTrust: 1 }, aff: { nagi: { trust: 1, understanding: 2 } }, flag: "waited_nagi" },
          { text: "问她：要怎么样，你才能不用再等？", set: { truth: 2, freedom: 1 }, aff: { nagi: { trust: 2, determination: 1 } }, flag: "asked_end_nagi" }
        ] },
        { t: "if", cond: "flags.asked_end_nagi", then: "am13_ch02_scene003b", else: "am13_ch02_scene004" }
      ]
    },

    am13_ch02_scene003b: {
      bg: "bg_rooftop_dusk",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      lines: [
        { t: "say", who: "nagi", ex: "surprise", text: "……" },
        { t: "say", who: "nagi", ex: "soft", text: "有。" },
        { t: "say", who: "nagi", ex: "neutral", text: "把第十三页写完。" },
        { t: "say", who: "ritsu", ex: "think", text: "第十三页？" },
        { t: "say", who: "nagi", ex: "sad", text: "现在还不能说。说出来，它就会变成「已发生」。" },
        { t: "say", who: "nagi", ex: "soft", text: "你只要记住：有一天你会看到一页空白。那不是遗漏，是留给你的位置。" },
        { t: "flag", name: "heard_page13" },
        { t: "jump", to: "am13_ch02_scene004" }
      ]
    },

    am13_ch02_scene004: {
      bg: "bg_bedroom_night",
      bgm: "bgm_memory",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "回家路上，我一直在想一件事：如果一个人可以从所有人的记忆里被删掉，那她还算不算「存在过」？" },
        { t: "narr", text: "如果答案是「不算」，那么我现在记得她，是不是说明我坏掉了。" },
        { t: "narr", text: "如果答案是「算」，那么这座城市里，还有多少被删掉的人，正在雨里站着。" },
        { t: "show", who: "ion", ex: "worried", pos: "center" },
        { t: "say", who: "ion", ex: "worried", text: "律先生，您今天的心率有 47 次异常波动。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "依音。如果有一个人，全世界只有你看得见，你会怎么办？" },
        { t: "say", who: "ion", ex: "think", text: "我会先确认她是不是真的。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "怎么确认？" },
        { t: "say", who: "ion", ex: "soft", text: "让她说一件只有她知道的事。如果说得出来，那她就是真的。" },
        { t: "say", who: "ion", ex: "sad", text: "……因为编造的东西，说不出细节。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "这是谁教你的？" },
        { t: "say", who: "ion", ex: "empty", text: "不知道。好像一直都在。" },
        { t: "sfx", id: "sfx_chime" },
        { t: "narr", text: "终端亮了。发件人：冬月朔。主题：四月八日，第三问询室。" },
        { t: "mail", id: "mail04" },
        { t: "flag", name: "ch02_done" },
        { t: "jump", to: "am13_ch02_scene005" }
      ]
    },

    am13_ch02_scene005: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch03" }
      ]
    }
  }
};

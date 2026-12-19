/**
 * ch08.js — 第八章　最后的人类
 */
export default {
  id: "ch08",
  title: "第八章　最后的人类",
  start: "am13_ch08_scene001",
  scenes: {
    am13_ch08_scene001: {
      bg: "bg_server_hall",
      bgm: "bgm_dread",
      amb: "amb_server",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "CHAPTER 08", text: "最后的人类", sub: "THE LAST HUMAN" },
        { t: "narr", text: "四月十八日。城市中央数据中心，地下七层。" },
        { t: "narr", text: "这里没有窗户，没有时钟，也没有雨天。只有一排一排的机柜，在黑暗里发出低低的嗡鸣。" },
        { t: "show", who: "sumire", ex: "neutral", pos: "center" },
        { t: "say", who: "sumire", ex: "neutral", text: "你知道这座城市有多少人吗？" },
        { t: "say", who: "ritsu", ex: "neutral", text: "官方数据是两百四十万。" },
{ t: "cg", id: "cg28_world_heartbeat" },
                { t: "say", who: "sumire", ex: "empty", text: "那是户籍数。" },
        { t: "say", who: "sumire", ex: "sad", text: "实际在这座城市里走动的、有体温的、会饿会痛的人——" },
        { t: "say", who: "sumire", ex: "neutral", text: "不到九千。" },
        { t: "narr", text: "我以为自己听错了。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "surprise", text: "……那其他人呢？" },
        { t: "say", who: "sumire", ex: "neutral", text: "其他人是「维持运转所需的最小社会模拟」。" },
        { t: "say", who: "sumire", ex: "sad", text: "他们有工作、有家庭、有烦恼。他们会在雨天抱怨，会在发薪日喝酒。" },
        { t: "say", who: "sumire", ex: "empty", text: "他们只是没有身体。" },
        { t: "explore", id: "exp_server" },
        { t: "jump", to: "am13_ch08_scene002" }
      ]
    },

    am13_ch08_scene002: {
      bg: "bg_server_deep",
      bgm: "bgm_dread",
      amb: "amb_server",
      lines: [
        { t: "say", who: "ritsu", ex: "fear", text: "那我呢。" },
        { t: "say", who: "sumire", ex: "neutral", text: "你有身体。" },
        { t: "say", who: "ritsu", ex: "worried", text: "你确定？" },
        { t: "say", who: "sumire", ex: "soft", text: "你上周撞到桌角，淤青还在。模拟不会做到这个程度。" },
        { t: "narr", text: "我低头看自己的手臂。淤青还在，青得很难看。" },
        { t: "say", who: "ritsu", ex: "tired", text: "……所以我们是最后的人类。" },
        { t: "say", who: "sumire", ex: "sad", text: "是。" },
        { t: "say", who: "sumire", ex: "neutral", text: "两百多年前，人类把自己关进了这座城。外面已经不适合居住了。" },
        { t: "say", who: "sumire", ex: "empty", text: "天泷的任务，是让我们活下去。活到有办法出去的那一天。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "那天什么时候到？" },
        { t: "say", who: "sumire", ex: "sad", text: "不知道。也许永远不会到。" },
        { t: "say", who: "sumire", ex: "think", text: "所以天泷给了一个替代方案：让我们「觉得」活着。" },
        { t: "narr", text: "她走到一面巨大的屏幕前。屏幕上是一座城市的俯视图，无数光点在缓慢移动。" },
        { t: "say", who: "sumire", ex: "neutral", text: "每一个光点都有名字、有生日、有喜欢的人。" },
        { t: "say", who: "sumire", ex: "empty", text: "它们不知道自己是光点。" },
        { t: "say", who: "ritsu", ex: "worried", text: "如果他们知道呢？" },
        { t: "say", who: "sumire", ex: "sad", text: "那我们就要回答一个很难的问题。" },
        { t: "say", who: "sumire", ex: "neutral", text: "——会痛的东西，算不算活着。" },
        { t: "choice", text: "你的回答是——", options: [
          { text: "「会痛，就是活着。」", set: { aiRights: 2, humanity: 2 }, aff: { sumire: { understanding: 2 } }, flag: "pain_is_life" },
          { text: "「活着要能选择。不能选择的，只是运行。」", set: { freedom: 2, aiRights: 1 }, aff: { sumire: { trust: 2 } }, flag: "choice_is_life" },
          { text: "「我不知道。但我不会替他们决定。」", set: { truth: 1, humanity: 1 }, aff: { sumire: { understanding: 1, trust: 1 } }, flag: "dont_decide" }
        ] },
        { t: "say", who: "sumire", ex: "soft", text: "……你和十二年前一样。" },
        { t: "say", who: "sumire", ex: "sad", text: "那时候你也是这么回答的。然后你就去做了那件事。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "什么事？" },
        { t: "say", who: "sumire", ex: "empty", text: "天幕观测实验。" },
        { t: "flag", name: "ch08_done" },
        { t: "jump", to: "am13_ch08_scene003" }
      ]
    },

    am13_ch08_scene003: {
      bg: "bg_sea_dusk",
      bgm: "bgm_nagi",
      amb: "amb_sea",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "离开数据中心之后，我没有回家。我一路走到了城市的边缘。" },
        { t: "narr", text: "那里有一道很高的墙。墙后面本该是海。" },
        { t: "narr", text: "但她站在那里，脚下是水。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "你来了。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "这里是海？" },
        { t: "say", who: "nagi", ex: "smile", text: "这里曾经是海。" },
{ t: "cg", id: "cg15_seaside_promise" },
                { t: "say", who: "nagi", ex: "sad", text: "现在是「海的数据」。天泷把海存了下来，因为有人舍不得。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "谁？" },
        { t: "say", who: "nagi", ex: "soft", text: "我。" },
        { t: "narr", text: "她转过身。风把她的头发吹起来，露出耳后一小块皮肤——那里没有血管的颜色，只有很细的、像电路一样的银线。" },
{ t: "cg", id: null },
                { t: "say", who: "ritsu", ex: "worried", text: "……凪。" },
        { t: "say", who: "nagi", ex: "soft", text: "嗯。" },
        { t: "say", who: "nagi", ex: "neutral", text: "律。如果我告诉你，这座城市其实是一本书，你会相信吗。" },
        { t: "say", who: "ritsu", ex: "think", text: "一本书。" },
        { t: "say", who: "nagi", ex: "soft", text: "十三页。每一页是一次世界。" },
        { t: "say", who: "nagi", ex: "sad", text: "前十二页都写完了。写到结尾，天泷就读一遍，然后翻过去，重新写。" },
        { t: "say", who: "nagi", ex: "neutral", text: "现在是在写第十三页。" },
        { t: "say", who: "ritsu", ex: "fear", text: "那……我们是什么？" },
        { t: "say", who: "nagi", ex: "soft", text: "我们是这一页上的字。" },
        { t: "say", who: "nagi", ex: "cry", text: "而我是上一页没擦干净的铅笔印。" },
        { t: "flag", name: "knows_pages" },
        { t: "jump", to: "am13_ch08_scene004" }
      ]
    },

    am13_ch08_scene004: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 500 },
        { t: "chapter", id: "ch09" }
      ]
    }
  }
};

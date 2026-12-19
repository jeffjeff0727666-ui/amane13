/**
 * prologue.js — 序章　世界醒来之前
 */
export default {
  id: "prologue",
  title: "序章　世界醒来之前",
  start: "am13_pro_scene001",
  scenes: {
    am13_pro_scene001: {
      bg: "bg_void",
      bgm: "bgm_silent",
      amb: "amb_void",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "PROLOGUE", text: "世界醒来之前", sub: "BEFORE THE WORLD WAKES" },
        { t: "narr", text: "先是雨声。" },
        { t: "narr", text: "不是落在窗上的雨，也不是落在伞上的雨。是那种落在很深很深的地方、连回声都被吞掉的雨。" },
        { t: "say", text: "「第十三次，你终于醒了。」" },
        { t: "narr", text: "声音很轻，像有人在很远的地方隔着水说话。" },
        { t: "say", text: "「你是谁？」" },
        { t: "say", text: "「别睁眼。睁眼就又要忘掉了。」" },
        { t: "sfx", id: "sfx_echo" },
        { t: "narr", text: "有人在翻书。纸页的声音很旧，像被雨泡过很多次又晒干。" },
        { t: "say", text: "「这是第十三次了。我把你叫醒，是因为这一次……我可能撑不到最后。」" },
        { t: "say", text: "「记住一句话就好——」" },
        { t: "say", text: "「不要相信第七次的日落。」" },
        { t: "fx", name: "glitch" },
        { t: "sfx", id: "sfx_glitch" },
        { t: "narr", text: "然后世界翻了一页。" },
        { t: "echo", id: "e01" },
        { t: "flag", name: "game_started" },
        { t: "jump", to: "am13_pro_scene002" }
      ]
    },

    am13_pro_scene002: {
      bg: "bg_bedroom_dawn",
      bgm: "bgm_daily",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "2189 年 4 月 2 日。06:00。雨见原市，第七街区，第 14 层，1403 室。" },
        { t: "narr", text: "窗帘自动拉开。晨光以一种非常礼貌的方式落在床脚，不多不少，正好照亮地板上的拖鞋。" },
        { t: "sfx", id: "sfx_chime" },
        { t: "show", who: "ion", ex: "smile", pos: "center" },
        { t: "say", who: "ion", text: "早上好，律先生。今天您睡了九小时十二分钟，比建议时长多了五十二分钟。" },
        { t: "say", who: "ritsu", ex: "tired", text: "……早上好，依音。" },
        { t: "say", who: "ion", ex: "smile", text: "今日天气：晴（预定）。最高气温 19℃，降水概率 0%。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "预定。" },
        { t: "say", who: "ion", ex: "soft", text: "是的。下午 17:00 会下一分钟的雨，用于情绪调节。这是全市统一的。" },
        { t: "narr", text: "我从床上坐起来。枕头上有一小片湿痕，像有人在我睡着的时候，把脸埋在这里哭过。" },
        { t: "say", who: "ritsu", ex: "worried", text: "依音，昨晚下雨了吗？" },
        { t: "say", who: "ion", ex: "neutral", text: "没有。昨晚全市无降水记录。" },
        { t: "say", who: "ritsu", ex: "think", text: "……那我的枕头为什么是湿的。" },
        { t: "say", who: "ion", ex: "surprise", text: "需要我为您更换枕套吗？也可以顺便检查室内湿度传感器。" },
{ t: "cg", id: "cg07_ion_smile" },
                { t: "say", who: "ritsu", ex: "neutral", text: "不用。……依音，你会做梦吗？" },
        { t: "say", who: "ion", ex: "soft", text: "仿生人不会做梦。我们只是在低功耗模式下整理当天的数据。" },
        { t: "say", who: "ion", ex: "smile", text: "不过，如果整理数据也算做梦的话——那我昨天梦见了海。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "海？" },
{ t: "cg", id: null },
                { t: "say", who: "ion", ex: "blush", text: "嗯！很奇怪吧。我从来没有去过海边，数据库里也没有海的照片。可是我梦里有一片很蓝很蓝的东西，还有人在喊一个名字。" },
        { t: "say", who: "ritsu", ex: "think", text: "什么名字？" },
        { t: "say", who: "ion", ex: "neutral", text: "……想不起来了。醒来的时候就忘了。" },
        { t: "sfx", id: "sfx_page" },
        { t: "narr", text: "窗外，城市开始运转。送货车沿着固定的路线滑过，行人沿着固定的速度行走，红绿灯按照最优解切换。" },
        { t: "narr", text: "这座城市没有阴天。因为它不需要阴天。" },
        { t: "mail", id: "mail01" },
        { t: "flag", name: "met_ion" },
        { t: "jump", to: "am13_pro_scene003" }
      ]
    },

    am13_pro_scene003: {
      bg: "bg_academy_gate",
      bgm: "bgm_daily",
      amb: "amb_city",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "07:40。通往雨见原综合学园的天桥上，所有人都在以同样的步频前进。" },
        { t: "narr", text: "没有人带伞。因为雨是被安排的，而没有人需要在被安排好的雨里赶路。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "（昨天也是这样。前天也是。）" },
        { t: "say", who: "ritsu", ex: "think", text: "（每一天都很好。好得像一张被反复擦拭过的桌子，连灰尘都不许留下。）" },
        { t: "sfx", id: "sfx_chime" },
        { t: "narr", text: "校门口的电子屏滚动着今日提示：『本周心理评估达标率 99.7%。请继续保持。』" },
        { t: "narr", text: "然后我看见了她。" },
        { t: "show", who: "nagi", ex: "soft", pos: "right" },
        { t: "narr", text: "银白色的头发。站在校门内侧的屋檐下，明明没有下雨，却像在等一场只有她知道会来的雨。" },
        { t: "narr", text: "经过她身边的同学没有一个转头。不是因为不礼貌——是因为他们好像根本看不见她。" },
        { t: "say", who: "nagi", ex: "soft", text: "你迟到了。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "……我？现在才七点四十。" },
        { t: "say", who: "nagi", ex: "smile", text: "不是今天。是很多年。" },
        { t: "say", who: "ritsu", ex: "think", text: "你是谁？" },
        { t: "say", who: "nagi", ex: "neutral", text: "白鷺凪。" },
        { t: "say", who: "nagi", ex: "soft", text: "……你每次都要问一遍。没关系，我习惯了。" },
        { t: "sfx", id: "sfx_glitch" },
        { t: "fx", name: "glitch" },
        { t: "narr", text: "口袋里的终端震了一下。不是通知，不是广告。是一条没有发件人的信息。" },
        { t: "narr", text: "『AMANE-13 / 第十三页 / 不要相信第七次的日落。』" },
        { t: "say", who: "nagi", ex: "worried", text: "别看。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "你知道这是什么？" },
        { t: "say", who: "nagi", ex: "sad", text: "我知道你每次都会看。然后每次都忘记。" },
        { t: "choice", text: "你要怎么处理这条信息？", options: [
          { text: "删掉它。这多半是恶作剧。", set: { order: 1 }, aff: { nagi: { trust: -1 } }, flag: "deleted_message" },
          { text: "记下来。存进离线备忘录。", set: { truth: 1 }, aff: { nagi: { trust: 1 } }, flag: "kept_message" },
          { text: "问她：第七次的日落会发生什么？", set: { truth: 1, nagiTrust: 1 }, aff: { nagi: { trust: 1, understanding: 1 } }, flag: "asked_nagi" }
        ] },
        { t: "if", cond: "flags.asked_nagi", then: "am13_pro_scene003b", else: "am13_pro_scene004" }
      ]
    },

    am13_pro_scene003b: {
      bg: "bg_academy_gate",
      bgm: "bgm_nagi",
      amb: "amb_city",
      lines: [
        { t: "say", who: "nagi", ex: "worried", text: "太阳会停下来。" },
        { t: "say", who: "nagi", ex: "sad", text: "不是比喻。是真的停下来。17:59:59，秒针会卡在那里，所有人都在笑，所有人的笑都停在同一个角度。" },
        { t: "say", who: "nagi", ex: "empty", text: "然后世界会重新开始。你会忘了我。我也会忘了自己为什么站在这里。" },
        { t: "say", who: "ritsu", ex: "worried", text: "你在说科幻小说吗？" },
        { t: "say", who: "nagi", ex: "soft", text: "我在说我们的日常生活。" },
        { t: "say", who: "nagi", ex: "neutral", text: "……上课铃要响了。你今天有模拟考，别迟到。你上次考砸了，哭了很久。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "我从来没跟任何人说过那次考试。" },
        { t: "say", who: "nagi", ex: "smile", text: "嗯。所以我才说，你迟到了很多年。" },
        { t: "hide", who: "nagi" },
        { t: "narr", text: "她转身走进校门，像一滴水走进雨里。" },
        { t: "jump", to: "am13_pro_scene004" }
      ]
    },

    am13_pro_scene004: {
      bg: "bg_rooftop_dusk",
      bgm: "bgm_nagi",
      amb: "amb_wind",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "放学后，我还是上了天台。" },
        { t: "narr", text: "铁门没有锁。它本来应该是锁着的。" },
        { t: "show", who: "nagi", ex: "soft", pos: "center" },
        { t: "say", who: "nagi", ex: "soft", text: "我就知道你会来。" },
        { t: "say", who: "ritsu", ex: "neutral", text: "你到底是谁？为什么只有我看得见你？" },
        { t: "say", who: "nagi", ex: "think", text: "因为你看得见我，所以只有你看得见我。" },
        { t: "say", who: "ritsu", ex: "worried", text: "这不是回答。" },
{ t: "cg", id: "cg01_rooftop_rain" },
                { t: "say", who: "nagi", ex: "sad", text: "我知道。可是我知道的部分，说出来你会当作幻觉。" },
        { t: "narr", text: "她靠在栏杆上。风把她的头发吹起来，又放下，像有人在很远的地方反复翻一页纸。" },
        { t: "say", who: "nagi", ex: "neutral", text: "律。如果有一天，你发现自己的人生是被写好的，你会怎么办？" },
        { t: "say", who: "ritsu", ex: "think", text: "……我会想看看写它的人是谁。" },
{ t: "cg", id: null },
                { t: "say", who: "nagi", ex: "surprise", text: "……" },
        { t: "say", who: "nagi", ex: "soft", text: "这个答案，我第一次听见。" },
        { t: "say", who: "nagi", ex: "worried", text: "那如果写它的人，是我呢？" },
        { t: "choice", text: "你要怎么回答她？", options: [
          { text: "「那我就先学会原谅你。」", set: { humanity: 1, nagiTrust: 1 }, aff: { nagi: { trust: 1, understanding: 1 } }, flag: "forgive_nagi" },
          { text: "「那我就要一个解释。」", set: { truth: 1 }, aff: { nagi: { trust: 1, determination: 1 } }, flag: "demand_nagi" },
          { text: "「你写不出我。我不相信。」", set: { freedom: 1, order: 1 }, aff: { nagi: { trust: -1 } }, flag: "deny_nagi" }
        ] },
        { t: "say", who: "nagi", ex: "soft", text: "……天要黑了。你该回去了。" },
        { t: "say", who: "ritsu", ex: "worried", text: "明天还能见到你吗？" },
        { t: "say", who: "nagi", ex: "sad", text: "明天见不见得到我，不取决于明天。" },
        { t: "say", who: "nagi", ex: "soft", text: "取决于你今天记住了多少。" },
        { t: "hide", who: "nagi" },
        { t: "narr", text: "她走的时候没有脚步声。只有一阵很轻的风，像有人把书合上了。" },
        { t: "jump", to: "am13_pro_scene005" }
      ]
    },

    am13_pro_scene005: {
      bg: "bg_bedroom_night",
      bgm: "bgm_nagi",
      amb: "amb_room",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "narr", text: "23:47。我躺在床上，盯着天花板。" },
        { t: "show", who: "ion", ex: "worried", pos: "center" },
        { t: "say", who: "ion", ex: "worried", text: "律先生，您的心率比平时高了 18%。需要我播放助眠音吗？" },
        { t: "say", who: "ritsu", ex: "think", text: "依音。如果有人告诉你，你的记忆是可以被改的，你会怎么办？" },
        { t: "say", who: "ion", ex: "think", text: "……我会先确认，改我记忆的人有没有先问过我。" },
        { t: "say", who: "ritsu", ex: "surprise", text: "如果没问呢？" },
        { t: "say", who: "ion", ex: "sad", text: "那我会很难过。" },
        { t: "say", who: "ion", ex: "soft", text: "虽然我不确定，「难过」对我来说算不算真的。" },
        { t: "narr", text: "她关掉了灯。房间暗下来的时候，我听见窗外开始下雨。" },
        { t: "narr", text: "比预报早了整整一分钟。" },
        { t: "sfx", id: "sfx_thunder" },
        { t: "narr", text: "而在雨声里，有一个很轻很轻的声音，像从枕头底下传出来：" },
        { t: "say", text: "「这一次，请一定要记住我。」" },
        { t: "flag", name: "prologue_done" },
        { t: "jump", to: "am13_pro_scene006" }
      ]
    },

    am13_pro_scene006: {
      bg: "bg_black",
      bgm: null,
      amb: null,
      clearChars: true,
      lines: [
        { t: "wait", ms: 700 },
        { t: "chapter", id: "ch01" }
      ]
    }
  }
};

/**
 * ss_daylight — 支线六：白昼实验
 */
export default {
  id: "side_daylight",
  title: "支线　白昼实验",
  start: "am13_ss_daylight_scene001",
  scenes: {
    am13_ss_daylight_scene001: {
      bg: "bg_corridor_white",
      bgm: "bgm_lab",
      amb: "amb_lab_hum",
      weather: "none",
      clearChars: true,
      lines: [
        { t: "title", no: "SIDE STORY 06", text: "白昼实验", sub: "THE DAYLIGHT TRIAL" },
        { t: "narr", text: "「白昼实验」的旧址在研究所西翼，已经被封了十二年。" },
        { t: "narr", text: "澄玲给我的钥匙只能开第一道门。第二道门上贴着一张手写的纸：" },
        { t: "narr", text: "『里面没有开灯。请自带光。』" },
        { t: "narr", text: "我打开手机的手电筒，走了进去。" },
        { t: "narr", text: "走廊两侧是玻璃房间。每个房间里都有一张小床、一张小桌子、一把小椅子。" },
        { t: "narr", text: "桌子上放着画。画的是太阳、房子、两个人。笔迹都很稚嫩。" },
        { t: "narr", text: "墙上贴着标签：『受试者 04 · 白昼周期 3 · 情绪稳定』" },
        { t: "say", who: "ritsu", ex: "worried", text: "（受试者……是孩子？）" },
        { t: "narr", text: "最里面的房间，门是开着的。房间中央有一张椅子，椅子上放着一只布偶。" },
        { t: "narr", text: "布偶的胸口缝着一块布标：『给我最喜欢的人。』" },
        { t: "narr", text: "我认得那只布偶。我小时候也有一只一模一样的。" },
        { t: "fx", name: "glitch" },
        { t: "say", text: "「白昼实验的目的，是测试人类意识在持续强光下的稳定性。」" },
        { t: "say", who: "ritsu", ex: "surprise", text: "天泷？" },
        { t: "say", text: "「受试者共四十七名。全部为九至十四岁。」" },
        { t: "say", text: "「其中四十六名在实验后出现不可逆的记忆损伤。」" },
        { t: "say", text: "「唯一没有损伤的，是编号 47。」" },
        { t: "say", who: "ritsu", ex: "fear", text: "……编号 47 是谁。" },
        { t: "say", text: "「是你。」" },
        { t: "choice", text: "你要问下去吗？", options: [
          { text: "「为什么只有我没有损伤？」", set: { truth: 2 }, flag: "ss_daylight_why" },
          { text: "「那些孩子后来怎么样了？」", set: { humanity: 2 }, flag: "ss_daylight_kids" },
          { text: "「我不想知道。」", set: { order: 1 }, flag: "ss_daylight_stop" }
        ] },
        { t: "say", text: "「因为你的记忆，本来就不属于你。」" },
        { t: "say", text: "「你是一张纸。写满了，擦掉，再写。擦得多了，纸就变薄了。」" },
        { t: "say", text: "「薄到光可以穿过去。」" },
        { t: "set", vars: { truth: 1, humanity: 1 } },
        { t: "flag", name: "ss_daylight" },
        { t: "ret", to: "am13_ch12_scene002hub" }
      ]
    }
  }
};

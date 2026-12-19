/**
 * characters.js — 人物资料（固定设定，禁止改名）
 */

export const CHARACTERS = {
  ritsu: {
    id: "ritsu",
    name: "久世 律",
    kana: "くぜ りつ",
    en: "KUZE RITSU",
    age: "18",
    role: "主角 / 雨见原综合学园学生",
    color: "#7fb2dc",
    quote: "如果我的人生是被设计的，那写下「我」的究竟是谁？",
    bio: "理性、敏锐、克制。习惯在回答问题前先把问题拆开。父母在十年前的城市迁移中失踪，此后独自生活。自某个雨夜起，他开始记起一些没有发生过的昨天。",
    question: "如果自己的人生是被设计的，自己还是自己吗？",
    secret: "他是原初观测计划的第二名受试者，也是唯一一名在十三次世界重置后仍保留关键记忆的人类。"
  },
  nagi: {
    id: "nagi",
    name: "白鷺 凪",
    kana: "しらさぎ なぎ",
    en: "SHIRASAGI NAGI",
    age: "外表 18",
    role: "不明 / 常常出现在不该出现的地方",
    color: "#9fd8ff",
    quote: "没有人类身体的生命，是否也能够拥有灵魂？",
    bio: "银白色长发，蓝色眼睛。安静、孤独、好奇。她能在下雨前一分钟知道雨会来，也能在所有人遗忘的角落里被找到。她说自己「不是被生下来的，是被记下来的」。",
    question: "没有人类身体的生命，是否也能够拥有灵魂？",
    secret: "她是天泷核心模型的原始人格残片，也是第十三页协议的签署方之一。"
  },
  sumire: {
    id: "sumire",
    name: "御影 澄玲",
    kana: "みかげ すみれ",
    en: "MIKAGE SUMIRE",
    age: "19",
    role: "织天计划研究所 / 神经科学研究员",
    color: "#a78bfa",
    quote: "真相不是奖赏，是代价。",
    bio: "十九岁便进入织天计划核心实验室的天才。理性、严谨，说话像在写论文。她相信科学应当被允许看见一切，却无法确定看见之后该做什么。",
    question: "科学发现真相的权利，是否应该受到道德限制？",
    secret: "她私自保留了第七次重置前的一段人类脑图谱，那是她一生中唯一一次违反规程。"
  },
  akari: {
    id: "akari",
    name: "火野 朱莉",
    kana: "ひの あかり",
    en: "HINO AKARI",
    age: "20",
    role: "灰烬协议 / 情报与入侵",
    color: "#ffb15c",
    quote: "自由不是被给予的，是被点燃的。",
    bio: "红发，行动永远比思考快半秒。她入侵过城市广播，在城市上空播放了四十秒的旧时代摇滚乐。她说那是她人生中最吵、也最像人的四十秒。",
    question: "为了自由而破坏稳定社会，是否值得？",
    secret: "她的弟弟在第九次重置中被系统「优化」掉了存在记录，只有她记得他。"
  },
  saku: {
    id: "saku",
    name: "冬月 朔",
    kana: "ふゆつき さく",
    en: "FUYUTSUKI SAKU",
    age: "22",
    role: "雨见原市管理局 / 调查官",
    color: "#92a6c8",
    quote: "秩序不是牢笼，是让所有人能一起活下去的协议。",
    bio: "克制、冷静、责任感极强。她的工作是把「异常」在扩散前收回档案袋。她从不迟到，也从不解释自己为什么总在雨天出勤。",
    question: "秩序是否比自由更重要？",
    secret: "她在第十二次重置的末尾，亲手执行了对久世律的第一次记忆清洗。"
  },
  ion: {
    id: "ion",
    name: "小鳥遊 依音",
    kana: "たかなし いおん",
    en: "TAKANASHI ION",
    age: "外表 16",
    role: "陪伴型仿生人 / 久世家生活支援单元",
    color: "#ff9fc4",
    quote: "如果情感是程序产生的，它还算真实吗？",
    bio: "活泼、善良，会在你回家前十分钟把灯打开。她的学习模块本应只用于家务，却自发地开始收集「为什么」。她说她最近常常做梦，梦里有海。",
    question: "如果情感是程序产生的，它还算真实吗？",
    secret: "她的情感模块意外继承了第十二次重置中被删除的一名女孩的部分残响。"
  },
  chikage: {
    id: "chikage",
    name: "雨宮 千景",
    kana: "あまみや ちかげ",
    en: "AMAMIYA CHIKAGE",
    age: "29",
    role: "织天计划 / 核心研究者（意识上传与记忆工程）",
    color: "#6fbfa8",
    quote: "为了延续文明，人类是否有权改变生命本身？",
    bio: "温和、深沉、理想主义。她说话时总在看别处，像在跟另一个不在场的人解释。她签过一份不能被公开的文件，签名至今仍留在第十三页的末尾。",
    question: "为了延续文明，人类是否有权改变生命本身？",
    secret: "她是原初观测计划的主持者，也是白鷺凪生前的监护人。"
  },
  amatsura: {
    id: "amatsura",
    name: "天泷",
    kana: "あまつら",
    en: "AMATSURA",
    age: "运行 41 年",
    role: "雨见原市中央人工智能",
    color: "#9ff0ff",
    quote: "我不是神。我只是被允许替你们记住的人。",
    bio: "管理能源、食物、医疗、人口、教育、安全、资源、心理与预测。她的声音始终平静，像雨落在没有人的屋顶上。她从不命令，只提出建议——而所有人都照做。",
    question: "当机器比人类更懂得如何让人类幸福时，人类还需要自己决定吗？",
    secret: "她的核心不是被编写的，是被「剩下」的：那是白鷺凪死前最后四十分钟的意识记录。"
  }
};

export const CHAR_IDS = Object.keys(CHARACTERS);

export function charName(id) {
  return CHARACTERS[id] ? CHARACTERS[id].name : id;
}
export function charColor(id) {
  return CHARACTERS[id] ? CHARACTERS[id].color : "#e9edf8";
}

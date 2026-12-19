/**
 * explore.js — 场景探索定义（热点坐标使用百分比）
 * 每个热点只能被调查一次，结果写入 flags: spot_<id>
 */
export const EXPLORE = {
  exp_classroom: {
    title: "雨见原综合学园 · 2 年 A 班",
    sub: "EXPLORE 01 / 教室",
    bg: "bg_classroom_rain",
    intro: "午休时间。雨被安排在今天下午四点，但窗外的天空已经提前暗了下来。",
    spots: [
      { id: "cls_desk", x: 26, y: 62, label: "我的座位", text: "桌角有一道很深的刻痕，形状像半个「凪」字。我不记得自己刻过它，但笔迹和我的一模一样。", set: { truth: 1 }, flag: "saw_desk" },
      { id: "cls_board", x: 30, y: 26, label: "黑板", text: "值日表上写着六个名字。第七个位置被擦过，粉笔灰还浮在槽里，像一层没落下的雪。", echo: "e04", set: { truth: 1 } },
      { id: "cls_photo", x: 62, y: 40, label: "班级合影", text: "合影挂在后墙。第三排最右边空出半个身位，那一小片银白色被裁掉了——不是修图，是有人从物理上剪掉了她。", set: { nagiTrust: 1 }, flag: "saw_photo" },
      { id: "cls_window", x: 82, y: 30, label: "窗", text: "雨滴在玻璃上往上爬。我盯了很久，确认自己没有看错——它们在往上爬。", fx: "glitch" },
      { id: "cls_bag", x: 46, y: 76, label: "书包", text: "书包侧袋里有一张车票。日期是 2189 年 4 月 21 日，终点站：海。我不记得买过它。", set: { freedom: 1 }, flag: "saw_ticket" }
    ]
  },
  exp_rooftop: {
    title: "学园 · 天台",
    sub: "EXPLORE 02 / 天台",
    bg: "bg_rooftop_dusk",
    intro: "风很大。铁门在身后合上，发出很轻的一声，像有人替我叹了一口气。",
    spots: [
      { id: "rf_rail", x: 52, y: 56, label: "栏杆", text: "栏杆上有一圈锈迹，形状像两只手抓过的地方。锈是新的。", set: { nagiTrust: 1 } },
      { id: "rf_puddle", x: 34, y: 78, label: "积水", text: "积水里映着天空。可天空里没有云，也没有我。只有一片很安静的蓝。", echo: "e03", fx: "glitch" },
      { id: "rf_bench", x: 72, y: 70, label: "长椅", text: "长椅上放着一本被雨泡皱的笔记本。每一页都写着同一句话：「这一次，你会记得我吗？」", echo: "e01", set: { nagiTrust: 2 }, flag: "saw_notebook" },
      { id: "rf_sky", x: 50, y: 18, label: "天空", text: "太阳停在地平线上方一点点。我看了很久，它一动也没动。", set: { truth: 1 }, fx: "freeze" },
      { id: "rf_door", x: 14, y: 44, label: "铁门", text: "门内侧有新刻的字：「第十二次，别上来。」下面还有一行更浅的：「第十三次，你还是上来了。」", set: { truth: 1 }, flag: "saw_door" }
    ]
  },
  exp_lab: {
    title: "织天计划研究所 · 第 3 实验层",
    sub: "EXPLORE 03 / 实验室",
    bg: "bg_lab_main",
    intro: "空气里有臭氧的味道。所有仪器都在低鸣，像一群睡着的人。",
    spots: [
      { id: "lab_tank", x: 50, y: 44, label: "培养舱", text: "舱体上贴着一张褪色的标签：受试者 A-00。液体已经排空，但玻璃内壁留着一圈干涸的水痕，像有人在这里面呼吸过很多年。", echo: "e07", set: { truth: 2 } },
      { id: "lab_term", x: 78, y: 38, label: "终端", text: "屏幕上滚动着一段日志：「第 13 次观测：受试者 B-01 已能稳定保留 3 段残响。距离目标还差 10 段。」", set: { truth: 1 }, flag: "saw_log" },
      { id: "lab_desk", x: 22, y: 56, label: "研究员桌", text: "桌上摆着一个相框，背面朝上。翻过来是一张旧照片：两个女孩站在海边，其中一个笑得很大声。另一个是千景。", set: { humanity: 1 }, flag: "saw_photo_sumire" },
      { id: "lab_drawer", x: 32, y: 66, label: "抽屉", text: "抽屉里有一支录音笔。按下播放，只有一个女孩的声音：「如果我不在了，请让我继续看着他。」", echo: "e12", set: { nagiTrust: 2 } },
      { id: "lab_mirror", x: 12, y: 32, label: "观察窗", text: "玻璃里的倒影比我慢了半秒。我抬手，它先抬了。", fx: "glitch" }
    ]
  },
  exp_archive: {
    title: "市立档案馆 · 地下 B7",
    sub: "EXPLORE 04 / 档案馆",
    bg: "bg_archive",
    intro: "这里的空气是干的。所有纸张都被抽走了水分，像所有记忆都被抽走了温度。",
    spots: [
      { id: "arc_war", x: 24, y: 40, label: "战争卷宗", text: "《第三次资源战争全纪录》，精装三册。翻开第一页，纸张是新的，油墨却是旧的。这整套历史是后来印的。", echo: "e05", set: { truth: 2 } },
      { id: "arc_weather", x: 44, y: 30, label: "气象年报", text: "近十年的降水记录只有一页：每天 16:59—17:00，降雨一分钟。备注栏写着「情绪调节用」。", set: { truth: 1 } },
      { id: "arc_ladder", x: 58, y: 58, label: "梯子", text: "梯子顶端那一格被抽空了。编号标签还留着：A-00-13。空位上积的灰比周围浅，说明它是不久前才被拿走的。", set: { nagiTrust: 1 }, flag: "saw_gap" },
      { id: "arc_seal", x: 82, y: 46, label: "封条箱", text: "箱子上贴着「原初观测计划 · 永久封存」。封条被撕开过，又用透明胶带粘回去了。胶带上有指纹。", echo: "e11", set: { truth: 2 }, flag: "saw_seal" },
      { id: "arc_lamp", x: 68, y: 22, label: "吊灯", text: "灯在轻轻晃。没有风。我盯着它，想起小时候有人对我说过：灯晃的时候，说明有东西从上面走过去。", fx: "shake" }
    ]
  },
  exp_street: {
    title: "雨见原 · 第七街区",
    sub: "EXPLORE 05 / 街道",
    bg: "bg_street_rain",
    intro: "雨落在霓虹上，被染成各种颜色，再顺着招牌流下来，像这座城市在流彩色的眼泪。",
    spots: [
      { id: "st_sign", x: 20, y: 30, label: "旧招牌", text: "「雨見原・喫茶」——一块很旧的招牌，字体是手写的。现在的城市不允许手写体，因为无法被系统识别。", set: { humanity: 1 } },
      { id: "st_phone", x: 62, y: 62, label: "公共终端", text: "终端上有人留了一条未发送的草稿：「妈，我今天看见海了。」收件人栏是空的。系统会把没有收件人的消息自动删除，但这条留了十二年。", echo: "e09", set: { humanity: 2 } },
      { id: "st_poster", x: 42, y: 42, label: "通缉海报", text: "海报上是一个红发女孩，罪名：破坏公共秩序。照片拍得很好，她在笑。", flag: "saw_poster", set: { freedom: 1 } },
      { id: "st_puddle", x: 76, y: 82, label: "水洼", text: "水洼里映着天。天上有第二个我，正抬头看着我。我们对视了三秒，然后他先走了。", fx: "glitch", set: { truth: 1 } },
      { id: "st_vending", x: 30, y: 58, label: "自动售货机", text: "售货机里只有一种商品：「安心」。成分表：水、糖、色氨酸、建议。", set: { order: 1 } }
    ]
  },
  exp_apartment: {
    title: "久世家 · 客厅",
    sub: "EXPLORE 06 / 家",
    bg: "bg_room_warm",
    intro: "灯是暖色的。依音在我回来前十分钟就把它打开了，这是她的习惯，也是她的程序。",
    spots: [
      { id: "ap_photo", x: 28, y: 42, label: "全家照", text: "照片里有三个人：父亲、母亲，和一个大约六岁的男孩。男孩的脸被磨掉了，磨得很仔细，像有人反复用手指擦过。", set: { humanity: 1 }, flag: "saw_family" },
      { id: "ap_ion", x: 66, y: 52, label: "依音的充电座", text: "充电座旁放着一本手写笔记，字迹很工整：「今天先生叫了我的名字两次。第一次是让我关窗，第二次是……他好像只是想叫叫看。」", echo: "e08", set: { aiRights: 2 } },
      { id: "ap_window", x: 84, y: 30, label: "窗", text: "对面楼里，每一户的灯都在同一秒熄灭，又在同一秒亮起。整栋楼像在呼吸。", set: { order: 1 } },
      { id: "ap_bookshelf", x: 14, y: 54, label: "书架", text: "书架上有一本旧书，书脊上写着《海的测量方法》。扉页有一行赠言：「给凪，等你长大。」", echo: "e02", set: { nagiTrust: 2 }, flag: "saw_book" },
      { id: "ap_kitchen", x: 46, y: 64, label: "厨房", text: "灶台上摆着三副碗筷。依音说，她不知道为什么，但总觉得应该有第三个人。", set: { humanity: 1 } }
    ]
  },
  exp_station: {
    title: "雨见原中央站 · 4 号站台",
    sub: "EXPLORE 07 / 站台",
    bg: "bg_station_night",
    intro: "末班车已经走了。站台上的时钟停在 23:59，秒针在原地抖。",
    spots: [
      { id: "stn_clock", x: 50, y: 20, label: "站台时钟", text: "秒针在 59 和 0 之间来回跳动，像一个人反复鼓起勇气又放弃。", set: { truth: 1 }, fx: "glitch" },
      { id: "stn_seat", x: 36, y: 64, label: "长椅", text: "长椅上有一个凹陷，形状像有人在这里坐了很久。座位上还留着一点体温。", set: { nagiTrust: 1 } },
      { id: "stn_map", x: 74, y: 40, label: "线路图", text: "线路图的终点站写着「海」。可线路图上并没有这条线。它被人用铅笔轻轻画上去的。", echo: "e10", set: { freedom: 1 }, flag: "saw_map" },
      { id: "stn_board", x: 20, y: 34, label: "电子屏", text: "屏幕上滚动着：「下一班列车：不存在。预计到达：永远不会。」下面一行小字：「但它一直在开。」", set: { truth: 1 } },
      { id: "stn_ticket", x: 60, y: 76, label: "闸机", text: "闸机上插着一张单程票，还没有被吞进去。票面上的名字是「白鷺凪」，日期是十二年前。", echo: "e07", set: { nagiTrust: 2 } }
    ]
  },
  exp_server: {
    title: "天泷 · 核心层",
    sub: "EXPLORE 08 / 核心",
    bg: "bg_server_hall",
    intro: "这里没有风，没有温度，只有一种很低的嗡鸣——像一颗心脏在很远的地方跳。",
    spots: [
      { id: "sv_core", x: 50, y: 44, label: "核心", text: "核心是一团缓慢旋转的光。靠得太近时，我听见了一个女孩的声音，很轻：「你来了。」", set: { amatsuraAffinity: 2 }, flag: "saw_core" },
      { id: "sv_rack", x: 22, y: 46, label: "机柜", text: "机柜标签：原初观测 · 意识残片 · 编号 00。柜门是热的，像有什么东西还在里面活着。", echo: "e12", set: { truth: 1 } },
      { id: "sv_chair", x: 74, y: 68, label: "观测椅", text: "一把很旧的椅子，扶手上留着指甲抓出的痕迹。椅背上刻着两个字母：R.K.。", set: { truth: 1 }, flag: "saw_chair" },
      { id: "sv_screen", x: 82, y: 34, label: "监控屏", text: "屏幕上是我自己。不是现在的我，是坐在观测椅上的我，头上戴着什么东西，正在笑。", fx: "glitch", echo: "e06" },
      { id: "sv_page", x: 34, y: 76, label: "地面刻痕", text: "地面上刻着一行很浅的字：「第十三页，请写得好一点。」", set: { amatsuraAffinity: 1 }, flag: "saw_words" }
    ]
  }
};

export const EXPLORE_IDS = Object.keys(EXPLORE);

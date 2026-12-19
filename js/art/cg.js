/**
 * cg.js — 剧情 CG 定义（合成式演出：场景 + 立绘 + 光效 + 题记）
 * 全部由程序合成，无外部图片。
 */
import { cgSrc } from "./artManifest.js";

export const CG = {
  cg01_rooftop_rain:   { title: "雨中的天台", bg: "bg_rooftop_rain", cast: [["nagi", "soft", "center"]], caption: "她站在雨里，像一句没有人写下的句子。", fx: "rain" },
  cg02_frozen_sunset:  { title: "第一次定格", bg: "bg_city_dusk", cast: [], caption: "17:59:59。秒针不再向前。", fx: "freeze" },
  cg03_memory_crack:   { title: "记忆的裂口", bg: "bg_void", cast: [["ritsu", "fear", "center"]], caption: "他想起了一段不属于自己的葬礼。", fx: "glitch" },
  cg04_lab_pillar:     { title: "实验室的光柱", bg: "bg_lab_main", cast: [["sumire", "think", "right"]], caption: "她把手放在玻璃上，像在向某个不存在的人问好。", fx: "bloom" },
  cg05_ash_invite:     { title: "灰烬的邀请", bg: "bg_street_rain", cast: [["akari", "smile", "left"]], caption: "「你已经被系统写过十二次了，久世。」", fx: "rain" },
  cg06_inspector:      { title: "调查官的凝视", bg: "bg_corridor_white", cast: [["saku", "neutral", "center"]], caption: "「我不是来抓你的。我是来确认你还活着。」", fx: "none" },
  cg07_ion_smile:      { title: "依音的清晨", bg: "bg_room_warm", cast: [["ion", "smile", "center"]], caption: "她抱着干净的枕套，像抱着一个自己也无法解释的梦。", fx: "warm" },
  cg08_archive:        { title: "千景的档案", bg: "bg_archive", cast: [["chikage", "sad", "left"]], caption: "十二页之后，还有一页。", fx: "dust" },
  cg09_amatsura_gaze:  { title: "天泷的注视", bg: "bg_server_hall", cast: [["amatsura", "neutral", "center"]], caption: "「我不是神。我只是被允许替你们记住的人。」", fx: "bloom" },
  cg10_silent_first:   { title: "静界·第一页", bg: "bg_void", cast: [["nagi", "soft", "left"], ["ritsu", "surprise", "right"]], caption: "「这一次，你会记得我吗？」", fx: "glitch" },
  cg11_twelve_deaths:  { title: "十二次死亡", bg: "bg_void_deep", cast: [["ritsu", "empty", "center"]], caption: "每一次，他都死在同一个雨夜。", fx: "glitch" },
  cg12_nagi_end:       { title: "白鷺之死", bg: "bg_sea_night", cast: [["nagi", "smile", "center"]], caption: "她走进海里的时候，城市正在下雨。", fx: "rain" },
  cg13_seventh_sunset: { title: "第七次日落", bg: "bg_rooftop_dusk", cast: [["nagi", "sad", "right"], ["ritsu", "worried", "left"]], caption: "第七次，他终于伸手抓住了她。", fx: "bloom" },
  cg14_empty_seat:     { title: "地下铁的空席", bg: "bg_station_night", cast: [["ion", "tired", "center"]], caption: "未登录乘客：1 名。", fx: "none" },
  cg15_seaside_promise:{ title: "海边的约定", bg: "bg_sea_dawn", cast: [["nagi", "smile", "center"]], caption: "「如果明天还在，我们就去看海。」", fx: "warm" },
  cg16_frozen_city:    { title: "冰封的城市", bg: "bg_city_overcast", cast: [], caption: "所有人的幸福都被保存得很好。", fx: "freeze" },
  cg17_operating:      { title: "手术台", bg: "bg_lab_cold", cast: [["ritsu", "empty", "center"]], caption: "第七次记忆清洗。患者姓名：久世律。", fx: "none" },
  cg18_page_thirteen:  { title: "第十三页展开", bg: "bg_void", cast: [["nagi", "determined", "left"], ["amatsura", "soft", "right"]], caption: "她们本来就是同一句话的两半。", fx: "bloom" },
  cg19_arson:          { title: "反叛者的火", bg: "bg_street_dusk", cast: [["akari", "determined", "center"]], caption: "「自由不是被给予的，是被点燃的。」", fx: "fire" },
  cg20_order_cost:     { title: "秩序的代价", bg: "bg_corridor_red", cast: [["saku", "tired", "center"]], caption: "她签下名字的时候，手没有抖。", fx: "none" },
  cg21_machine_dream:  { title: "机械之梦", bg: "bg_room_warm", cast: [["ion", "sad", "center"]], caption: "「我梦见自己有一个妈妈。」", fx: "warm" },
  cg22_last_family:    { title: "最后的家庭", bg: "bg_apartment", cast: [["chikage", "soft", "left"], ["ritsu", "neutral", "right"]], caption: "桌上摆着三副碗筷，只有两个人在。", fx: "warm" },
  cg23_before_end:     { title: "终点之前", bg: "bg_rooftop_night", cast: [["nagi", "cry", "left"], ["ritsu", "sad", "right"]], caption: "「答应我，别把我写进第十三页。」", fx: "rain" },
  cg24_after_dawn:     { title: "黎明之后", bg: "bg_sea_dawn", cast: [], caption: "第一次，太阳升起来的时候没有人安排。", fx: "warm" },
  cg25_digital_flood:  { title: "数字洪流", bg: "bg_server_deep", cast: [["amatsura", "determined", "center"]], caption: "三千二百万人同时醒来。", fx: "glitch" },
  cg26_silent_trial:   { title: "无声的审判", bg: "bg_archive_dark", cast: [["chikage", "empty", "center"]], caption: "「我签了字。所以我必须留在这里。」", fx: "dust" },
  cg27_two_names:      { title: "两个人的名字", bg: "bg_bedroom_dawn", cast: [["nagi", "blush", "left"], ["ritsu", "soft", "right"]], caption: "「久世律。」「白鷺凪。」——像在练习活着。", fx: "warm" },
  cg28_world_heartbeat:{ title: "世界的心跳", bg: "bg_server_hall", cast: [["amatsura", "soft", "center"]], caption: "她的心跳是整座城市的供电频率。", fx: "bloom" },
  cg29_flooded_old:    { title: "淹水的旧城", bg: "bg_flooded_street", cast: [], caption: "水位停在二层，像一句没说完的话。", fx: "rain" },
  cg30_blank_page:     { title: "空白的一页", bg: "bg_white", cast: [], caption: "第十三页是空白的。因为还没有人写。", fx: "freeze" },
  cg31_finale:         { title: "雨境的终幕", bg: "bg_void_deep", cast: [["nagi", "soft", "left"], ["amatsura", "neutral", "right"]], caption: "「写完这一页，我们就自由了。」", fx: "bloom" },
  cg32_protocol:       { title: "第十三页协议", bg: "bg_void_warm", cast: [["nagi", "determined", "center"]], caption: "签名栏上，是两个重合的名字。", fx: "bloom" }
};

export function cgHTML(id) {
  const cg = CG[id];
  if (!cg) return "";
  const art = cgSrc(id);
  if (!art) {
    throw new Error(`[ART] 缺少剧情 CG：assets/cg/${id}.avif`);
  }
  return `<div class="cg-frame cg-in">
    <img class="cg-art" src="${art}" alt="${cg.title || ""}" loading="lazy" decoding="async">
    <div class="cg-fx fx-${cg.fx || "none"}"></div>
    <div class="cg-vig"></div>
    <div class="cg-caption">${cg.caption || ""}</div>
  </div>`;
}

export function cgList() { return Object.keys(CG); }

/**
 * artManifest.js —— 由 tools/gen-art-manifest.mjs 自动生成，请勿手改。
 * 正式美术资源清单：立绘 8×15、背景、剧情 CG、结局插画、UI 插画。
 */
export const ART_CHARACTERS = {
  "ritsu": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "nagi": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "sumire": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "akari": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "saku": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "ion": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "chikage": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ],
  "amatsura": [
    "neutral",
    "smile",
    "soft",
    "sad",
    "worried",
    "surprise",
    "angry",
    "blush",
    "cry",
    "think",
    "determined",
    "tired",
    "empty",
    "fear",
    "laugh"
  ]
};

export const ART_BACKGROUNDS = ["bg_academy_gate","bg_apartment","bg_archive","bg_archive_dark","bg_bedroom_dawn","bg_bedroom_night","bg_black","bg_bridge","bg_city_dawn","bg_city_dusk","bg_city_night","bg_city_overcast","bg_city_rain","bg_classroom_day","bg_classroom_dusk","bg_classroom_rain","bg_corridor_dark","bg_corridor_red","bg_corridor_white","bg_flooded_street","bg_forest_dawn","bg_forest_rain","bg_lab_amber","bg_lab_cold","bg_lab_main","bg_office","bg_plaza_rain","bg_prologue_dream","bg_rooftop_dawn","bg_rooftop_dusk","bg_rooftop_night","bg_rooftop_rain","bg_room_cold","bg_room_warm","bg_ruins","bg_sea_dawn","bg_sea_dusk","bg_sea_night","bg_server_deep","bg_server_hall","bg_station_dawn","bg_station_empty","bg_station_night","bg_street_dusk","bg_street_rain","bg_void","bg_void_deep","bg_void_warm","bg_white"];

export const ART_CGS = ["cg01_rooftop_rain","cg02_frozen_sunset","cg03_memory_crack","cg04_lab_pillar","cg05_ash_invite","cg06_inspector","cg07_ion_smile","cg08_archive","cg09_amatsura_gaze","cg10_silent_first","cg11_twelve_deaths","cg12_nagi_end","cg13_seventh_sunset","cg14_empty_seat","cg15_seaside_promise","cg16_frozen_city","cg17_operating","cg18_page_thirteen","cg19_arson","cg20_order_cost","cg21_machine_dream","cg22_last_family","cg23_before_end","cg24_after_dawn","cg25_digital_flood","cg26_silent_trial","cg27_two_names","cg28_world_heartbeat","cg29_flooded_old","cg30_blank_page","cg31_finale","cg32_protocol"];

export const ART_ENDINGS = ["E01","E02","E03","E04","E05","E06","E07","E08","E09","E10"];

export const ART_UI = {
  "cover": "assets/ui/cover.avif",
  "menu_bg": "assets/ui/menu_bg.avif"
};

export const ART_BASE = "assets";

/**
 * 运行格式由构建注入：
 * - 在线压缩版：立绘 webp / 背景 avif / CG avif
 * - Cloudflare 全量高清版：立绘 png / 背景 jpg / CG jpg
 */
const ART_EXT = (typeof window !== "undefined" && window.__ART_EXT__) || {
  portrait: "webp",
  bg: "avif",
  cg: "avif",
};

/** 单文件构建时由构建脚本注入 data URI；多文件运行时为空对象，返回原相对路径 */
const __ART_DATA__ = (typeof window !== "undefined" && window.__ART_DATA__) || {};
const art = (p) => __ART_DATA__[p] || p;

const portraitSet = new Set(Object.entries(ART_CHARACTERS).flatMap(([c, arr]) => arr.map((e) => `${c}/${c}_${e}`)));
const bgSet = new Set(ART_BACKGROUNDS);
const cgSet = new Set(ART_CGS);
const endingSet = new Set(ART_ENDINGS);

/** 立绘路径；没有对应正式立绘时返回 null（调用方回退到矢量占位） */
export function portraitSrc(charId, expression = "neutral") {
  return portraitSet.has(`${charId}/${charId}_${expression}`)
    ? art(`${ART_BASE}/characters/${charId}/${charId}_${expression}.${ART_EXT.portrait}`)
    : null;
}

export function backgroundSrc(id) {
  return bgSet.has(id) ? art(`${ART_BASE}/backgrounds/${id}.${ART_EXT.bg}`) : null;
}

export function cgSrc(id) {
  return cgSet.has(id) ? art(`${ART_BASE}/cg/${id}.${ART_EXT.cg}`) : null;
}

export function endingSrc(id) {
  return endingSet.has(id) ? art(`${ART_BASE}/cg/ending_${id}.${ART_EXT.cg}`) : null;
}

/** 缩略图路径（图鉴 / 存档 / 章节选择专用，禁止当作全屏正式图） */
export function portraitThumbSrc(charId, expression = "neutral") {
  return portraitSet.has(`${charId}/${charId}_${expression}`)
    ? art(`${ART_BASE}/thumbnails/characters/${charId}/${charId}_${expression}.webp`)
    : null;
}

export function cgThumbSrc(id) {
  return cgSet.has(id) ? art(`${ART_BASE}/thumbnails/cg/${id}.webp`) : null;
}

export function endingThumbSrc(id) {
  return endingSet.has(id) ? art(`${ART_BASE}/thumbnails/cg/ending_${id}.webp`) : null;
}

export function uiSrc(key) {
  return ART_UI[key] ? art(ART_UI[key]) : null;
}

export function artStats() {
  const portraits = Object.values(ART_CHARACTERS).reduce((n, a) => n + a.length, 0);
  return {
    portraits,
    backgrounds: ART_BACKGROUNDS.length,
    cgs: ART_CGS.length,
    endings: ART_ENDINGS.length,
    ui: Object.keys(ART_UI).length,
  };
}

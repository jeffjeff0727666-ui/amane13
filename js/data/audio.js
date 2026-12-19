/**
 * audio.js — 程序化音乐与音效设计表
 * 全部由 Web Audio 实时合成，无外部音频文件、无版权风险。
 */

export const SCALES = {
  aeolian: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  pentatonic: [0, 2, 4, 7, 9],
  whole: [0, 2, 4, 6, 8, 10]
};

const note = (root, semi) => root * Math.pow(2, semi / 12);

export const BGM = {
  bgm_title:      { name: "雨境", bpm: 62, root: 110, scale: "aeolian", chords: [0, 5, 3, 4], pad: "glass", arp: true, wave: "sine", density: 0.5, mood: "calm" },
  bgm_daily:      { name: "没有阴天的城市", bpm: 76, root: 146.83, scale: "dorian", chords: [0, 3, 4, 1], pad: "warm", arp: true, wave: "triangle", density: 0.55, mood: "warm" },
  bgm_nagi:       { name: "白鷺", bpm: 58, root: 130.81, scale: "lydian", chords: [0, 4, 5, 3], pad: "glass", arp: true, wave: "sine", density: 0.32, mood: "lonely" },
  bgm_lab:        { name: "观测者", bpm: 88, root: 98, scale: "phrygian", chords: [0, 1, 5, 0], pad: "cold", arp: true, wave: "square", density: 0.62, mood: "tense" },
  bgm_ash:        { name: "灰烬协议", bpm: 104, root: 82.41, scale: "phrygian", chords: [0, 3, 5, 4], pad: "cold", arp: true, wave: "sawtooth", density: 0.8, mood: "driving" },
  bgm_order:      { name: "管理局", bpm: 70, root: 123.47, scale: "aeolian", chords: [0, 5, 2, 4], pad: "warm", arp: false, wave: "triangle", density: 0.35, mood: "stern" },
  bgm_ion:        { name: "机械之心", bpm: 82, root: 174.61, scale: "pentatonic", chords: [0, 3, 2, 3], pad: "glass", arp: true, wave: "sine", density: 0.5, mood: "tender" },
  bgm_memory:     { name: "残响", bpm: 54, root: 116.54, scale: "lydian", chords: [0, 5, 1, 4], pad: "glass", arp: true, wave: "sine", density: 0.28, mood: "nostalgic" },
  bgm_dread:      { name: "第十三页", bpm: 50, root: 73.42, scale: "whole", chords: [0, 1, 5, 2], pad: "cold", arp: false, wave: "sawtooth", density: 0.3, mood: "dread" },
  bgm_reset:      { name: "重置", bpm: 96, root: 65.41, scale: "phrygian", chords: [0, 1, 4, 5], pad: "cold", arp: true, wave: "sawtooth", density: 0.9, mood: "panic" },
  bgm_silent:     { name: "静界", bpm: 44, root: 87.31, scale: "whole", chords: [0, 2, 5, 1], pad: "glass", arp: true, wave: "sine", density: 0.22, mood: "void" },
  bgm_finale:     { name: "雨境终幕", bpm: 66, root: 98, scale: "aeolian", chords: [0, 5, 3, 4], pad: "warm", arp: true, wave: "triangle", density: 0.6, mood: "epic" },
  bgm_dawn:       { name: "黎明之后", bpm: 72, root: 164.81, scale: "lydian", chords: [0, 4, 3, 5], pad: "warm", arp: true, wave: "sine", density: 0.45, mood: "hope" },
  bgm_heart:      { name: "世界的心跳", bpm: 60, root: 55, scale: "aeolian", chords: [0, 5, 4, 3], pad: "warm", arp: false, wave: "sine", density: 0.4, mood: "heart" }
};

/** 环境音：noise = 噪声滤波层，tone = 振荡层，mix = 两者叠加 */
export const AMB = {
  amb_rain_soft:   { name: "细雨", layers: [{ type: "noise", filter: "bandpass", freq: 1400, q: 0.6, gain: 0.22, lfo: 0.12 }, { type: "noise", filter: "highpass", freq: 4200, gain: 0.08 }] },
  amb_rain_heavy:  { name: "暴雨", layers: [{ type: "noise", filter: "bandpass", freq: 900, q: 0.5, gain: 0.34, lfo: 0.3 }, { type: "noise", filter: "lowpass", freq: 700, gain: 0.16 }] },
  amb_rain_glass:  { name: "雨打玻璃", layers: [{ type: "noise", filter: "bandpass", freq: 2600, q: 1.6, gain: 0.18, lfo: 0.5 }, { type: "noise", filter: "highpass", freq: 6000, gain: 0.06 }] },
  amb_room:        { name: "室内静寂", layers: [{ type: "noise", filter: "lowpass", freq: 380, gain: 0.1 }, { type: "tone", freq: 58, gain: 0.012, wave: "sine" }] },
  amb_lab_hum:     { name: "实验室低鸣", layers: [{ type: "tone", freq: 100, gain: 0.02, wave: "sine" }, { type: "tone", freq: 150, gain: 0.008, wave: "sine" }, { type: "noise", filter: "bandpass", freq: 2400, gain: 0.05 }] },
  amb_corridor:    { name: "走廊回声", layers: [{ type: "noise", filter: "bandpass", freq: 700, q: 2.4, gain: 0.1, lfo: 0.07 }, { type: "tone", freq: 120, gain: 0.008, wave: "sine" }] },
  amb_city:        { name: "城市远噪", layers: [{ type: "noise", filter: "lowpass", freq: 520, gain: 0.16 }, { type: "noise", filter: "bandpass", freq: 1800, q: 0.8, gain: 0.05, lfo: 0.2 }] },
  amb_city_night:  { name: "深夜城市", layers: [{ type: "noise", filter: "lowpass", freq: 300, gain: 0.12 }, { type: "tone", freq: 220, gain: 0.004, wave: "sine" }] },
  amb_station:     { name: "站台", layers: [{ type: "noise", filter: "lowpass", freq: 900, gain: 0.12 }, { type: "tone", freq: 880, gain: 0.006, wave: "sine" }] },
  amb_sea:         { name: "海", layers: [{ type: "noise", filter: "lowpass", freq: 480, gain: 0.22, lfo: 0.09 }, { type: "noise", filter: "bandpass", freq: 1200, q: 0.5, gain: 0.08, lfo: 0.18 }] },
  amb_forest:      { name: "林间", layers: [{ type: "noise", filter: "bandpass", freq: 3200, q: 0.4, gain: 0.06, lfo: 0.24 }, { type: "noise", filter: "lowpass", freq: 420, gain: 0.09 }] },
  amb_server:      { name: "机房", layers: [{ type: "tone", freq: 60, gain: 0.022, wave: "sine" }, { type: "noise", filter: "bandpass", freq: 3000, q: 1.2, gain: 0.05 }, { type: "tone", freq: 1200, gain: 0.003, wave: "square" }] },
  amb_void:        { name: "静界", layers: [{ type: "tone", freq: 40, gain: 0.03, wave: "sine" }, { type: "noise", filter: "highpass", freq: 7000, gain: 0.03, lfo: 0.05 }] },
  amb_wind:        { name: "风", layers: [{ type: "noise", filter: "bandpass", freq: 420, q: 0.7, gain: 0.2, lfo: 0.13 }] },
  amb_fire:        { name: "火焰", layers: [{ type: "noise", filter: "bandpass", freq: 1100, q: 0.7, gain: 0.18, lfo: 0.9 }, { type: "noise", filter: "highpass", freq: 3000, gain: 0.05 }] },
  amb_clock:       { name: "钟摆", layers: [{ type: "tone", freq: 700, gain: 0.008, wave: "sine", tick: 2 }] },
  amb_static:      { name: "静电", layers: [{ type: "noise", filter: "highpass", freq: 5000, gain: 0.05, lfo: 1.6 }] },
  amb_water:       { name: "水声", layers: [{ type: "noise", filter: "bandpass", freq: 900, q: 1.1, gain: 0.14, lfo: 0.4 }] },
  amb_elevator:    { name: "电梯", layers: [{ type: "tone", freq: 90, gain: 0.016, wave: "sine" }, { type: "noise", filter: "lowpass", freq: 600, gain: 0.06 }] },
  amb_birds:       { name: "鸟鸣", layers: [{ type: "noise", filter: "bandpass", freq: 4200, q: 3, gain: 0.04, lfo: 2.2 }, { type: "noise", filter: "lowpass", freq: 500, gain: 0.06 }] },
  amb_keyboard:    { name: "键盘", layers: [{ type: "noise", filter: "bandpass", freq: 2400, q: 2, gain: 0.05, lfo: 3.1 }] },
  amb_door:        { name: "门廊", layers: [{ type: "noise", filter: "lowpass", freq: 700, gain: 0.07 }, { type: "tone", freq: 140, gain: 0.006, wave: "sine" }] },
  amb_heartbeat:   { name: "心跳", layers: [{ type: "tone", freq: 55, gain: 0.05, wave: "sine", tick: 0.9 }] },
  amb_whisper:     { name: "低语", layers: [{ type: "noise", filter: "bandpass", freq: 1600, q: 4, gain: 0.05, lfo: 0.8 }] },
  amb_underwater:  { name: "水下", layers: [{ type: "noise", filter: "lowpass", freq: 260, gain: 0.24 }, { type: "tone", freq: 70, gain: 0.015, wave: "sine" }] },
  amb_crowd:       { name: "人群", layers: [{ type: "noise", filter: "bandpass", freq: 1100, q: 0.5, gain: 0.12, lfo: 0.6 }, { type: "noise", filter: "lowpass", freq: 400, gain: 0.08 }] },
  amb_neon:        { name: "霓虹", layers: [{ type: "tone", freq: 320, gain: 0.008, wave: "square" }, { type: "noise", filter: "bandpass", freq: 5000, q: 1.4, gain: 0.03, lfo: 0.4 }] }
};

export const SFX = {
  sfx_click:    { type: "blip", freq: 880, dur: 0.06, gain: 0.16, wave: "sine" },
  sfx_hover:    { type: "blip", freq: 1320, dur: 0.04, gain: 0.07, wave: "sine" },
  sfx_page:     { type: "noise", dur: 0.18, gain: 0.14, filter: "highpass", freq: 2200 },
  sfx_confirm:  { type: "arp", notes: [659.25, 987.77, 1318.5], dur: 0.09, gain: 0.12, wave: "sine" },
  sfx_cancel:   { type: "arp", notes: [392, 293.66], dur: 0.1, gain: 0.11, wave: "triangle" },
  sfx_choice:   { type: "blip", freq: 740, dur: 0.14, gain: 0.13, wave: "triangle" },
  sfx_whoosh:   { type: "sweep", from: 200, to: 1800, dur: 0.35, gain: 0.1 },
  sfx_impact:   { type: "impact", freq: 72, dur: 0.5, gain: 0.28 },
  sfx_glitch:   { type: "glitch", dur: 0.28, gain: 0.12 },
  sfx_chime:    { type: "arp", notes: [880, 1318.5, 1760], dur: 0.22, gain: 0.09, wave: "sine" },
  sfx_warn:     { type: "arp", notes: [440, 415], dur: 0.18, gain: 0.14, wave: "square" },
  sfx_door:     { type: "noise", dur: 0.6, gain: 0.13, filter: "lowpass", freq: 900 },
  sfx_footstep: { type: "impact", freq: 160, dur: 0.16, gain: 0.08 },
  sfx_heart:    { type: "impact", freq: 48, dur: 0.4, gain: 0.2 },
  sfx_thunder:  { type: "noise", dur: 1.8, gain: 0.22, filter: "lowpass", freq: 240 },
  sfx_echo:     { type: "sweep", from: 1200, to: 300, dur: 0.9, gain: 0.09 },
  sfx_rewind:   { type: "sweep", from: 180, to: 1400, dur: 0.5, gain: 0.07, wave: "sawtooth" },
  sfx_unlock:   { type: "arp", notes: [523.25, 659.25, 783.99, 1046.5], dur: 0.12, gain: 0.11, wave: "sine" }
};

export const BGM_IDS = Object.keys(BGM);
export const AMB_IDS = Object.keys(AMB);
export const SFX_IDS = Object.keys(SFX);
export { note };

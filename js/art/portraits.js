/**
 * portraits.js — 正式高清角色立绘（运行时只接受已入库 AI 资源）
 * 120 张立绘：8 角色 × 15 表情，原生 1024×1536 透明 WebP。
 * 正式版不再生成 SVG 占位；缺图会抛错并让测试失败。
 */
import { portraitSrc } from "./artManifest.js";

export const EXPRESSIONS = [
  "neutral", "smile", "soft", "sad", "worried", "surprise", "angry", "blush",
  "cry", "think", "determined", "tired", "empty", "fear", "laugh"
];

export function renderPortrait(charId, expression = "neutral", uid = "") {
  const photo = portraitSrc(charId, expression);
  if (!photo) {
    throw new Error(`[ART] 缺少立绘：assets/characters/${charId}/${charId}_${expression}.webp`);
  }
  return `<img class="portrait-img" src="${photo}" alt="${charId} ${expression}" draggable="false" loading="lazy" decoding="async"${uid ? ` data-uid="${uid}"` : ""}>`;
}

export function portraitSpec(charId) {
  return { id: charId, expressions: EXPRESSIONS.slice() };
}

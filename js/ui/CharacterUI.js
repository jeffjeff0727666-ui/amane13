/**
 * CharacterUI.js — 人物档案卡片
 */
import { CHARACTERS } from "../data/characters.js";
import { renderPortrait } from "../art/portraits.js";
import { portraitThumbSrc } from "../art/artManifest.js";

export function characterCardHTML(charId, { unlocked = true } = {}) {
  const c = CHARACTERS[charId];
  if (!c) return "";
  const portrait = unlocked ? `<img class="portrait-img" src="${portraitThumbSrc(charId, "soft")}" alt="${charId}" loading="lazy" decoding="async">` : "";
  return `<div class="char-card ${unlocked ? "" : "locked"}">
    <div class="cc-art">${portrait || `<div class="cc-silhouette">?</div>`}</div>
    <div class="cc-body">
      <div class="cc-no">${c.en}</div>
      <h4>${c.name}</h4>
      <div class="cc-kana">${c.kana}　·　${c.age}</div>
      <p class="cc-role">${c.role}</p>
      ${unlocked ? `<p class="cc-bio">${c.bio}</p><p class="cc-q">「${c.quote}」</p>` : `<p class="cc-bio faint">尚未在故事中相遇。</p>`}
    </div>
  </div>`;
}

export function characterPortraitThumb(charId, ex = "neutral") {
  return `<div class="cc-thumb">${renderPortrait(charId, ex)}</div>`;
}

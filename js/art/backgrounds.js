/**
 * backgrounds.js — 程序化场景背景（SVG）
 * 全部原创矢量绘制，无外部图片，48 个场景由 14 种场景生成器 × 配色参数派生。
 */

const P = {
  night:   { sky1: "#0a1024", sky2: "#1c2b50", mid: "#0b1426", near: "#05080f", accent: "#7fe6ff", warm: "#ffcf9a", glow: "#66c8ff" },
  dusk:    { sky1: "#241a38", sky2: "#6b3a52", mid: "#241a2c", near: "#0c0812", accent: "#ff9f7a", warm: "#ffc48a", glow: "#ff8f6a" },
  dawn:    { sky1: "#1a2440", sky2: "#7d7fa8", mid: "#2a3350", near: "#0e1220", accent: "#c9d8ff", warm: "#ffd9b0", glow: "#a9c6ff" },
  overcast:{ sky1: "#48525f", sky2: "#8b96a4", mid: "#3d4650", near: "#1a1f26", accent: "#bcd6e8", warm: "#d8c9a8", glow: "#a8c4d8" },
  lab:     { sky1: "#050c14", sky2: "#0e2636", mid: "#071620", near: "#03080e", accent: "#6ff0ff", warm: "#a8fff0", glow: "#3fd8e8" },
  warm:    { sky1: "#241713", sky2: "#4a3228", mid: "#2a1d18", near: "#0d0806", accent: "#ffcf9a", warm: "#ffb46a", glow: "#ff9d5c" },
  void:    { sky1: "#04050a", sky2: "#131a34", mid: "#080b16", near: "#020306", accent: "#b9a8ff", warm: "#9ff0ff", glow: "#8f7bff" },
  archive: { sky1: "#181410", sky2: "#33291c", mid: "#1e1811", near: "#0a0805", accent: "#ffd79a", warm: "#ffbe6a", glow: "#e8b56a" },
  sea:     { sky1: "#08131f", sky2: "#1b4a63", mid: "#0b2233", near: "#040d16", accent: "#8fd8f0", warm: "#ffc890", glow: "#5fb8d8" },
  forest:  { sky1: "#07120f", sky2: "#173a30", mid: "#0b1f19", near: "#030b08", accent: "#9fe8c0", warm: "#d8e8a8", glow: "#5fc89a" }
};

const rnd = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const rect = (x, y, w, h, fill, op = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${op}"/>`;

function stars(n, seed, color) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = rnd(i + seed) * 1920;
    const y = rnd(i + seed + 50) * 520;
    const r = 0.6 + rnd(i + seed + 99) * 1.4;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" opacity="${(0.2 + rnd(i + 7) * 0.6).toFixed(2)}"/>`;
  }
  return s;
}

function rain(n, seed, color, op = 0.35) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = rnd(i + seed) * 2000 - 40;
    const y = rnd(i + seed + 31) * 1080;
    const len = 24 + rnd(i + seed + 77) * 70;
    s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - len * 0.22).toFixed(0)}" y2="${(y + len).toFixed(0)}" stroke="${color}" stroke-width="${(0.8 + rnd(i) * 1.1).toFixed(1)}" opacity="${(op * (0.4 + rnd(i + 5) * 0.8)).toFixed(2)}"/>`;
  }
  return s;
}

function skyline(p, baseY, seed, color, minH, maxH, winColor) {
  let s = "";
  let x = -60;
  let i = 0;
  while (x < 1980) {
    const w = 60 + rnd(i + seed) * 150;
    const h = minH + rnd(i + seed + 9) * (maxH - minH);
    s += `<rect x="${x.toFixed(0)}" y="${(baseY - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${color}"/>`;
    if (winColor) {
      const cols = Math.floor(w / 22);
      const rows = Math.floor(h / 26);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          if (rnd(i * 13 + c * 7 + r * 3) > 0.62) {
            s += `<rect x="${(x + 8 + c * 22).toFixed(0)}" y="${(baseY - h + 14 + r * 26).toFixed(0)}" width="9" height="12" fill="${winColor}" opacity="${(0.25 + rnd(c + r + i) * 0.6).toFixed(2)}"/>`;
          }
        }
      }
    }
    if (rnd(i + 3) > 0.78) {
      s += `<rect x="${(x + w / 2 - 2).toFixed(0)}" y="${(baseY - h - 40).toFixed(0)}" width="3" height="40" fill="${color}"/>`;
      s += `<circle cx="${(x + w / 2).toFixed(0)}" cy="${(baseY - h - 42).toFixed(0)}" r="3" fill="${p.accent}" opacity=".8"/>`;
    }
    x += w + 6 + rnd(i + 11) * 18;
    i++;
  }
  return s;
}

function city(p, opt = {}) {
  const horizon = opt.horizon || 760;
  return `
  ${rect(0, 0, 1920, 1080, `url(#sky)`)}
  ${opt.stars ? stars(120, 3, "#dfefff") : ""}
  <circle cx="${opt.moonX || 1420}" cy="${opt.moonY || 220}" r="${opt.moonR || 74}" fill="${p.warm}" opacity=".14"/>
  <circle cx="${opt.moonX || 1420}" cy="${opt.moonY || 220}" r="${opt.moonR || 40}" fill="${p.warm}" opacity=".22"/>
  <ellipse cx="960" cy="${horizon}" rx="1400" ry="220" fill="${p.glow}" opacity=".14"/>
  ${skyline(p, horizon, 4, p.mid, 120, 420, p.accent)}
  ${skyline(p, horizon + 40, 27, p.mid, 80, 260, null)}
  ${skyline(p, horizon + 90, 61, p.near, 60, 300, p.accent)}
  ${rect(0, horizon + 70, 1920, 1080 - horizon - 70, p.near, 0.94)}
  ${opt.street ? `
    <rect x="0" y="${horizon + 160}" width="1920" height="200" fill="#05080f" opacity=".9"/>
    <g opacity=".5">
      ${Array.from({ length: 7 }).map((_, i) => `<rect x="${140 + i * 260}" y="${horizon + 250}" width="${120 + rnd(i) * 60}" height="3" fill="${p.warm}" opacity=".5"/>`).join("")}
    </g>
    <rect x="0" y="${horizon + 340}" width="1920" height="4" fill="${p.accent}" opacity=".18"/>` : ""}
  ${rain(opt.rain === false ? 0 : 160, 12, "#cfe8ff", 0.3)}
  <ellipse cx="960" cy="1050" rx="1200" ry="180" fill="${p.glow}" opacity=".08"/>`;
}

function interiorRoom(p, opt = {}) {
  const warm = p.warm;
  return `
  ${rect(0, 0, 1920, 1080, p.mid)}
  <rect x="0" y="0" width="1920" height="720" fill="url(#wall)"/>
  ${opt.window === false ? "" : `
  <g>
    <rect x="${opt.winX || 1180}" y="120" width="560" height="520" fill="url(#win)" stroke="${p.near}" stroke-width="14"/>
    <path d="M${(opt.winX || 1180) + 280},120 L${(opt.winX || 1180) + 280},640" stroke="${p.near}" stroke-width="10"/>
    <path d="M${opt.winX || 1180},380 L${(opt.winX || 1180) + 560},380" stroke="${p.near}" stroke-width="10"/>
    <g opacity=".5">${rain(46, 5, "#dff2ff", 0.5)}</g>
    <rect x="${opt.winX || 1180}" y="120" width="560" height="520" fill="${p.accent}" opacity=".05"/>
    <polygon points="${opt.winX || 1180},640 ${(opt.winX || 1180) + 560},640 ${(opt.winX || 1180) + 760},1080 ${(opt.winX || 1180) - 320},1080" fill="${p.accent}" opacity=".05"/>
  </g>`}
  <rect x="0" y="700" width="1920" height="380" fill="url(#floor)"/>
  ${opt.desk === false ? "" : `
  <g>
    <rect x="180" y="560" width="620" height="26" fill="${p.near}" opacity=".95"/>
    <rect x="220" y="586" width="18" height="180" fill="${p.near}"/>
    <rect x="742" y="586" width="18" height="180" fill="${p.near}"/>
    <rect x="430" y="470" width="150" height="90" fill="#0d1420" stroke="${p.accent}" stroke-width="1.5" opacity=".9"/>
    <rect x="444" y="484" width="122" height="62" fill="${p.accent}" opacity=".16"/>
    <ellipse cx="700" cy="546" rx="46" ry="10" fill="${warm}" opacity=".25"/>
    <path d="M700,546 L682,470 L718,470 Z" fill="${warm}" opacity=".22"/>
  </g>`}
  ${opt.bed ? `<g><rect x="1500" y="620" width="360" height="120" rx="8" fill="#141a26"/><rect x="1500" y="596" width="360" height="40" rx="8" fill="#1d2635"/><rect x="1520" y="580" width="120" height="34" rx="10" fill="#2a3446"/></g>` : ""}
  <rect x="0" y="700" width="1920" height="380" fill="url(#floor)" opacity=".8"/>
  <ellipse cx="960" cy="700" rx="900" ry="120" fill="${p.accent}" opacity=".05"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function classroom(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.mid)}
  <rect x="0" y="0" width="1920" height="700" fill="url(#wall)"/>
  <rect x="120" y="140" width="700" height="360" fill="#0c1512" stroke="${p.near}" stroke-width="12"/>
  <g opacity=".35" stroke="#cfe8dd" stroke-width="2">
    ${Array.from({ length: 6 }).map((_, i) => `<line x1="${170}" y1="${200 + i * 44}" x2="${620 - i * 40}" y2="${200 + i * 44}" opacity="${0.5 - i * 0.05}"/>`).join("")}
    <line x1="200" y1="180" x2="200" y2="470"/>
  </g>
  <g>
    <rect x="980" y="120" width="800" height="420" fill="url(#win)" stroke="${p.near}" stroke-width="12"/>
    <path d="M1180,120 L1180,540 M1380,120 L1380,540 M1580,120 L1580,540" stroke="${p.near}" stroke-width="9"/>
    <path d="M980,330 L1780,330" stroke="${p.near}" stroke-width="9"/>
    <g opacity=".35">${rain(40, 21, "#e8f6ff", 0.5)}</g>
    <polygon points="980,540 1780,540 1920,1080 700,1080" fill="${p.accent}" opacity=".07"/>
  </g>
  <rect x="0" y="700" width="1920" height="380" fill="url(#floor)"/>
  ${Array.from({ length: 4 }).map((_, r) => {
    const y = 660 + r * 108;
    const scale = 1 + r * 0.22;
    return Array.from({ length: 5 }).map((_, c) => {
      const x = 160 + c * 340 * scale - r * 40;
      return `<g opacity="${1 - r * 0.12}">
        <rect x="${x}" y="${y}" width="${180 * scale}" height="${16}" fill="#1a2130"/>
        <rect x="${x + 12}" y="${y + 16}" width="10" height="${54 * scale}" fill="#111722"/>
        <rect x="${x + 152 * scale}" y="${y + 16}" width="10" height="${54 * scale}" fill="#111722"/>
      </g>`;
    }).join("");
  }).join("")}
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function lab(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.near)}
  <rect x="0" y="0" width="1920" height="760" fill="url(#wall)"/>
  <g opacity=".22" stroke="${p.accent}" stroke-width="1">
    ${Array.from({ length: 12 }).map((_, i) => `<line x1="${160 + i * 150}" y1="120" x2="${160 + i * 150}" y2="700"/>`).join("")}
    ${Array.from({ length: 6 }).map((_, i) => `<line x1="120" y1="${180 + i * 96}" x2="1800" y2="${180 + i * 96}"/>`).join("")}
  </g>
  <g>
    <rect x="760" y="120" width="400" height="600" rx="200" fill="#08131c" stroke="${p.accent}" stroke-width="2" opacity=".9"/>
    <ellipse cx="960" cy="420" rx="150" ry="250" fill="${p.accent}" opacity=".1"/>
    <ellipse cx="960" cy="420" rx="90" ry="190" fill="${p.accent}" opacity=".12"/>
    <path d="M960,190 C1030,300 1050,520 960,650 C870,520 890,300 960,190 Z" fill="${p.accent}" opacity=".16"/>
    <circle cx="960" cy="300" r="4" fill="#fff" opacity=".8"/>
    <circle cx="990" cy="470" r="3" fill="#fff" opacity=".6"/>
    <rect x="900" y="712" width="120" height="26" fill="#0d2230" stroke="${p.accent}" stroke-width="1"/>
  </g>
  ${Array.from({ length: 2 }).map((_, side) => `
    <g transform="translate(${side ? 1480 : 40},0)">
      <rect x="0" y="220" width="360" height="420" fill="#081118" stroke="${p.accent}" stroke-width="1" opacity=".85"/>
      <rect x="24" y="252" width="312" height="140" fill="${p.accent}" opacity=".09"/>
      ${Array.from({ length: 18 }).map((_, i) => `<rect x="${30 + (i % 9) * 34}" y="${270 + Math.floor(i / 9) * 44}" width="20" height="8" fill="${i % 3 === 0 ? p.warm : p.accent}" opacity="${0.3 + rnd(i + side) * 0.5}"/>`).join("")}
      <rect x="24" y="410" width="312" height="4" fill="${p.accent}" opacity=".3"/>
      ${Array.from({ length: 5 }).map((_, i) => `<rect x="30" y="${430 + i * 34}" width="${100 + rnd(i) * 180}" height="12" fill="${p.accent}" opacity=".12"/>`).join("")}
    </g>`).join("")}
  <rect x="0" y="740" width="1920" height="340" fill="url(#floor)"/>
  <ellipse cx="960" cy="900" rx="520" ry="120" fill="${p.accent}" opacity=".07"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function corridor(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.mid)}
  <polygon points="0,0 1920,0 1220,300 700,300" fill="#0a1220"/>
  <polygon points="0,1080 1920,1080 1220,760 700,760" fill="#080d16"/>
  <polygon points="0,0 700,300 700,760 0,1080" fill="url(#wall)"/>
  <polygon points="1920,0 1220,300 1220,760 1920,1080" fill="url(#wall)"/>
  <rect x="700" y="300" width="520" height="460" fill="${p.accent}" opacity=".10"/>
  <rect x="700" y="300" width="520" height="460" fill="none" stroke="${p.accent}" stroke-width="2" opacity=".3"/>
  ${Array.from({ length: 4 }).map((_, i) => {
    const t = i / 4;
    const w = 520 * (1 - t * 0.55);
    return `<rect x="${960 - w / 2}" y="${300 + t * 90}" width="${w}" height="${460 * (1 - t * 0.3)}" fill="none" stroke="${p.accent}" stroke-width="1" opacity="${0.16 - t * 0.03}"/>`;
  }).join("")}
  ${Array.from({ length: 5 }).map((_, i) => {
    const t = i / 5;
    const lx = 1920 - t * 700;
    const ly = 40 - t * 20;
    return `<g opacity="${0.8 - t * 0.5}"><rect x="${lx - 120}" y="${ly}" width="${180 * (1 - t * 0.5)}" height="10" fill="${p.accent}" opacity=".5"/><ellipse cx="${lx - 30}" cy="${ly + 20}" rx="${200 * (1 - t * 0.5)}" ry="60" fill="${p.accent}" opacity=".06"/></g>`;
  }).join("")}
  ${Array.from({ length: 3 }).map((_, i) => `<rect x="${160 + i * 40}" y="${420 + i * 60}" width="${8 + i * 4}" height="${240 - i * 30}" fill="${p.near}" opacity=".8"/>`).join("")}
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function rooftop(p) {
  return `
  ${rect(0, 0, 1920, 1080, `url(#sky)`)}
  ${stars(80, 9, "#e6f2ff")}
  <circle cx="1560" cy="200" r="70" fill="${p.warm}" opacity=".18"/>
  ${skyline(p, 700, 12, p.mid, 100, 380, p.accent)}
  ${skyline(p, 760, 44, p.near, 80, 240, null)}
  ${rect(0, 700, 1920, 380, "#070b12")}
  <g opacity=".9">
    ${Array.from({ length: 9 }).map((_, i) => `<rect x="${60 + i * 220}" y="${560}" width="10" height="150" fill="#141c28"/>`).join("")}
    <rect x="40" y="548" width="1920" height="12" fill="#1b2637"/>
    <rect x="40" y="640" width="1920" height="6" fill="#1b2637" opacity=".7"/>
  </g>
  <g opacity=".35">${rain(120, 8, "#d6ecff", 0.35)}</g>
  <ellipse cx="960" cy="1000" rx="900" ry="120" fill="${p.accent}" opacity=".07"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function sea(p) {
  return `
  ${rect(0, 0, 1920, 1080, `url(#sky)`)}
  <ellipse cx="960" cy="640" rx="1300" ry="120" fill="${p.warm}" opacity=".18"/>
  ${rect(0, 620, 1920, 460, "#071420")}
  ${Array.from({ length: 16 }).map((_, i) => `<rect x="0" y="${640 + i * 27}" width="1920" height="${2 + rnd(i) * 5}" fill="${p.accent}" opacity="${(0.16 - i * 0.008).toFixed(3)}"/>`).join("")}
  <path d="M0,620 L1920,620" stroke="${p.warm}" stroke-width="2" opacity=".4"/>
  <g opacity=".5">${skyline(p, 616, 71, p.mid, 40, 120, p.accent)}</g>
  ${rain(70, 4, "#dff2ff", 0.22)}
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function forest(p) {
  return `
  ${rect(0, 0, 1920, 1080, `url(#sky)`)}
  <ellipse cx="960" cy="420" rx="700" ry="300" fill="${p.accent}" opacity=".10"/>
  ${Array.from({ length: 3 }).map((_, layer) => {
    let s = "";
    for (let i = 0; i < 14; i++) {
      const x = (i * 150 + layer * 70) % 2000 - 40;
      const h = 500 + rnd(i + layer * 9) * 420;
      const w = 40 + rnd(i + layer * 3) * 70;
      s += `<polygon points="${x},${1080} ${x + w / 2},${1080 - h} ${x + w},${1080}" fill="${layer === 0 ? p.mid : p.near}" opacity="${0.9 - layer * 0.18}"/>`;
    }
    return `<g>${s}</g>`;
  }).join("")}
  ${Array.from({ length: 5 }).map((_, i) => `<polygon points="${920 + i * 24},0 ${960 + i * 30},0 ${240 + i * 30},1080 ${180 + i * 24},1080" fill="${p.accent}" opacity=".04"/>`).join("")}
  <rect x="0" y="900" width="1920" height="180" fill="${p.near}" opacity=".8"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function station(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.near)}
  <rect x="0" y="0" width="1920" height="300" fill="#0a0f18"/>
  ${Array.from({ length: 6 }).map((_, i) => `<rect x="${120 + i * 320}" y="60" width="200" height="14" fill="${p.accent}" opacity=".35"/><ellipse cx="${220 + i * 320}" cy="100" rx="240" ry="60" fill="${p.accent}" opacity=".05"/>`).join("")}
  <g>
    <rect x="0" y="380" width="1920" height="420" fill="#0d141f"/>
    <rect x="0" y="380" width="1920" height="26" fill="#1a2434"/>
    <rect x="0" y="760" width="1920" height="20" fill="${p.accent}" opacity=".45"/>
    ${Array.from({ length: 8 }).map((_, i) => `<rect x="${80 + i * 240}" y="440" width="180" height="110" fill="${p.accent}" opacity=".12" stroke="${p.accent}" stroke-width="1"/><rect x="${100 + i * 240}" y="560" width="140" height="8" fill="${p.near}"/>`).join("")}
    <rect x="0" y="560" width="1920" height="8" fill="#1a2434"/>
  </g>
  <rect x="0" y="780" width="1920" height="300" fill="url(#floor)"/>
  <rect x="0" y="960" width="1920" height="10" fill="${p.warm}" opacity=".5"/>
  ${Array.from({ length: 9 }).map((_, i) => `<rect x="${100 + i * 220}" y="990" width="140" height="6" fill="${p.warm}" opacity=".18"/>`).join("")}
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function server(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.near)}
  <rect x="0" y="0" width="1920" height="820" fill="url(#wall)"/>
  ${Array.from({ length: 3 }).map((_, side) => {
    let s = "";
    for (let i = 0; i < 4; i++) {
      const scale = 1 - i * 0.16;
      const w = 300 * scale;
      const h = 640 * scale;
      const x = side ? 1920 - 240 - i * 230 : 240 + i * 230 - w;
      s += `<g opacity="${0.95 - i * 0.12}">
        <rect x="${x}" y="${760 - h}" width="${w}" height="${h}" fill="#070c14" stroke="${p.accent}" stroke-width="1" opacity=".9"/>
        ${Array.from({ length: 8 }).map((_, r) => `<rect x="${x + 14}" y="${760 - h + 24 + r * h / 9}" width="${w - 28}" height="${h / 16}" fill="${p.accent}" opacity="${0.06 + rnd(r + i + side) * 0.12}"/>`).join("")}
        ${Array.from({ length: 14 }).map((_, l) => `<circle cx="${x + 24 + (l % 7) * (w / 8)}" cy="${760 - h + 40 + Math.floor(l / 7) * 18}" r="2.4" fill="${l % 4 === 0 ? p.warm : p.accent}" opacity="${0.4 + rnd(l + i) * 0.6}"/>`).join("")}
      </g>`;
    }
    return s;
  }).join("")}
  <rect x="700" y="240" width="520" height="520" fill="${p.accent}" opacity=".06"/>
  <rect x="700" y="240" width="520" height="520" fill="none" stroke="${p.accent}" stroke-width="1" opacity=".35"/>
  <circle cx="960" cy="500" r="120" fill="none" stroke="${p.accent}" stroke-width="1" opacity=".4" stroke-dasharray="4 10"/>
  <circle cx="960" cy="500" r="70" fill="${p.accent}" opacity=".08"/>
  <rect x="0" y="760" width="1920" height="320" fill="url(#floor)"/>
  <g opacity=".3">${Array.from({ length: 12 }).map((_, i) => `<rect x="${80 + i * 160}" y="820" width="60" height="${3 + rnd(i) * 6}" fill="${p.accent}"/>`).join("")}</g>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function voidScene(p) {
  let pages = "";
  for (let i = 0; i < 26; i++) {
    const x = rnd(i) * 1700 + 100;
    const y = rnd(i + 5) * 900 + 60;
    const w = 40 + rnd(i + 9) * 90;
    const h = w * 1.4;
    const rot = (rnd(i + 2) - 0.5) * 40;
    pages += `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${rot.toFixed(1)})" opacity="${(0.12 + rnd(i + 3) * 0.4).toFixed(2)}">
      <rect width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="none" stroke="${p.accent}" stroke-width="1"/>
      ${Array.from({ length: 4 }).map((_, l) => `<line x1="${w * 0.14}" y1="${h * (0.22 + l * 0.18)}" x2="${w * 0.86}" y2="${h * (0.22 + l * 0.18)}" stroke="${p.accent}" stroke-width=".8" opacity=".6"/>`).join("")}
    </g>`;
  }
  return `
  ${rect(0, 0, 1920, 1080, `url(#sky)`)}
  <g opacity=".8">${Array.from({ length: 6 }).map((_, i) => `<ellipse cx="960" cy="560" rx="${300 + i * 130}" ry="${170 + i * 76}" fill="none" stroke="${p.accent}" stroke-width="1" opacity="${0.16 - i * 0.02}"/>`).join("")}</g>
  <circle cx="960" cy="540" r="220" fill="${p.accent}" opacity=".05"/>
  <circle cx="960" cy="540" r="90" fill="${p.glow}" opacity=".08"/>
  ${pages}
  <text x="960" y="1050" text-anchor="middle" font-family="serif" font-size="26" letter-spacing="18" fill="${p.accent}" opacity=".12">第十三页</text>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function archive(p) {
  return `
  ${rect(0, 0, 1920, 1080, p.mid)}
  <rect x="0" y="0" width="1920" height="780" fill="url(#wall)"/>
  ${Array.from({ length: 4 }).map((_, r) => `
    <g opacity="${0.95 - r * 0.1}">
      <rect x="0" y="${140 + r * 160}" width="1920" height="${14 + r * 2}" fill="#120e09"/>
      ${Array.from({ length: 26 }).map((_, i) => {
        const w = 18 + rnd(i + r) * 24;
        const h = 70 + rnd(i + r * 3) * 50;
        const col = ["#3a2c1c", "#2a2116", "#463424", "#1e1810"][i % 4];
        return `<rect x="${30 + i * 73}" y="${140 + r * 160 - h}" width="${w}" height="${h}" fill="${col}" stroke="#0a0805" stroke-width="1"/>`;
      }).join("")}
    </g>`).join("")}
  <g>
    <polygon points="900,1080 1020,1080 1010,300 960,260 910,300" fill="#0a0806" opacity=".85"/>
    ${Array.from({ length: 8 }).map((_, i) => `<rect x="${912 + i * 10}" y="${320 + i * 92}" width="76" height="8" fill="#1b140d"/>`).join("")}
  </g>
  <rect x="0" y="780" width="1920" height="300" fill="url(#floor)"/>
  <polygon points="880,0 1060,0 1240,780 700,780" fill="${p.warm}" opacity=".05"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

function street(p) {
  return `
  ${rect(0, 0, 1920, 640, `url(#sky)`)}
  ${skyline(p, 640, 18, p.mid, 200, 520, p.accent)}
  ${rect(0, 560, 1920, 520, "#060a10")}
  <g>
    <rect x="0" y="200" width="420" height="420" fill="${p.near}"/>
    <rect x="1500" y="180" width="420" height="440" fill="${p.near}"/>
    <rect x="60" y="260" width="300" height="80" fill="${p.accent}" opacity=".16"/>
    <rect x="60" y="260" width="300" height="80" fill="none" stroke="${p.accent}" stroke-width="2" opacity=".5"/>
    <text x="90" y="316" font-family="monospace" font-size="42" fill="${p.accent}" opacity=".55" letter-spacing="4">雨見原</text>
  </g>
  <g opacity=".5">
    ${Array.from({ length: 9 }).map((_, i) => `<rect x="${480 + i * 110}" y="${760 + (i % 2) * 40}" width="70" height="8" fill="${p.warm}" opacity=".5"/>`).join("")}
  </g>
  ${rain(180, 6, "#dceeff", 0.3)}
  <ellipse cx="960" cy="880" rx="800" ry="120" fill="${p.accent}" opacity=".07"/>
  <rect x="0" y="0" width="1920" height="1080" fill="url(#vig)"/>`;
}

const KINDS = { city, interiorRoom, classroom, lab, corridor, rooftop, sea, forest, station, server, voidScene, archive, street };

function defs(p, id) {
  return `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.sky1}"/><stop offset="72%" stop-color="${p.sky2}"/><stop offset="100%" stop-color="${p.mid}"/>
    </linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.mid}"/><stop offset="100%" stop-color="${p.near}"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.near}"/><stop offset="100%" stop-color="${p.sky1}"/>
    </linearGradient>
    <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.sky1}"/><stop offset="100%" stop-color="${p.sky2}"/>
    </linearGradient>
    <radialGradient id="vig" cx="50%" cy="48%" r="72%">
      <stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/>
    </radialGradient>
  </defs>`;
}

export const BACKGROUNDS = {
  bg_prologue_dream:  { kind: "voidScene", pal: "void" },
  bg_bedroom_night:   { kind: "interiorRoom", pal: "night", opt: { bed: true, winX: 1120 } },
  bg_bedroom_dawn:    { kind: "interiorRoom", pal: "dawn", opt: { bed: true, winX: 1120 } },
  bg_city_rain:       { kind: "city", pal: "night", opt: { rain: true, street: true } },
  bg_city_night:      { kind: "city", pal: "night", opt: { rain: true, stars: true } },
  bg_city_dusk:       { kind: "city", pal: "dusk", opt: { rain: true } },
  bg_city_dawn:       { kind: "city", pal: "dawn", opt: { rain: false } },
  bg_city_overcast:   { kind: "city", pal: "overcast", opt: { rain: false, street: true } },
  bg_street_rain:     { kind: "street", pal: "night" },
  bg_street_dusk:     { kind: "street", pal: "dusk" },
  bg_academy_gate:    { kind: "street", pal: "overcast" },
  bg_classroom_day:   { kind: "classroom", pal: "overcast" },
  bg_classroom_rain:  { kind: "classroom", pal: "dawn" },
  bg_classroom_dusk:  { kind: "classroom", pal: "dusk" },
  bg_rooftop_rain:    { kind: "rooftop", pal: "night" },
  bg_rooftop_dusk:    { kind: "rooftop", pal: "dusk" },
  bg_rooftop_dawn:    { kind: "rooftop", pal: "dawn" },
  bg_rooftop_night:   { kind: "rooftop", pal: "night" },
  bg_lab_main:        { kind: "lab", pal: "lab" },
  bg_lab_cold:        { kind: "lab", pal: "night" },
  bg_lab_amber:       { kind: "lab", pal: "warm" },
  bg_corridor_white:  { kind: "corridor", pal: "lab" },
  bg_corridor_dark:   { kind: "corridor", pal: "night" },
  bg_corridor_red:    { kind: "corridor", pal: "dusk" },
  bg_server_hall:     { kind: "server", pal: "lab" },
  bg_server_deep:     { kind: "server", pal: "void" },
  bg_archive:         { kind: "archive", pal: "archive" },
  bg_archive_dark:    { kind: "archive", pal: "night" },
  bg_station_night:   { kind: "station", pal: "night" },
  bg_station_dawn:    { kind: "station", pal: "dawn" },
  bg_station_empty:   { kind: "station", pal: "overcast" },
  bg_sea_night:       { kind: "sea", pal: "sea" },
  bg_sea_dawn:        { kind: "sea", pal: "dawn" },
  bg_sea_dusk:        { kind: "sea", pal: "dusk" },
  bg_forest_rain:     { kind: "forest", pal: "forest" },
  bg_forest_dawn:     { kind: "forest", pal: "dawn" },
  bg_void:            { kind: "voidScene", pal: "void" },
  bg_void_deep:       { kind: "voidScene", pal: "night" },
  bg_void_warm:       { kind: "voidScene", pal: "warm" },
  bg_flooded_street:  { kind: "street", pal: "sea" },
  bg_ruins:           { kind: "city", pal: "overcast", opt: { rain: true, horizon: 700 } },
  bg_room_warm:       { kind: "interiorRoom", pal: "warm", opt: { desk: false, bed: true, winX: 200 } },
  bg_room_cold:       { kind: "interiorRoom", pal: "lab", opt: { desk: false, window: false } },
  bg_apartment:       { kind: "interiorRoom", pal: "warm", opt: { winX: 1240 } },
  bg_office:          { kind: "interiorRoom", pal: "overcast", opt: { desk: true, winX: 200 } },
  bg_bridge:          { kind: "city", pal: "dusk", opt: { rain: true, horizon: 640 } },
  bg_plaza_rain:      { kind: "street", pal: "overcast" },
  bg_black:           { kind: "voidScene", pal: "void" },
  bg_white:           { kind: "voidScene", pal: "dawn" }
};

import { backgroundSrc } from "./artManifest.js";

const cache = new Map();
const dataCache = new Map();

export function backgroundSVG(id) {
  const spec = BACKGROUNDS[id] || BACKGROUNDS.bg_city_night;
  const p = P[spec.pal] || P.night;
  const fn = KINDS[spec.kind] || city;
  const body = fn(p, spec.opt || {});
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">${defs(p, id)}${body}</svg>`;
}

export function backgroundData(id) {
  const photo = backgroundSrc(id);
  if (!photo) {
    throw new Error(`[ART] 缺少背景：assets/backgrounds/${id}.avif`);
  }
  return photo;
}

/** 是否为正式 AI 背景图（false 表示回退到占位矢量） */
export function hasPhotoBackground(id) { return !!backgroundSrc(id); }

export function backgroundURL(id) {
  if (cache.has(id)) return cache.get(id);
  const url = `url('${backgroundData(id)}')`;
  cache.set(id, url);
  return url;
}

export function hasBackground(id) { return !!BACKGROUNDS[id]; }
export function backgroundList() { return Object.keys(BACKGROUNDS); }

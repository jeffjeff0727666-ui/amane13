/**
 * MainMenu.js — 主菜单
 */
import { backgroundURL } from "../art/backgrounds.js";
import { GAME } from "../data/config.js";
import { uiSrc } from "../art/artManifest.js";

export class MainMenu {
  constructor(events) {
    this.events = events;
    this.el = null;
  }

  show({ hasSave = false, echoes = 0, endings = 0, version = GAME.version, onAction }) {
    this.hide();
    const el = document.createElement("div");
    el.className = "screen main-menu";
    el.style.padding = "0";
    el.innerHTML = `
      <div class="mm-bg" style="background-image:url('${uiSrc("menu_bg") || backgroundURL("bg_rooftop_dusk")}')"></div>
      <div class="mm-inner">
        <div class="mm-titleblock">
          <div class="mm-logo"><span>雨</span><span>境</span><span>十</span><span>三</span><span>页</span></div>
          <div class="mm-en">AMANE · THE THIRTEENTH PAGE</div>
          <div class="mm-tag">如果幸福可以被计算，人类还需要自由吗？</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;flex-wrap:wrap">
          <nav class="mm-nav">
            <button class="nav-item primary" data-act="new"><span class="idx">01</span>开始游戏</button>
            <button class="nav-item" data-act="continue" ${hasSave ? "" : "disabled"}><span class="idx">02</span>继续游戏</button>
            <button class="nav-item" data-act="chapter" ${hasSave ? "" : "disabled"}><span class="idx">03</span>章节选择</button>
            <button class="nav-item" data-act="load" ${hasSave ? "" : "disabled"}><span class="idx">04</span>读取存档</button>
            <button class="nav-item" data-act="gallery"><span class="idx">05</span>回忆图鉴</button>
            <button class="nav-item" data-act="endings"><span class="idx">06</span>结局图鉴</button>
            <button class="nav-item" data-act="achievements"><span class="idx">07</span>成就</button>
            <button class="nav-item" data-act="settings"><span class="idx">08</span>设置</button>
            <button class="nav-item" data-act="about"><span class="idx">09</span>关于</button>
          </nav>
          <div style="min-width:220px">
            <div class="mm-foot" style="margin-bottom:10px">
              <span>残响 ${echoes} / 13</span><span>结局 ${endings} / 10</span>
            </div>
            <div class="mm-foot"><span>v${version}</span><span class="mm-rainhint">RAIN SCHEDULED 16:59</span></div>
          </div>
        </div>
      </div>`;
    document.getElementById("overlay-root").appendChild(el);
    this.el = el;
    el.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("mouseenter", () => this.events.emit("sfx", "sfx_hover"));
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        this.events.emit("sfx", "sfx_confirm");
        onAction(btn.dataset.act);
      });
    });
  }

  hide() {
    if (this.el) { this.el.remove(); this.el = null; }
  }

  get visible() { return !!this.el; }
}

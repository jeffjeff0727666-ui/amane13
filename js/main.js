/**
 * main.js — 入口
 * 启动顺序：注册 SW → 完整预载全部美术资源 → 初始化游戏 → 显示首页。
 */
import { Game } from "./core/Game.js";
import { installDebug } from "./debug.js";
import { AssetPreloader } from "./core/AssetPreloader.js";

async function start() {
  const preloader = new AssetPreloader();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("[AMANE-13] Service Worker 注册失败", err);
    });
  }

  try {
    await preloader.run();
  } catch (err) {
    preloader.fail(err);
    return;
  }

  try {
    const game = new Game();
    window.__AMANE__ = game;
    installDebug(game);
    await game.boot();
    window.__AMANE_BOOTED__ = true;
    document.getElementById("boot-error").classList.add("hidden");
    // 等首页完成一帧绘制后再撤掉预载层。
    requestAnimationFrame(() => requestAnimationFrame(() => preloader.finish()));
  } catch (err) {
    console.error("[AMANE-13] 启动失败", err);
    const el = document.getElementById("boot-error");
    if (el) {
      el.classList.remove("hidden");
      const card = el.querySelector(".boot-card");
      if (card) {
        const p = document.createElement("p");
        p.className = "boot-note";
        p.textContent = "错误：" + (err && err.message ? err.message : String(err));
        card.appendChild(p);
      }
    }
    preloader.finish();
  }
}

start();

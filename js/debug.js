/**
 * debug.js — 开发与验收用控制台工具（不影响正常游玩）
 * 用法：在控制台调用 __AMANE_DEBUG__.help()
 */
import { CHAPTERS, CHAPTER_INDEX } from "./data/config.js";
import { ECHOES } from "./data/echoes.js";

export function installDebug(game) {
  const api = {
    help() {
      console.log(`AMANE-13 调试工具
  __AMANE_DEBUG__.state()                 查看状态
  __AMANE_DEBUG__.vars()                  查看核心变量
  __AMANE_DEBUG__.goto("ch05")            跳到章节开头
  __AMANE_DEBUG__.scene("am13_ch05_scene002") 跳到指定场景
  __AMANE_DEBUG__.set({truth:9})          设置变量
  __AMANE_DEBUG__.echo("all")             收集全部残响
  __AMANE_DEBUG__.flag("ss_nagi")         设置标记
  __AMANE_DEBUG__.ending("E10")           直达结局
  __AMANE_DEBUG__.chapters()              章节清单`);
    },
    state() { return game.state.summary(); },
    vars() { return { ...game.state.vars }; },
    chapters() { return CHAPTERS.map((c) => `${c.id}  ${c.no} ${c.title}`).join("\n"); },
    async goto(id) {
      const ch = CHAPTER_INDEX[id];
      if (!ch) return console.warn("未知章节", id);
      game.mainMenu.hide();
      game.beginStory();
      game.state.resetAll();
      game.state.chapterId = id;
      game.profile.unlockChapter(id);
      return game.story.startChapter(id);
    },
    scene(id) {
      game.mainMenu.hide();
      game.beginStory();
      return game.story.run(id, 0);
    },
    set(vars) { game.state.apply(vars); return game.state.vars; },
  assign(vars) { game.state.applyAbs(vars); return game.state.vars; },
    echo(id = "all") {
      const list = id === "all" ? ECHOES.map((e) => e.id) : [id];
      list.forEach((x) => game.memory.collect(x));
      return game.state.echoes;
    },
    flag(name) { game.state.flag(name); return game.state.flags; },
    ending(id) {
      game.events.emit("ending", id);
    },
    save(slot = "quick") { return game.saveSlot(slot); },
    load(slot = "quick") { return game.loadSlot(slot); }
  };
  window.__AMANE_DEBUG__ = api;
  return api;
}

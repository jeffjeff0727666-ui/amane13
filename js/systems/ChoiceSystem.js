/**
 * ChoiceSystem.js — 选项过滤、变量结算、分支跳转
 */
import { safeEvaluate } from "../core/Condition.js";

export class ChoiceSystem {
  constructor(ui, { state, events }) {
    this.ui = ui;
    this.state = state;
    this.events = events;
  }

  filter(options) {
    return (options || []).filter((opt) => {
      if (opt.cond && !safeEvaluate(opt.cond, this.state, "choice")) return false;
      return true;
    });
  }

  async ask(prompt, options) {
    const usable = this.filter(options);
    if (!usable.length) {
      console.warn("[Choice] 无可选项，自动跳过");
      return null;
    }
    if (usable.length === 1 && usable[0].auto !== false) {
      // 只有一个可选项时仍然展示，保证玩家知道发生了什么
    }
    const chosen = await this.ui.ask(prompt, usable);
    if (chosen) this.apply(chosen);
    return chosen;
  }

  apply(opt) {
    const { state } = this;
    if (opt.set) state.apply(opt.set);
    if (opt.aff) state.applyAff(opt.aff);
    if (opt.flag) {
      if (Array.isArray(opt.flag)) opt.flag.forEach((f) => state.flag(f));
      else state.flag(opt.flag);
    }
    if (opt.echo && state.addEcho(opt.echo)) this.events.emit("echo", opt.echo);
    state.logChoice(state.sceneId, opt.text, { set: opt.set, aff: opt.aff, flag: opt.flag });
    this.events.emit("state-changed", state.summary());
  }
}

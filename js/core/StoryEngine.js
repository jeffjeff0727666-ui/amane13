/**
 * StoryEngine.js — 剧情解释器
 * 数据驱动、安全条件解析、节点引用校验、防止死循环。
 */
import { safeEvaluate } from "./Condition.js";
import { CHAPTER_INDEX } from "../data/config.js";

export class StoryEngine {
  constructor(ctx) {
    this.ctx = ctx; // { state, scene, dialogue, choice, explore, memory, mail, achievement, audio, events, resources, hooks }
    this.scenes = new Map();
    this.chapters = new Map();
    this.session = 0;
    this.running = false;
    this._abort = false;
    this.guard = 0;
  }

  registerChapter(mod) {
    if (!mod || !mod.id) return;
    this.chapters.set(mod.id, mod);
    for (const [sid, scene] of Object.entries(mod.scenes || {})) {
      if (this.scenes.has(sid)) console.warn("[Story] 重复场景 ID:", sid);
      this.scenes.set(sid, { chapterId: mod.id, scene });
    }
  }

  registerAll(list) { list.forEach((m) => this.registerChapter(m)); }

  getChapter(id) { return this.chapters.get(id); }

  getScene(id) { return this.scenes.get(id); }

  startChapter(chapterId, sceneId = null) {
    const ch = this.chapters.get(chapterId);
    if (!ch) { console.warn("[Story] 未找到章节", chapterId); return null; }
    const sid = sceneId || ch.start;
    this.ctx.state.chapterId = chapterId;
    return this.run(sid, 0);
  }

  resume() {
    const { state } = this.ctx;
    if (!state.sceneId) return this.startChapter("prologue");
    return this.run(state.sceneId, state.commandIndex || 0);
  }

  stop() {
    this.session++;
    this.running = false;
  }

  async run(sceneId, index = 0) {
    const gen = ++this.session;
    this.running = true;
    this.guard = 0;
    const state = this.ctx.state;
    let sid = sceneId;
    let i = index;
    this.ctx.events.emit("story-start", { sceneId: sid });

    try {
      while (true) {
        if (gen !== this.session) throw new Error("__ABORT__");
        if (++this.guard > 20000) throw new Error("剧情执行步数超限，可能存在死循环");
        const entry = this.scenes.get(sid);
        if (!entry) {
          console.warn("[Story] 无效场景:", sid);
          this.ctx.events.emit("story-error", { sceneId: sid, reason: "missing-scene" });
          break;
        }
        const scene = entry.scene;
        state.sceneId = sid;
        state.chapterId = entry.chapterId;
        if (i === 0) await this.enterScene(scene, entry);

        const lines = scene.lines || [];
        if (i >= lines.length) {
          const fallback = scene.next || this.findNextChapter(entry.chapterId);
          if (fallback) {
            if (fallback.startsWith("am13_")) { sid = fallback; i = 0; continue; }
            const nextCh = this.chapters.get(fallback);
            if (nextCh) {
              this.ctx.events.emit("chapter-change", nextCh);
              sid = nextCh.start; i = 0; continue;
            }
          }
          this.ctx.events.emit("story-end", { chapterId: entry.chapterId });
          break;
        }

        const cmd = lines[i];
        state.commandIndex = i;
        if (cmd.skipIf && safeEvaluate(cmd.skipIf, state, "skipIf")) { i++; continue; }
        const outcome = await this.exec(cmd, { sid, i, entry, scene });

        if (this.ctx.afterCommand) this.ctx.afterCommand();

        if (!outcome) { i++; continue; }
        if (outcome.stop) break;
        if (outcome.jump) {
          if (outcome.jumpStack && outcome.returnFrame) {
            const stack = (state.flags.__retStack = state.flags.__retStack || []);
            stack.push(outcome.returnFrame);
          }
          sid = outcome.jump; i = 0; continue;
        }
        if (outcome.ret) {
          const stack = state.flags.__retStack || [];
          const frame = stack.pop();
          if (frame) { sid = frame.scene; i = frame.index; continue; }
          const fallback = outcome.fallback || this.findNextChapter(entry.chapterId);
          if (fallback && this.scenes.has(fallback)) { sid = fallback; i = 0; continue; }
          break;
        }
      }
    } catch (err) {
      if (err && err.message === "__ABORT__") { this.running = false; return; }
      console.error("[Story] 运行错误:", err);
      this.ctx.events.emit("story-error", { sceneId: sid, error: String(err) });
    }
    this.running = false;
  }

  findNextChapter(currentId) {
    const idx = CHAPTER_INDEX[currentId];
    if (!idx) return null;
    const list = Object.values(CHAPTER_INDEX).sort((a, b) => a.index - b.index);
    const next = list[idx.index + 1];
    return next ? next.id : null;
  }

  async enterScene(scene, entry) {
    const { scene: scn, state, resources, events } = { scene: this.ctx.scene, state: this.ctx.state, resources: this.ctx.resources, events: this.ctx.events };
    const s = scene;
    await scn.preloadScene(s);
    if (s.bg) {
      resources.preload([s.bg]);
      scn.setBackground(s.bg);
      const keys = [...this.scenes.keys()];
      const next = this.scenes.get(keys[keys.indexOf(s.id) + 1]);
      if (next && next.scene && next.scene.bg) resources.preload([next.scene.bg]);
    }
    if (s.cg !== undefined) { if (s.cg) await scn.showCG(s.cg); else scn.hideCG(); }
    if (s.bgm !== undefined) { if (s.bgm) this.ctx.audio.playBgm(s.bgm); else this.ctx.audio.stopBgm(); }
    if (s.amb !== undefined) { if (s.amb) this.ctx.audio.playAmb(s.amb); else this.ctx.audio.stopAmb(); }
    if (s.weather !== undefined) scn.setWeather(s.weather);
    if (s.clearChars) scn.hideAllCharacters();
    events.emit("scene-enter", { id: s.id, chapterId: entry.chapterId, title: s.title });
    if (this.ctx.hooks && this.ctx.hooks.autosave) this.ctx.hooks.autosave();
  }

  async exec(cmd, ctxInfo) {
    const { state, scene: scn, dialogue, choice, explore, memory, mail, events, audio } = this.ctx;
    const { sid, i } = ctxInfo;

    switch (cmd.t) {
      case "say": {
        if (cmd.who) {
          scn.focusSpeaker(cmd.who);
          if (cmd.ex && scn.chars.has(cmd.who)) await scn.setExpression(cmd.who, cmd.ex);
        } else scn.focusSpeaker(null);
        state.stats.lines++;
        await dialogue.say({ who: cmd.who, text: cmd.text });
        return null;
      }
      case "narr":
        scn.focusSpeaker(null);
        state.stats.lines++;
        await dialogue.say({ who: null, text: cmd.text, narration: true });
        return null;

      case "bg":
        this.ctx.resources.preload([cmd.id]);
        scn.setBackground(cmd.id);
        return null;

      case "bgm":
        if (cmd.id) audio.playBgm(cmd.id, cmd.fade ?? 1.4); else audio.stopBgm(cmd.fade ?? 1.2);
        return null;

      case "amb":
        if (cmd.id) audio.playAmb(cmd.id, cmd.fade ?? 1.6); else audio.stopAmb(cmd.fade ?? 1.2);
        return null;

      case "sfx": audio.sfx(cmd.id); return null;

      case "weather": scn.setWeather(cmd.type || "none"); return null;

      case "show":
        await scn.showCharacter(cmd.who, cmd.ex || "neutral", cmd.pos || "center");
        return null;

      case "hide": scn.hideCharacter(cmd.who); return null;

      case "hideAll": scn.hideAllCharacters(); return null;

      case "ex": await scn.setExpression(cmd.who, cmd.ex); return null;

      case "cg":
        if (cmd.id) { await scn.showCG(cmd.id); if (!this.ctx.profile.cg.includes(cmd.id)) this.ctx.profile.cg.push(cmd.id); }
        else scn.hideCG();
        return null;

      case "fx": scn.fx(cmd.name); return null;

      case "set": state.apply(cmd.vars || {}); events.emit("state-changed", state.summary()); return null;

      case "aff": state.applyAff(cmd.aff || {}); events.emit("state-changed", state.summary()); return null;

      case "flag": (Array.isArray(cmd.name) ? cmd.name : [cmd.name]).forEach((f) => state.flag(f, cmd.value === undefined ? true : cmd.value)); return null;

      case "echo":
        memory.collect(cmd.id);
        return null;

      case "mail": mail.unlock(cmd.id); return null;

      case "title":
        await scn.titleCard(cmd.text, cmd.sub || "", cmd.no || "");
        return null;

      case "wait":
        await new Promise((r) => setTimeout(r, cmd.ms || 500));
        return null;

      case "choice": {
        const chosen = await choice.ask(cmd.text || "", cmd.options || []);
        if (!chosen) return null;
        if (chosen.echo) memory.collect(chosen.echo);
        if (chosen.mail) mail.unlock(chosen.mail);
        if (chosen.jump) {
          if (chosen.call) return { jump: chosen.jump, jumpStack: true, returnFrame: { scene: sid, index: i + 1 } };
          return { jump: chosen.jump };
        }
        return null;
      }

      case "if": {
        const ok = safeEvaluate(cmd.cond, state, `if@${sid}:${i}`);
        const target = ok ? cmd.then : cmd.else;
        return target ? { jump: target } : null;
      }

      case "jump": return { jump: cmd.to };

      case "call": return { jump: cmd.to, jumpStack: true, returnFrame: { scene: sid, index: i + 1 } };

      case "ret": return { ret: true, fallback: cmd.to || null };

      case "chapter": {
        const ch = this.chapters.get(cmd.id);
        if (ch) { events.emit("chapter-change", ch); return { jump: ch.start }; }
        return null;
      }

      case "explore":
        await explore.open(cmd.id);
        events.emit("state-changed", state.summary());
        return null;

      case "end": {
        state.endingId = cmd.id;
        events.emit("ending", cmd.id);
        return { stop: true };
      }

      case "route": {
        if (!this.ctx.routes) return null;
        const endingId = this.ctx.routes.pick(state);
        state.endingId = endingId;
        events.emit("ending-route", endingId);
        return { jump: `am13_${endingId}_scene` };
      }

      default:
        console.warn("[Story] 未知指令:", cmd.t, "at", sid, i);
        return null;
    }
  }
}

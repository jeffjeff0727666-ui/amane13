/**
 * AudioSystem.js — Web Audio 程序化音乐 / 环境音 / 音效
 * 无外部音频文件；Safari 自动播放限制通过首次交互解锁处理。
 */
import { BGM, AMB, SFX, SCALES } from "../data/audio.js";

const PAD_TYPE = { warm: "triangle", cold: "sawtooth", glass: "sine" };

export class AudioSystem {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.ready = false;
    this.currentBgm = null;
    this.currentAmb = null;
    this.track = null;
    this.amb = null;
    this.gen = 0;
    this.noiseBuffer = null;
    this.muted = false;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 1;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.ambGain = this.ctx.createGain();
    this.musicGain.connect(this.master);
    this.sfxGain.connect(this.master);
    this.ambGain.connect(this.master);
    this.noiseBuffer = this.makeNoise(2);
    this.ready = true;
    this.applyVolumes();
  }

  unlock() {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  }

  makeNoise(sec) {
    const len = Math.floor(this.ctx.sampleRate * sec);
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const s = this.settings;
    this.musicGain.gain.value = this.muted ? 0 : s.bgm * 0.55;
    this.sfxGain.gain.value = this.muted ? 0 : s.sfx;
    this.ambGain.gain.value = this.muted ? 0 : s.amb * 0.8;
  }

  setMuted(m) { this.muted = m; this.applyVolumes(); }

  /* ── BGM ─────────────────────────────── */
  playBgm(id, fade = 1.4) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;
    if (this.currentBgm === id) return;
    this.stopBgm(fade);
    const spec = BGM[id];
    if (!spec) return;
    const gen = ++this.gen;
    const scale = SCALES[spec.scale] || SCALES.aeolian;
    const trackGain = this.ctx.createGain();
    trackGain.gain.value = 0;
    trackGain.connect(this.musicGain);
    trackGain.gain.linearRampToValueAtTime(0.9, this.ctx.currentTime + 1.6);
    const barLen = (60 / spec.bpm) * 4;
    const track = { id, gain: trackGain, timer: null, nodes: new Set() };
    const barFn = () => {
      if (gen !== this.gen) return;
      this.scheduleBar(spec, scale, barLen, track);
    };
    barFn();
    track.timer = setInterval(barFn, barLen * 1000);
    this.track = track;
    this.currentBgm = id;
  }

  scheduleBar(spec, scale, barLen, track) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + 0.08;
    const bar = track.bar = (track.bar || 0) + 1;
    const chordDeg = spec.chords[(bar - 1) % spec.chords.length];
    const N = scale.length;
    const semis = [0, 2, 4].map((o) => scale[(chordDeg + o) % N] + 12 * Math.floor((chordDeg + o) / N));

    // 铺底和弦
    semis.forEach((semi, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      osc.type = PAD_TYPE[spec.pad] || "sine";
      osc.frequency.value = spec.root * 2 * Math.pow(2, semi / 12);
      osc.detune.value = (i - 1) * 7;
      filter.type = "lowpass";
      filter.frequency.value = spec.pad === "cold" ? 900 : 1600;
      filter.Q.value = 0.7;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.055, t0 + barLen * 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + barLen * 1.02);
      osc.connect(filter).connect(gain).connect(track.gain);
      osc.start(t0);
      osc.stop(t0 + barLen * 1.05);
    });

    // 低音
    const bass = this.ctx.createOscillator();
    const bGain = this.ctx.createGain();
    bass.type = "sine";
    bass.frequency.value = spec.root * 0.5 * Math.pow(2, scale[chordDeg % scale.length] / 12);
    bGain.gain.setValueAtTime(0.0001, t0);
    bGain.gain.exponentialRampToValueAtTime(0.09, t0 + 0.6);
    bGain.gain.exponentialRampToValueAtTime(0.0001, t0 + barLen);
    bass.connect(bGain).connect(track.gain);
    bass.start(t0);
    bass.stop(t0 + barLen);

    // 琶音
    if (spec.arp) {
      const steps = 8;
      const step = barLen / steps;
      for (let i = 0; i < steps; i++) {
        if (Math.random() > spec.density) continue;
        const pick = scale[(chordDeg + [0, 2, 4, 6, 4, 2][i % 6]) % scale.length];
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const f = this.ctx.createBiquadFilter();
        const when = t0 + i * step + (Math.random() * step * 0.15);
        osc.type = spec.wave;
        osc.frequency.value = spec.root * 4 * Math.pow(2, pick / 12);
        f.type = "lowpass";
        f.frequency.value = 3200;
        g.gain.setValueAtTime(0.0001, when);
        g.gain.exponentialRampToValueAtTime(0.028, when + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, when + step * 1.6);
        osc.connect(f).connect(g).connect(track.gain);
        osc.start(when);
        osc.stop(when + step * 1.8);
      }
    }

    // 每四小节一次钟声
    if (bar % 4 === 0 && spec.mood !== "heart") {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = spec.root * 8;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.03, t0 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.4);
      osc.connect(g).connect(track.gain);
      osc.start(t0);
      osc.stop(t0 + 3.6);
    }
  }

  stopBgm(fade = 1.0) {
    if (!this.track) { this.currentBgm = null; return; }
    this.gen++;
    const track = this.track;
    clearInterval(track.timer);
    const now = this.ctx.currentTime;
    try {
      track.gain.gain.cancelScheduledValues(now);
      track.gain.gain.setValueAtTime(track.gain.gain.value, now);
      track.gain.gain.linearRampToValueAtTime(0.0001, now + fade);
    } catch (e) { /* noop */ }
    setTimeout(() => { try { track.gain.disconnect(); } catch (e) {} }, (fade + 0.3) * 1000);
    this.track = null;
    this.currentBgm = null;
  }

  /* ── 环境音 ─────────────────────────── */
  playAmb(id, fade = 1.6) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;
    if (this.currentAmb === id) return;
    this.stopAmb(fade * 0.8);
    const spec = AMB[id];
    if (!spec) return;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;
    gain.connect(this.ambGain);
    const now = this.ctx.currentTime;
    gain.gain.linearRampToValueAtTime(1, now + fade);
    const nodes = [];
    for (const layer of spec.layers) {
      if (layer.type === "noise") {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = layer.filter || "bandpass";
        filter.frequency.value = layer.freq || 1000;
        filter.Q.value = layer.q || 1;
        const lg = this.ctx.createGain();
        lg.gain.value = layer.gain || 0.1;
        src.connect(filter).connect(lg).connect(gain);
        src.start();
        nodes.push(src, filter, lg);
        if (layer.lfo) this.addLfo(lg.gain, layer.lfo, layer.gain * 0.35);
      } else {
        const osc = this.ctx.createOscillator();
        osc.type = layer.wave || "sine";
        osc.frequency.value = layer.freq || 60;
        const lg = this.ctx.createGain();
        lg.gain.value = layer.gain || 0.01;
        osc.connect(lg).connect(gain);
        osc.start();
        nodes.push(osc, lg);
        if (layer.lfo || layer.tick) this.addLfo(lg.gain, layer.lfo || layer.tick, (layer.gain || 0.01) * 0.8);
      }
    }
    this.amb = { id, gain, nodes };
    this.currentAmb = id;
  }

  addLfo(param, hz, depth) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.value = hz;
    g.gain.value = depth;
    osc.connect(g).connect(param);
    osc.start();
    return osc;
  }

  stopAmb(fade = 1.0) {
    if (!this.amb) { this.currentAmb = null; return; }
    const amb = this.amb;
    const now = this.ctx.currentTime;
    try {
      amb.gain.gain.cancelScheduledValues(now);
      amb.gain.gain.setValueAtTime(amb.gain.gain.value, now);
      amb.gain.gain.linearRampToValueAtTime(0.0001, now + fade);
    } catch (e) {}
    setTimeout(() => {
      for (const n of amb.nodes) { try { if (n.stop) n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} }
      try { amb.gain.disconnect(); } catch (e) {}
    }, (fade + 0.2) * 1000);
    this.amb = null;
    this.currentAmb = null;
  }

  /* ── 音效 ───────────────────────────── */
  sfx(id) {
    if (!this.ctx) return;
    const spec = SFX[id];
    if (!spec) return;
    const t = this.ctx.currentTime;
    const out = this.ctx.createGain();
    out.gain.value = spec.gain || 0.12;
    out.connect(this.sfxGain);

    if (spec.type === "blip") {
      const osc = this.ctx.createOscillator();
      osc.type = spec.wave || "sine";
      osc.frequency.value = spec.freq;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(spec.gain || 0.1, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur);
      osc.connect(g).connect(this.sfxGain);
      osc.start(t); osc.stop(t + spec.dur + 0.02);
    } else if (spec.type === "noise") {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = spec.filter || "highpass";
      f.frequency.value = spec.freq || 1500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(spec.gain || 0.1, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur);
      src.connect(f).connect(g).connect(this.sfxGain);
      src.start(t); src.stop(t + spec.dur + 0.05);
    } else if (spec.type === "arp") {
      spec.notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const when = t + i * spec.dur;
        osc.type = spec.wave || "sine";
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, when);
        g.gain.exponentialRampToValueAtTime(spec.gain || 0.1, when + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, when + spec.dur * 2.2);
        osc.connect(g).connect(this.sfxGain);
        osc.start(when); osc.stop(when + spec.dur * 2.4);
      });
    } else if (spec.type === "sweep") {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = spec.wave || "sine";
      osc.frequency.setValueAtTime(spec.from, t);
      osc.frequency.exponentialRampToValueAtTime(spec.to, t + spec.dur);
      g.gain.setValueAtTime(spec.gain || 0.08, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur);
      osc.connect(g).connect(this.sfxGain);
      osc.start(t); osc.stop(t + spec.dur + 0.05);
    } else if (spec.type === "impact") {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(spec.freq, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, spec.freq * 0.4), t + spec.dur);
      g.gain.setValueAtTime(spec.gain || 0.2, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur);
      osc.connect(g).connect(this.sfxGain);
      osc.start(t); osc.stop(t + spec.dur + 0.05);
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = "lowpass"; f.frequency.value = 700;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime((spec.gain || 0.2) * 0.5, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur * 0.6);
      src.connect(f).connect(ng).connect(this.sfxGain);
      src.start(t); src.stop(t + spec.dur);
    } else if (spec.type === "glitch") {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "square";
      for (let i = 0; i < 8; i++) {
        osc.frequency.setValueAtTime(200 + Math.random() * 1800, t + i * (spec.dur / 8));
      }
      g.gain.setValueAtTime(spec.gain || 0.1, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + spec.dur);
      osc.connect(g).connect(this.sfxGain);
      osc.start(t); osc.stop(t + spec.dur + 0.02);
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === "running") this.ctx.suspend().catch(() => {});
  }

  resume() {
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  }
}

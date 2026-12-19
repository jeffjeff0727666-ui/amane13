/**
 * Condition.js — 安全的条件解析器（不使用 eval / Function）
 * 支持：变量、flags.xxx、echoes.len、aff.<char>.<key>
 * 运算符：>= <= > < == != && || ! ( )
 * 也支持裸标识符（例如 nagi_truth），视为 flags 判定。
 */
import { VARS } from "../data/config.js";

function tokenize(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if ("()".includes(c)) { tokens.push({ t: c }); i++; continue; }
    if (src.startsWith("&&", i) || src.startsWith("||", i)) {
      tokens.push({ t: src.slice(i, i + 2) }); i += 2; continue;
    }
    if (src.startsWith(">=", i) || src.startsWith("<=", i) || src.startsWith("==", i) || src.startsWith("!=", i)) {
      tokens.push({ t: src.slice(i, i + 2) }); i += 2; continue;
    }
    if ("> <".includes(c)) { tokens.push({ t: c }); i++; continue; }
    if (c === "!") { tokens.push({ t: "!" }); i++; continue; }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      tokens.push({ t: "num", v: Number(src.slice(i, j)) });
      i = j; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < src.length && /[A-Za-z0-9_.]/.test(src[j])) j++;
      tokens.push({ t: "id", v: src.slice(i, j) });
      i = j; continue;
    }
    throw new Error(`非法字符: ${c}`);
  }
  return tokens;
}

function resolve(token, state) {
  if (token.t === "num") return token.v;
  const path = token.v.split(".");
  if (path[0] === "flags") return state.flags[path[1]] ? 1 : 0;
  if (path[0] === "echoes") return state.echoes.length;
  if (path[0] === "aff") {
    const char = path[1], key = path[2];
    return state.affinity[char] ? state.affinity[char][key] || 0 : 0;
  }
  if (path.length === 1 && path[0] in VARS) return state.vars[path[0]];
  // 裸 flag
  return state.flags[token.v] ? 1 : 0;
}

export function evaluate(expr, state) {
  if (expr === undefined || expr === null || expr === "") return true;
  if (typeof expr === "boolean") return expr;
  if (typeof expr === "function") return !!expr(state);
  const tokens = tokenize(String(expr));
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = (t) => { if (peek() && peek().t === t) { pos++; return true; } return false; };

  function primary() {
    const tk = peek();
    if (!tk) throw new Error("表达式意外结束");
    if (tk.t === "(") { pos++; const v = orExpr(); if (!eat(")")) throw new Error("缺少右括号"); return v; }
    if (tk.t === "!") { pos++; return !truthy(primary()); }
    if (tk.t === "id" || tk.t === "num") { pos++; return resolve(tk, state); }
    throw new Error(`意外符号: ${tk.t}`);
  }

  function cmp() {
    let left = primary();
    const tk = peek();
    if (tk && [">", "<", ">=", "<=", "==", "!="].includes(tk.t)) {
      pos++;
      const right = primary();
      switch (tk.t) {
        case ">": return left > right ? 1 : 0;
        case "<": return left < right ? 1 : 0;
        case ">=": return left >= right ? 1 : 0;
        case "<=": return left <= right ? 1 : 0;
        case "==": return left === right ? 1 : 0;
        case "!=": return left !== right ? 1 : 0;
      }
    }
    return left;
  }

  function andExpr() {
    let left = cmp();
    while (peek() && peek().t === "&&") { pos++; const right = cmp(); left = (truthy(left) && truthy(right)) ? 1 : 0; }
    return left;
  }

  function orExpr() {
    let left = andExpr();
    while (peek() && peek().t === "||") { pos++; const right = andExpr(); left = (truthy(left) || truthy(right)) ? 1 : 0; }
    return left;
  }

  function truthy(v) { return typeof v === "number" ? v !== 0 : !!v; }

  const result = orExpr();
  if (pos < tokens.length) throw new Error(`表达式多余内容: ${tokens[pos].t}`);
  return truthy(result);
}

export function safeEvaluate(expr, state, label = "") {
  try {
    return evaluate(expr, state);
  } catch (err) {
    console.warn(`[Condition] ${label} 解析失败：${expr}`, err.message);
    return false;
  }
}

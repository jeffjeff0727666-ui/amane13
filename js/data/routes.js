/**
 * routes.js — 结局判定（确定性规则，无随机数）
 * 判定顺序与条件即为本作的可测试规格，见 docs/STORY.md。
 */
export function e10Unlocked(state) {
  const v = state.vars;
  return (
    state.echoes.length >= 11 &&
    v.nagiTrust >= 7 &&
    v.amatsuraAffinity >= 5 &&
    state.hasFlag("ss_nagi") &&
    state.hasFlag("ss_dream")
  );
}

export function pickEnding(state) {
  const v = state.vars;
  const f = state.flags;

  // 0. 崩溃线：明确选择「让系统停下」，或未作抉择前秩序已崩塌
  const chose = Object.keys(f).some((k) => k.startsWith("final_choose_"));
  if (f.final_choose_break || (!chose && v.order <= 1)) return "E06";

  // 1. 隐藏结局：写出第十三页
  if (f.final_choose_write) {
    if (e10Unlocked(state)) return "E10";
    if (v.nagiTrust >= 6) return "E07";
    if (v.truth >= 7) return "E09";
    return "E05";
  }

  // 2. 接受系统
  if (f.final_choose_accept) return v.order >= 6 ? "E03" : "E05";

  // 3. 接管天泷
  if (f.final_choose_takeover) return "E04";

  // 4. 全人类上传
  if (f.final_choose_upload) return v.aiRights >= 6 ? "E08" : "E05";

  // 5. 选择凪
  if (f.final_choose_nagi) return v.nagiTrust >= 6 ? "E07" : "E05";

  // 6. 公开真相
  if (f.final_choose_truth) return v.truth >= 8 ? "E09" : "E01";

  // 7. 共生契约
  if (f.final_choose_coexist) return v.amatsuraAffinity >= 5 ? "E02" : "E05";

  // 8. 彻底自由
  if (f.final_choose_free) return v.freedom >= 6 ? "E01" : "E05";

  // 9. 沉默 / 未选择
  if (v.humanity <= 1) return "E06";
  return "E05";
}

export function endingGateInfo(state) {
  const v = state.vars;
  return [
    { label: "残响记录", need: "11", have: `${state.echoes.length}`, ok: state.echoes.length >= 11 },
    { label: "凪的信任", need: "7", have: `${v.nagiTrust}`, ok: v.nagiTrust >= 7 },
    { label: "天泷亲和", need: "5", have: `${v.amatsuraAffinity}`, ok: v.amatsuraAffinity >= 5 },
    { label: "支线「凪的过去」", need: "完成", have: state.hasFlag("ss_nagi") ? "完成" : "未完成", ok: state.hasFlag("ss_nagi") },
    { label: "支线「天泷的梦」", need: "完成", have: state.hasFlag("ss_dream") ? "完成" : "未完成", ok: state.hasFlag("ss_dream") }
  ];
}

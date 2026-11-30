// POST /api/turn {action: string}
// サーバー側でダイスを振り、LLMに描写とdeltaを生成させ、検証して適用・保存する。
import { rollDice, applyDelta, buildPrompt, callGroq, dieRaid } from "../_lib/engine.js";
import { loadState, saveState } from "./state.js";

export async function onRequestPost(context) {
  const { env } = context;
  const body = await context.request.json().catch(() => ({}));
  const action = String(body.action || "").slice(0, 500).trim();
  if (!action) return Response.json({ error: "action が空です" }, { status: 400 });

  const { state } = await loadState(env);
  if (!state.raid) return Response.json({ error: "レイド中ではありません" }, { status: 400 });

  const dice = rollDice(2);
  const { system, user } = buildPrompt(state, action, dice);
  const gm = await callGroq(env, system, user);

  let narration, choices, notes = [];
  if (gm && typeof gm.narration === "string") {
    narration = gm.narration;
    choices = Array.isArray(gm.choices) ? gm.choices.slice(0, 4).map(String) : [];
    notes = applyDelta(state, gm.delta, dice);
    if (gm.delta?.log) state.raid.log.push(String(gm.delta.log).slice(0, 200));
  } else {
    narration = "無線のようなノイズが頭をよぎり、状況がはっきりしない。（LLMに接続できませんでした。APIキーと通信状態を確認してください）";
    choices = ["様子を見る", "周囲を警戒する"];
  }

  state.raid.turn += 1;
  state.raid.log.push(`T${state.raid.turn} [${dice.join("+")}] ${action} → ${narration.slice(0, 80)}…${gm?._model ? `（model: ${gm._model}）` : ""}`);
  if (state.raid.hp <= 0) dieRaid(state);

  await saveState(env, state);
  if (env.DB && state.raid) {
    await env.DB.prepare("INSERT INTO raid_log (save_id, turn_no, entry) VALUES ('main', ?, ?)")
      .bind(state.raid.turn, state.raid.log[state.raid.log.length - 1]).run().catch(() => {});
  }

  return Response.json({ state, dice, narration, choices, notes });
}

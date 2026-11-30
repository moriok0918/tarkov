// GET /api/state : 現在のセーブ状態を返す（なければ初期化）
// POST /api/state : {op: "reset"|"set_loadout"|"start_raid"|"extract"} の決定的操作
import { newGameState, startRaid, extractRaid } from "../_lib/engine.js";

const SAVE_ID = "main";

export async function loadState(env) {
  if (!env.DB) return { state: newGameState(), persisted: false };
  const row = await env.DB.prepare("SELECT state_json FROM saves WHERE id = ?").bind(SAVE_ID).first();
  if (!row) {
    const state = newGameState();
    await saveState(env, state);
    return { state, persisted: true };
  }
  return { state: JSON.parse(row.state_json), persisted: true };
}

export async function saveState(env, state) {
  if (!env.DB) return;
  await env.DB.prepare(
    "INSERT INTO saves (id, state_json, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(id) DO UPDATE SET state_json = excluded.state_json, updated_at = datetime('now')"
  ).bind(SAVE_ID, JSON.stringify(state)).run();
}

export async function onRequestGet(context) {
  const { state, persisted } = await loadState(context.env);
    return Response.json({ state, persisted, hasGroqKey: !!(context.env.OPENROUTER_API_KEY || context.env.GROQ_API_KEY) });
}

export async function onRequestPost(context) {
  const { env } = context;
  const body = await context.request.json().catch(() => ({}));
  const { state } = await loadState(env);

  if (body.op === "reset") {
    const fresh = newGameState();
    await saveState(env, fresh);
    return Response.json({ state: fresh });
  }
  if (body.op === "set_loadout" && Array.isArray(body.loadoutIds)) {
    state.loadoutIds = body.loadoutIds.filter((id) => state.stash.some((s) => s.id === id));
    await saveState(env, state);
    return Response.json({ state });
  }
  if (body.op === "start_raid") {
    if (state.raid) return Response.json({ error: "レイド中です" }, { status: 400 });
    startRaid(state);
    await saveState(env, state);
    return Response.json({ state });
  }
  if (body.op === "extract") {
    if (!state.raid) return Response.json({ error: "レイド中ではありません" }, { status: 400 });
    if (state.raid.location !== "extraction") return Response.json({ error: "脱出地点にいません" }, { status: 400 });
    extractRaid(state);
    await saveState(env, state);
    return Response.json({ state });
  }
  return Response.json({ error: "unknown op" }, { status: 400 });
}

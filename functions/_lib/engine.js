// ゲームエンジン：状態管理はコード側で決定的に行い、LLMは描写とdelta提案だけを行う。
import { LOCATIONS, FACTIONS, ITEMS, SEED_STASH, SEED_RUBLES, START_LOCATION } from "../../data/world.js";

export function rollDice(n = 2) {
  const buf = new Uint32Array(n);
  crypto.getRandomValues(buf);
  return [...buf].map((v) => (v % 6) + 1);
}

export function newGameState() {
  return {
    version: 1,
    rubles: SEED_RUBLES,
    stash: structuredClone(SEED_STASH),
    loadoutIds: ["ak_rifle", "ak_mag", "bandage", "painkiller", "knife", "radio", "backpack", "plate_carrier"],
    raid: null,
    raidCount: 1,
    reputation: { scav: 2 },
    flags: { semyonDead: true, mishaAlly: true, mgActive: true, supplyCacheIntact: true },
  };
}

export function startRaid(state) {
  const inv = [];
  for (const id of state.loadoutIds) {
    const idx = state.stash.findIndex((s) => s.id === id);
    if (idx >= 0) {
      const stack = state.stash.splice(idx, 1)[0];
      inv.push(stack);
    }
  }
  state.raidCount += 1;
  state.raid = {
    no: state.raidCount,
    turn: 0,
    hp: 100,
    maxHp: 100,
    location: START_LOCATION,
    bleeding: false,
    inventory: inv,
    log: [`レイド#${state.raidCount} 開始。FOB（西端・前線基地）。`],
  };
  return state;
}

export function extractRaid(state) {
  if (!state.raid) return state;
  for (const stack of state.raid.inventory) addToList(state.stash, stack);
  state.raid.log.push("脱出成功。持ち帰った物資はスタッシュへ。");
  state.lastRaidLog = state.raid.log;
  state.raid = null;
  return state;
}

export function dieRaid(state) {
  if (!state.raid) return state;
  state.raid.log.push("死亡。レイド中の所持品は全てロストした。");
  state.lastRaidLog = state.raid.log;
  state.raid = null;
  return state;
}

function addToList(list, stack) {
  const ex = list.find((s) => s.id === stack.id && JSON.stringify(s.meta || {}) === JSON.stringify(stack.meta || {}));
  if (ex) ex.qty += stack.qty;
  else list.push(stack);
}

function removeFromList(list, id, qty) {
  const ex = list.find((s) => s.id === id);
  if (!ex) return 0;
  const removed = Math.min(ex.qty, qty);
  ex.qty -= removed;
  if (ex.qty <= 0) list.splice(list.indexOf(ex), 1);
  return removed;
}

// LLMが提案したdeltaを検証して適用する。ルール違反は切り捨てる（数値の正はエンジン）。
export function applyDelta(state, delta, dice) {
  const raid = state.raid;
  if (!raid || !delta || typeof delta !== "object") return [];
  const notes = [];

  if (typeof delta.hp === "number" && delta.hp !== 0) {
    const d = Math.max(-60, Math.min(40, Math.trunc(delta.hp)));
    raid.hp = Math.max(0, Math.min(raid.maxHp, raid.hp + d));
    notes.push(`体力 ${d > 0 ? "+" : ""}${d} → ${raid.hp}`);
  }
  if (typeof delta.bleeding === "boolean") raid.bleeding = delta.bleeding;

  if (typeof delta.rubles === "number" && delta.rubles !== 0) {
    const d = Math.max(-20000, Math.min(60000, Math.trunc(delta.rubles)));
    state.rubles = Math.max(0, state.rubles + d);
    notes.push(`ルーブル ${d > 0 ? "+" : ""}${d} → ${state.rubles}`);
  }

  if (typeof delta.location === "string" && delta.location.trim()) {
    let target = delta.location.trim();
    if (!LOCATIONS[target]) {
      // GMが日本語名で返してきた場合は拠点名からidを解決する
      const all = Object.values(LOCATIONS);
      const exact = all.find((l) => l.name === target);
      const partial = all.filter((l) => l.name.includes(target) || target.includes(l.name));
      if (exact) target = exact.id;
      else if (partial.length === 1) target = partial[0].id;
    }
    if (LOCATIONS[target]) {
      const cur = LOCATIONS[raid.location];
      if (target === raid.location || cur.neighbors.includes(target)) {
        raid.location = target;
        notes.push(`現在地 → ${LOCATIONS[target].name}`);
      } else {
        notes.push(`移動却下（${LOCATIONS[target].name} は隣接していない）`);
      }
    } else {
      notes.push(`移動却下（${delta.location} は不明な拠点）`);
    }
  }

  if (Array.isArray(delta.add_items)) {
    for (const it of delta.add_items.slice(0, 8)) {
      if (!it || typeof it.id !== "string") continue;
      const qty = Math.max(1, Math.min(30, Math.trunc(it.qty || 1)));
      if (!ITEMS[it.id]) continue;
      addToList(raid.inventory, { id: it.id, qty });
      notes.push(`入手：${ITEMS[it.id].name} x${qty}`);
    }
  }
  if (Array.isArray(delta.remove_items)) {
    for (const it of delta.remove_items.slice(0, 8)) {
      if (!it || typeof it.id !== "string") continue;
      const qty = Math.max(1, Math.min(30, Math.trunc(it.qty || 1)));
      const removed = removeFromList(raid.inventory, it.id, qty);
      if (removed > 0) notes.push(`消費/喪失：${ITEMS[it.id]?.name || it.id} x${removed}`);
    }
  }
  return notes;
}

export function buildPrompt(state, action, dice) {
  const raid = state.raid;
  const loc = LOCATIONS[raid.location];
  const invText = raid.inventory
    .map((s) => `${ITEMS[s.id]?.name || s.id} x${s.qty}${s.meta ? " " + JSON.stringify(s.meta) : ""}`)
    .join("、") || "なし";
  const stashText = (state.stash || [])
    .map((s) => `${ITEMS[s.id]?.name || s.id} x${s.qty}`)
    .join("、") || "なし";
  const catalogText = Object.entries(ITEMS)
    .map(([id, it]) => `${id}=${it.name}`)
    .join("、");
  const neighborText = loc.neighbors
    .map((id) => `${id}=${LOCATIONS[id].name}`)
    .join("、");
  const mapText = Object.values(LOCATIONS)
    .map((l) => `${l.id}=${l.name}（隣接：${l.neighbors.join(",")}／危険度${l.danger}）${l.note ? "：" + l.note : ""}`)
    .join("\n");

  const system = `あなたはタルコフ風オリジナルゲームブック「住宅街区」のゲームマスターです。日本語で簡潔に、緊張感のある描写をしてください。
ルール：
- 数値の管理はエンジン側が行います。あなたは delta で変化を「提案」するだけです。
- このターンのダイスは [${dice.join(", ")}]（2d6相当、合計${dice.reduce((a, b) => a + b, 0)}）。合計が高いほどプレイヤー有利、低いほど不利な結果にしてください。2や12は決定的な結果にします。
- 【最重要】描写と delta は必ず一致させてください。描写の中でプレイヤーが別の拠点へ移動したら、delta.location に移動先の拠点id（英語）を必ず入れてください。移動の描写をしたのに location が空だと、ゲーム状態が進みません。移動しないターンでは location は空文字のままにしてください。
- 移動は隣接拠点のみです。移動先に選べるのは「現在地の隣接」として提示された id だけです。
- 【地理の厳守】拠点同士の位置関係はマップのメモ（グリッド表記）が正です。マップ全体は250m四方で、東西の端同士は約250m離れています。隣接していない遠方の拠点の様子を直接目視したり、銃撃や手榴弾が届いたりはしません。距離・視界・到達可能性はグリッド位置から判断してください。
- 【事実の厳守】アイテムや装備の有無は、下記のカタログ・所持品・スタッシュ一覧に基づいて答えてください。所持品にもスタッシュにも無い物を「ある」と言わないでください。スタッシュにある物は「スタッシュにある（このレイドには持ち出していない）」と正確に描写してください。
- 物資を入手する描写（ルート、拾う、受け取る等）をしたら、add_items にカタログの id と個数を必ず入れてください。描写だけして add_items が空なのは禁止です。
- アイテムの増減はカタログにある id のみ。弾薬・医療品の消費を忘れないでください。
- プレイヤーを即死させるのは、ダイス合計2の場合か、明らかに無謀な行動のときだけにしてください。
- 必ず次のJSONだけを返してください（前後に文章を付けない）：
{"narration":"描写（200〜400字）","choices":["選択肢1","選択肢2","選択肢3"],"delta":{"hp":0,"rubles":0,"location":"","bleeding":false,"add_items":[],"remove_items":[],"log":"短い要約"}}
勢力設定：${FACTIONS}
継続中の状況：東側の塹壕網と家屋群はヴォルク社分隊が要塞化して占拠している。家屋6番にはPMCの補給集積がある。家屋5番には負傷した地元スカブが隠れていることがある。機関銃陣地は家屋7番から裏を取ると無力化できる。ミーシャは協力者の地元スカブ。セミョンは倉庫街区レイドで死亡済み。`;

  const user = `マップ：
${mapText}
アイテムカタログ（id=名前。アイテムの増減はこのidで指定すること）：
${catalogText}
現在状態：レイド#${raid.no} ターン${raid.turn + 1}／現在地 ${loc.id}=${loc.name}／体力 ${raid.hp}/${raid.maxHp}／出血 ${raid.bleeding ? "あり" : "なし"}／所持金 ${state.rubles}ルーブル／スカブ評判 ${state.reputation.scav}
現在地の隣接（この中への移動だけが可能。delta.location にはここのidを使うこと）：${neighborText}
所持品（このレイドに持ち込んでいる物）：${invText}
スタッシュ（拠点の保管庫。このレイドには持ち出していない）：${stashText}
直近ログ：${raid.log.slice(-4).join(" / ")}
プレイヤーの行動：${action}`;
  return { system, user };
}

// LLM呼び出し。OpenRouter優先（モデル候補を順に試す自動フォールバック付き）。
// OPENROUTER_API_KEY が無ければ Groq にフォールバックする。
// モデル廃止・障害・JSON崩れのいずれでも次の候補を試し、全滅時のみ null を返す。
export async function callLLM(env, system, user) {
  const messages = [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
  const attempts = [];
  if (env.OPENROUTER_API_KEY) {
    const models = [env.LLM_MODEL || "deepseek/deepseek-chat", "openai/gpt-oss-120b", "openrouter/free"];
    for (const model of [...new Set(models)]) {
      attempts.push({
        url: "https://openrouter.ai/api/v1/chat/completions",
        key: env.OPENROUTER_API_KEY,
        model,
        extraHeaders: { "HTTP-Referer": "https://tarkov-gamebook.pages.dev", "X-Title": "Suburban Gamebook" },
      });
    }
  } else if (env.GROQ_API_KEY) {
    attempts.push({
      url: "https://api.groq.com/openai/v1/chat/completions",
      key: env.GROQ_API_KEY,
      model: env.GROQ_MODEL || "openai/gpt-oss-120b",
      extraHeaders: {},
    });
  }

  for (const a of attempts) {
    try {
      const res = await fetch(a.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${a.key}`,
          ...a.extraHeaders,
        },
        body: JSON.stringify({
          model: a.model,
          temperature: 0.8,
          max_tokens: 2048,
          response_format: { type: "json_object" },
          messages,
        }),
      });
      if (!res.ok) {
        console.error(`LLM ${a.model}: HTTP ${res.status}`);
        continue;
      }
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || "";
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed.narration === "string") {
        parsed._model = a.model;
        return parsed;
      }
      console.error(`LLM ${a.model}: GM形式でない応答`);
    } catch (e) {
      console.error(`LLM ${a.model}: ${e.message}`);
    }
  }
  return null;
}

// 互換エイリアス（turn.js は callGroq 名で import している）
export const callGroq = callLLM;

// フロントエンド：状態表示とターン送信
import { LOCATIONS, ITEMS } from "./data/world.js";

const $ = (id) => document.getElementById(id);
let state = null;
let busy = false;

async function api(path, body) {
  const res = await fetch(path, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  } : undefined);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function itemName(id) { return ITEMS[id]?.name || id; }

function render() {
  if (!state) return;
  const raid = state.raid;
  $("rublesBox").textContent = `所持金：${state.rubles.toLocaleString()} ルーブル／スカブ評判：${state.reputation.scav}`;

  if (raid) {
    $("statusBox").innerHTML =
      `レイド#${raid.no} ターン${raid.turn}<br>現在地：${LOCATIONS[raid.location].name}` +
      `<div class="hpbar"><div style="width:${(raid.hp / raid.maxHp) * 100}%"></div></div>` +
      `体力 ${raid.hp}/${raid.maxHp}${raid.bleeding ? "／出血あり" : ""}`;
    $("startRaidBtn").disabled = true;
    $("extractBtn").disabled = raid.location !== "extraction";
    $("itemList").innerHTML = raid.inventory.map((s) =>
      `<li>${itemName(s.id)} x${s.qty}${s.meta ? ` <span class="muted">${JSON.stringify(s.meta)}</span>` : ""}</li>`).join("") || "<li class='muted'>なし</li>";
  } else {
    $("statusBox").innerHTML = `ハイドアウト待機中（レイド#${state.raidCount} 完了済み）`;
    $("startRaidBtn").disabled = false;
    $("extractBtn").disabled = true;
    $("itemList").innerHTML = state.stash.map((s) => {
      const checked = state.loadoutIds.includes(s.id) ? "checked" : "";
      return `<li><label><input type="checkbox" data-loadout="${s.id}" ${checked}> ${itemName(s.id)} x${s.qty}</label></li>`;
    }).join("") || "<li class='muted'>空</li>";
    document.querySelectorAll("[data-loadout]").forEach((el) => el.addEventListener("change", saveLoadout));
  }

  $("mapList").innerHTML = Object.values(LOCATIONS).map((l) =>
    `<li class="${raid && raid.location === l.id ? "current" : ""}">${l.name}<br><span class="muted small">${l.note}</span></li>`).join("");
}

function addEntry(text, cls = "", meta = "") {
  const div = document.createElement("div");
  div.className = `entry ${cls}`;
  div.innerHTML = (meta ? `<div class="meta">${meta}</div>` : "") + escapeHtml(text);
  $("log").appendChild(div);
  $("log").scrollTop = $("log").scrollHeight;
}
function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function setChoices(choices) {
  $("choices").innerHTML = "";
  for (const c of choices || []) {
    const b = document.createElement("button");
    b.className = "choice";
    b.textContent = c;
    b.addEventListener("click", () => doAction(c));
    $("choices").appendChild(b);
  }
}

async function saveLoadout() {
  const ids = [...document.querySelectorAll("[data-loadout]:checked")].map((el) => el.dataset.loadout);
  const data = await api("/api/state", { op: "set_loadout", loadoutIds: ids });
  state = data.state; render();
}

async function doAction(action) {
  if (busy || !state?.raid) return;
  busy = true; $("sendBtn").disabled = true;
  addEntry(action, "player", "あなたの行動");
  setChoices([]);
  try {
    const data = await api("/api/turn", { action });
    state = data.state;
    const notes = data.notes?.length ? `\n（${data.notes.join("／")}）` : "";
    addEntry(data.narration + notes, "", `ダイス [${data.dice.join(", ")}]`);
    if (!state.raid) addEntry("レイド終了。ハイドアウトに戻った。", "", "精算");
    else setChoices(data.choices);
  } catch (e) {
    addEntry(`エラー：${e.message}`, "", "通信");
  } finally {
    busy = false; $("sendBtn").disabled = false; render();
  }
}

$("actionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("actionInput").value.trim();
  if (!v) return;
  $("actionInput").value = "";
  doAction(v);
});

$("startRaidBtn").addEventListener("click", async () => {
  const data = await api("/api/state", { op: "start_raid" });
  state = data.state; render();
  addEntry(`レイド#${state.raid.no} 開始。FOB（西端・前線基地）。脱出地点は南東の林道だ。`, "", "出撃");
  setChoices(["アスファルト道へ進む", "西側住宅区へ進む", "周囲を漁る"]);
});
$("extractBtn").addEventListener("click", async () => {
  const data = await api("/api/state", { op: "extract" });
  state = data.state; render();
  addEntry("脱出成功。持ち帰った物資はスタッシュに加わった。", "", "精算");
  setChoices([]);
});
$("resetBtn").addEventListener("click", async () => {
  if (!confirm("スタッシュと進行を初期状態（レイド#1精算直後）に戻します。よいですか？")) return;
  const data = await api("/api/state", { op: "reset" });
  state = data.state; render();
  $("log").innerHTML = ""; setChoices([]);
  addEntry("リセットしました。", "", "システム");
});

(async function init() {
  try {
    const data = await api("/api/state");
    state = data.state;
    $("connStatus").textContent =
            `${data.persisted ? "D1に保存中" : "DB未接続（保存されません）"}／LLMキー：${data.hasGroqKey ? "設定済み" : "未設定"}`;
    render();
    if (state.raid) {
      addEntry(`レイド#${state.raid.no} の続きから再開します。現在地：${LOCATIONS[state.raid.location].name}`, "", "再開");
      setChoices(["周囲を確認する", "移動する", "所持品を確認する"]);
    } else if (state.lastRaidLog) {
      addEntry("レイド#1（倉庫街区）は脱出成功で完了済み。次のレイドは住宅街区です。スタッシュから装備を選んで開始できます。東側はヴォルク社分隊が要塞化して占拠しています。", "", "ハイドアウト");
    }
  } catch (e) {
    $("connStatus").textContent = `接続エラー：${e.message}`;
  }
})();

# 住宅街区ゲームブック — アーキテクチャ

## 概要

タルコフに着想を得たオリジナルゲームブック。状態管理はコードと D1 で決定的に行い、
文章生成だけを Groq の LLM API に任せる構成。

## フロントエンド（ビルド不要）

- `index.html` / `app.js` / `style.css`
- ハイドアウト（スタッシュ管理）とレイド（プレイ）の 2 画面構成
- API: `GET /api/state`、`POST /api/state`（開始・脱出・リセット）、`POST /api/turn`

## ゲームエンジン（`functions/_lib/engine.js`）

- `newGameState()` — `SEED_STASH` / `SEED_RUBLES` から初期状態を生成
- `startRaid()` — `loadoutIds` をスタッシュからレイド持ち込みに移す
- `applyDelta()` — LLM 提案の delta を検証・適用（移動は隣接のみ、アイテムはカタログ内のみ）
- `extractRaid()` / `dieRaid()` — 脱出はスタッシュ合算、死亡は所持品ロスト
- `buildPrompt()` / `callGroq()` — GM プロンプト生成と Groq 呼び出し

## データ（`data/world.js`）

- `LOCATIONS` — 住宅街区 17 拠点の静的マップ（DB に保存しない）
- `FACTIONS` — 地元スカブ自警団 / PMC「ヴォルク社」/ 野良スカブ
- `ITEMS` — アイテムカタログ（id が既存セーブとの互換キー。表示名のみ変更可）
- `SEED_STASH` / `SEED_RUBLES` — レイド#1 精算済みの初期値

## 永続化

- D1（`schema.sql`: saves / raid_log）。バインディング名 `DB`

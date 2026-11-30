# ゲームブックエンジンの作法

このリポジトリでゲームロジックに触るときに従う。

## 状態管理の原則

- 数値・状態の管理は `functions/_lib/engine.js` が決定的に行う。LLM（Groq）は描写と delta 提案のみ
- `applyDelta()` が delta を検証し、ルール違反（非隣接移動、カタログ外アイテム等）は切り捨てる
- アイテム表示名は `data/world.js` の `ITEMS` カタログから動的に引く。表示名をハードコードしない

## 変更時の注意

- アイテム ID の変更・削除は禁止（D1 の既存セーブと互換が壊れる）
- `SEED_STASH` / `SEED_RUBLES` は初期値。既存セーブの構造には手を入れない
- プロンプト文を変える場合は `buildPrompt()` の JSON スキーマ（narration / choices / delta）を保つ

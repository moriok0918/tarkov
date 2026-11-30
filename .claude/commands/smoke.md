# Muse Code 用コマンド: /smoke

ゲームエンジンのスモークテストを実行する。

## 手順

`node --input-type=module -e` で以下を確認する（`functions/_lib/engine.js` から import）:

1. `newGameState()` で新規状態が作れること
2. `startRaid()` でレイドが FOB 開始になること
3. `applyDelta({ location })` で隣接移動が通ること
4. 非隣接拠点への移動が却下されること
5. `extractRaid()` でスタッシュに合算されること

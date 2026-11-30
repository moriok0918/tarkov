# Muse Code 用コマンド: /add-item

`data/world.js` の `ITEMS` カタログに新規アイテムを追加する。

## 制約（厳守）

- 既存アイテムの ID は変更しない（既存セーブデータとの互換のため）
- `value`（価格）はゲームバランスに影響するため変更しない
- 実在の装備・物品の名称と諸元を使う。Escape from Tarkov の固有名や説明文のコピーは禁止
- `SEED_STASH` と `SEED_RUBLES`、既存セーブの構造には手を入れない

## 手順

1. `ITEMS` に `{ name, kind, weight, value }` を追加する（武器は `ammoType` も）
2. `node --check data/world.js` を通す
3. `/smoke` でエンジンのスモークテストを実行する

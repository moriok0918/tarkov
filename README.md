# tarkov-gamebook → Skill形式ゲームブック「ヴェルト経済特区」

タルコフ風オリジナルゲームブックのリポジトリです。プレイヤーはスカブボスの1人として、幹部に指示を出し、架空のモスクワ経済特区の一角から支配地域を広げていきます。

**2026-12-06 に形式を変更しました。** 以前のソロのレイド形式（「住宅街区」「旧ソ連軍武器庫」）は廃止し、現在は **overlord形式の領土拡大ゲーム** で運用しています。エージェント（Muse / Gemini / Grok / Claude Code 等）はまず [GAMEBOOK.md](GAMEBOOK.md) を読んでください。

旧形式の世界設定は `archive/` に残してあります。所持金とスタッシュは旧セーブから引き継いでいます。

## マップ「ヴェルト経済特区」（14地区）

![ヴェルト経済特区の地図](assets/moscow-sez-map.jpg)

Geminiで生成した地図。地区定義（`skill/world.md`）がこの地図と一致することを検証済み。地区名は地図の英語ラベルをそのまま使う。

- GMルール: `skill/SKILL.md`
- 世界設定: `skill/world.md`
- 生成テンプレート: `skill/generation.md`
- ゲーム状態（正本）: `state/save.json` — 固定長ステータス、支配状況、確定イベント表、確定事実の要約、所持金とスタッシュを永続化する

## 地区（14地区）

Northwest Corner（開始地区・本拠）、Freight Yard、Railway Depot、North Market、Old Factory District、Central Plaza、East Industrial Park、West Residential Blocks、Old Town Quarter、South Warehouse District、South Gate、Green Belt Park、Riverbend Docks、Riverside Port

勝利条件：Central Plazaを支配し、支配地区が10地区以上になること。

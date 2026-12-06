# tarkov-gamebook → Skill形式ゲームブック「ヴェルト経済特区」

タルコフ風オリジナルゲームブックのリポジトリです。プレイヤーはスカブボスの1人として、幹部に指示を出し、架空のヴォルゴグラード経済特区の一角から支配地域を広げていきます。

エージェント（Muse / Gemini / Grok / Claude Code 等）はまず [GAMEBOOK.md](GAMEBOOK.md) を読んでください。

## マップ「ヴェルト経済特区」（14地区）

![ヴェルト経済特区の地図](assets/vert-sez-map.jpg)

Geminiで生成した地図。地区定義（`skill/world.md`）がこの地図と一致することを検証済み。地区名は地図の英語ラベルをそのまま使う。

- GMルール: `skill/SKILL.md`
- 世界設定: `skill/world.md`
- 生成テンプレート: `skill/generation.md`
- ゲーム状態（正本）: `state/save.json` — 固定長ステータス、支配状況、確定イベント表、確定事実の要約、所持金とスタッシュを永続化する

勝利条件：Central Plazaを支配し、支配地区が10地区以上になること。

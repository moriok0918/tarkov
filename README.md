# tarkov-gamebook → Skill形式ゲームブック「住宅街区」

タルコフ風オリジナルゲームブックのリポジトリです。

**2026-11-30 に形式を変更しました。** 以前のWebアプリ版（Cloudflare Pages + D1 + LLM API）は公開を停止し、現在は **AIエージェントがGMを務めるSkill形式** で運用しています。エージェント（Muse / Gemini / Grok / Claude Code 等）はまず [GAMEBOOK.md](GAMEBOOK.md) を読んでください。

## マップ「住宅街区」（250m × 250m）

![住宅街区の戦術地図](assets/suburban-map.png)

確定版の戦術地図（MAI-Image-2.7 で文字修正済み）。拠点定義（`skill/world.md`、`data/world.js`）がこの地図と一致することを検証済み。

- GMルール: `skill/SKILL.md`
- 世界設定: `skill/world.md`
- ゲーム状態（正本）: `state/save.json`
- 履歴・正史: `state/raid-log.md`

旧Web版のコード（`public/`、`functions/`、`data/`）は記録として残していますが、サイトは公開停止済みで、ゲームの進行には使いません。

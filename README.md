# tarkov-gamebook → Skill形式ゲームブック「住宅街区」

タルコフ風オリジナルゲームブックのリポジトリです。

**2026-11-30 に形式を変更しました。** 以前のWebアプリ版（Cloudflare Pages + D1 + LLM API）は公開を停止し、現在は **AIエージェントがGMを務めるSkill形式** で運用しています。エージェント（Muse / Gemini / Grok / Claude Code 等）はまず [GAMEBOOK.md](GAMEBOOK.md) を読んでください。

旧Web版のコードと関連ファイルは 2026-11-30 の整理で削除済みです。残っているのはSkill形式のファイルのみです。

## マップ「住宅街区」（250m × 250m）

![住宅街区の戦術地図](assets/suburban-map.png)

確定版の戦術地図（MAI-Image-2.7 で文字修正済み）。拠点定義（`skill/world.md`）がこの地図と一致することを検証済み。

- GMルール: `skill/SKILL.md`
- 世界設定: `skill/world.md`
- ゲーム状態（正本）: `state/save.json` — 永続するのは所持金とスタッシュのみ。レイドの履歴・正史・評判・フラグは保持せず、レイドが終わるたびに所持金とスタッシュだけを残して精算します

## マップ「旧ソ連軍武器庫」（第17地区武器庫）

![旧ソ連軍武器庫の平面図](assets/armory-map.png)

1940年代建造の平屋武器庫（62.4m × 32.1m・17拠点）。室内戦中心の第2マップ。開始は車両庫・搬入口、脱出は正面玄関・内ホールのみ。

- 世界設定: `skill/world-armory.md`
- 所持金とスタッシュは住宅街区と共通（`state/save.json`）

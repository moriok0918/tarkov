# 住宅街区ゲームブック（Cloudflare Pages + D1 + OpenRouter）

タルコフに着想を得たオリジナルゲームブック。状態管理（体力・弾数・所持品・スタッシュ）はコードとD1（SQL）で行い、文章生成だけをLLM API（OpenRouter優先、モデル自動フォールバック付き）に任せる構成です。

## 構成

- `index.html` / `app.js` / `style.css` — フロントエンド（ビルド不要）
- `data/world.js` — マップ（住宅街区・17拠点）、勢力、アイテムカタログ、レイド#1精算済みの初期スタッシュ
- `functions/api/state.js` — 状態の取得と決定的操作（開始・脱出・リセット）
- `functions/api/turn.js` — ターン処理（サーバー側ダイス → LLM → delta検証 → 保存）
- `functions/_lib/engine.js` — 状態エンジンとプロンプト生成
- `schema.sql` — D1スキーマ（saves / raid_log）

## セットアップ（GitHub連携の場合）

1. このリポジトリを GitHub に push する
2. Cloudflare ダッシュボード → Workers & Pages → Create → Pages → Connect to Git でこのリポジトリを選ぶ
   - Build command: なし（空欄）／ Build output directory: `/`（ルート）
3. D1を作成する：Storage & Databases → D1 → Create database（名前：`tarkov-db`）
   - D1のコンソールで `schema.sql` の内容を実行する
4. Pages プロジェクト → Settings → Bindings → D1 database bindings に追加
   - Variable name: `DB` ／ Database: `tarkov-db`
5. Pages プロジェクト → Settings → Environment variables に追加
   - `OPENROUTER_API_KEY` = （OpenRouterで発行したキー。**チャットやGitHubに貼らないこと**）
   - モデルは deepseek/deepseek-chat → openai/gpt-oss-120b → openrouter/free の順に自動で試される。任意：`LLM_MODEL` で第一候補を変更可能
   - 予備：`GROQ_API_KEY` を設定すると OpenRouter のキーが無い場合に Groq（openai/gpt-oss-120b）を使う
6. 再デプロイすると反映される

## ローカル確認（任意）

```bash
npm install
npx wrangler pages dev .
```

## 遊び方

- ハイドアウトでスタッシュのチェックを入れた物が装備になる → 「レイド開始」
- 選択肢ボタンか自由入力で行動 → サーバーがダイスを振り、LLMが描写、エンジンが数値を検証して保存
- 脱出地点（8）に着くと「脱出する」が押せる。死亡するとレイド中の所持品は全ロスト
- 初期状態はレイド#1（倉庫街区）脱出直後。次のレイドは住宅街区（東側はヴォルク社分隊が占拠）

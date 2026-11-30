# Cloudflare Pages + D1 の作法

## デプロイ

- push で Cloudflare Pages に自動デプロイされる（Git 連携時）
- 手動デプロイ: `npm run deploy`

## ローカル開発

```bash
npm install
npm run dev   # npx wrangler pages dev .
```

## D1

- スキーマ: `schema.sql`（テーブル: saves / raid_log）
- 本番への適用: `npm run db:init`
- ローカルへの適用: `npm run db:init:local`
- Pages の D1 バインディング名は `DB`

## 注意

- `GROQ_API_KEY` をチャットやコードに貼らない。Pages の環境変数で設定する
- `wrangler.toml` の `database_id` は自分の D1 のものに書き換える

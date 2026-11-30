# Muse Code 用コマンド: /deploy

Cloudflare Pages へデプロイする。

## 手順

1. `node --check` で変更した JS ファイルを検査する
2. エンジンのスモークテストを実行する（新規状態→レイド開始→隣接移動→不正移動の却下→脱出→スタッシュ合算）
3. `git add` / `git commit` する
4. `npm run deploy` または `git push`（Pages の Git 連携）でデプロイする

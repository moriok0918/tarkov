-- 倉庫街区ゲームブック D1スキーマ
-- Cloudflare D1 のコンソール、または `wrangler d1 execute tarkov-db --file=./schema.sql` で実行する。

CREATE TABLE IF NOT EXISTS saves (
  id TEXT PRIMARY KEY,
  state_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS raid_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  save_id TEXT NOT NULL,
  turn_no INTEGER NOT NULL,
  entry TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_raid_log_save ON raid_log(save_id, turn_no);

// 倉庫街区ワールド定義（オリジナル設定）
// マップは静的データとしてここに置く。DBには保存しない。

export const LOCATIONS = {
  start:      { id: "start",      name: "1. スタート地点（南・鉄道脇）", neighbors: ["construction", "warehouse"], danger: 1, note: "鉄道の南側。出撃地点。" },
  warehouse:  { id: "warehouse",  name: "2. 倉庫群",                    neighbors: ["start", "construction", "dorms", "checkpoint"], danger: 2, note: "地元スカブの縄張り。西端倉庫に金網ケージ（バッテリー・燃料缶が残置）。" },
  dorms:      { id: "dorms",      name: "3. 寮舎（集合住宅）",           neighbors: ["warehouse", "gasstation", "checkpoint"], danger: 3, note: "遮蔽と高所が有利。接近戦向き。" },
  checkpoint: { id: "checkpoint", name: "4. 検問所",                    neighbors: ["warehouse", "dorms", "bridge"], danger: 2, note: "橋衛兵は壊滅済み。小屋は焼けた。橋の南詰め。" },
  gasstation: { id: "gasstation", name: "5. ガソリンスタンド跡",         neighbors: ["dorms"], danger: 3, note: "東端。高価値ルート候補。PMCの侵入経路。" },
  construction:{ id: "construction", name: "6. 工事現場",               neighbors: ["start", "warehouse"], danger: 2, note: "足場と資材。回路基板を奪った野良スカブが逃げ込んだ方面。" },
  bridge:     { id: "bridge",     name: "7. 橋梁",                      neighbors: ["checkpoint", "extraction"], danger: 2, note: "渡河はここだけ。北詰め詰所は制圧済み。" },
  extraction: { id: "extraction", name: "8. 脱出地点（川向こう・北東）", neighbors: ["bridge"], danger: 0, note: "抽出ゾーン。ここで脱出操作が可能。" },
};

export const FACTIONS = `
- 地元スカブ: 基本友好的。攻撃すると敵対化しスカブ評判が下がる。ミーシャは協力者。
- 野良スカブ: 中立だが裏切り得る。軍用回路基板を奪った個体が工事現場方面にいる。
- PMC（アーク社／ヴォルク社）: 敵対。装備良好、2〜3人組。レイド#1で1分隊は壊滅済みだが増援はあり得る。
- 橋衛兵: 元兵士集団。レイド#1で壊滅。残党は未確認。
- ボス「仕切り屋ガヴリル」一党: 倉庫群か寮舎に低確率で滞在。全員敵対。
`;

// アイテムカタログ（id -> 表示名・種別・重量kg・概算価値ルーブル）
export const ITEMS = {
  sniper_rifle:  { name: "狙撃ライフル（4倍スコープ）", kind: "weapon", weight: 4.5, value: 42000, ammoType: "rifle_ammo" },
  ak_rifle:      { name: "突撃ライフル（AK）",          kind: "weapon", weight: 3.8, value: 28000, ammoType: "ak_ammo" },
  shotgun:       { name: "ポンプ式ショットガン（中古）", kind: "weapon", weight: 3.2, value: 9000,  ammoType: "shells" },
  marksman_rifle:{ name: "マークスマンライフル（売却用）", kind: "loot", weight: 4.2, value: 35000 },
  broken_rifle:  { name: "破損したPMC突撃ライフル（部品取り）", kind: "loot", weight: 3.0, value: 6000 },
  plate_carrier: { name: "プレートキャリア（良好）",     kind: "armor",  weight: 6.0, value: 30000 },
  rifle_ammo:    { name: "狙撃ライフル弾",               kind: "ammo",   weight: 0.03, value: 120 },
  ak_ammo:       { name: "AK弾",                        kind: "ammo",   weight: 0.02, value: 60 },
  ak_mag:        { name: "AKマガジン（30発）",           kind: "ammo",   weight: 0.9, value: 2500 },
  shells:        { name: "散弾",                        kind: "ammo",   weight: 0.05, value: 90 },
  frag_grenade:  { name: "破片手榴弾",                  kind: "throwable", weight: 0.6, value: 8000 },
  flash_grenade: { name: "閃光弾",                      kind: "throwable", weight: 0.4, value: 6000 },
  morphine:      { name: "モルヒネ注射器",               kind: "med",    weight: 0.1, value: 12000 },
  propital:      { name: "軍用スティム（プロピタル）",   kind: "med",    weight: 0.1, value: 15000 },
  tourniquet:    { name: "止血帯",                      kind: "med",    weight: 0.1, value: 3000 },
  bandage:       { name: "包帯",                        kind: "med",    weight: 0.1, value: 800 },
  painkiller:    { name: "鎮痛剤",                      kind: "med",    weight: 0.05, value: 1500 },
  bar:           { name: "鉄製バール",                  kind: "tool",   weight: 1.2, value: 1200 },
  knife:         { name: "錆びたナイフ",                kind: "weapon", weight: 0.3, value: 300 },
  duct_tape:     { name: "ダクトテープ",                kind: "loot",   weight: 0.2, value: 2000 },
  bolts:         { name: "ボルト",                      kind: "loot",   weight: 0.1, value: 700 },
  canned_fish:   { name: "魚の缶詰",                    kind: "food",   weight: 0.3, value: 900 },
  water:         { name: "水ボトル（半分）",             kind: "food",   weight: 0.4, value: 600 },
  chocolate:     { name: "チョコバー",                  kind: "food",   weight: 0.1, value: 700 },
  radio:         { name: "無線機＋ヘッドセット",         kind: "gear",   weight: 0.5, value: 9000 },
  backpack:      { name: "小型軍用バックパック",         kind: "gear",   weight: 1.0, value: 11000 },
  circuit_board: { name: "軍用回路基板",                kind: "loot",   weight: 0.4, value: 45000 },
  car_battery:   { name: "車両用バッテリー",             kind: "loot",   weight: 12.0, value: 38000 },
  fuel_can:      { name: "燃料缶",                      kind: "loot",   weight: 8.0, value: 22000 },
};

// レイド#1精算を反映した初期スタッシュ
export const SEED_STASH = [
  { id: "sniper_rifle", qty: 1, meta: { loaded: 3, reserve: 5 } },
  { id: "ak_rifle", qty: 1, meta: { loaded: 12 } },
  { id: "ak_mag", qty: 1 },
  { id: "shotgun", qty: 1 },
  { id: "shells", qty: 11 },
  { id: "plate_carrier", qty: 1 },
  { id: "marksman_rifle", qty: 1 },
  { id: "broken_rifle", qty: 1 },
  { id: "frag_grenade", qty: 1 },
  { id: "flash_grenade", qty: 1 },
  { id: "morphine", qty: 1 },
  { id: "propital", qty: 1 },
  { id: "tourniquet", qty: 1 },
  { id: "bandage", qty: 1 },
  { id: "painkiller", qty: 1 },
  { id: "bar", qty: 1 },
  { id: "knife", qty: 1 },
  { id: "duct_tape", qty: 1 },
  { id: "bolts", qty: 2 },
  { id: "canned_fish", qty: 1 },
  { id: "water", qty: 1 },
  { id: "chocolate", qty: 1 },
  { id: "radio", qty: 1 },
  { id: "backpack", qty: 1 },
];

export const SEED_RUBLES = 9850;

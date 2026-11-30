// 住宅街区ワールド定義（オリジナル設定）
// マップは静的データとしてここに置く。DBには保存しない。

export const LOCATIONS = {
  fob:           { id: "fob",           name: "FOB（西端・前線基地）",        neighbors: ["west_houses", "driveway"], danger: 0, note: "グリッドA1。スタート地点。地元スカブ自警団の前線拠点。補給と情報がある。" },
  west_houses:   { id: "west_houses",   name: "西側住宅区",                  neighbors: ["fob", "driveway", "gardens_south", "south_road"], danger: 1, note: "グリッドA2〜3。自警団が固める住宅2軒。比較的安全。" },
  driveway:      { id: "driveway",      name: "アスファルト道",              neighbors: ["fob", "west_houses", "house1", "gardens_south", "south_road"], danger: 2, note: "グリッドB1〜3。南北の舗装路。開けていて狙撃に弱い。" },
  gardens_south: { id: "gardens_south", name: "南の庭園地帯",                neighbors: ["west_houses", "driveway", "house5", "south_road"], danger: 1, note: "グリッドB3〜4。菜園と物置。低価値ルートと隠れ場所。" },
  house1:        { id: "house1",        name: "損壊家屋1番",                neighbors: ["driveway", "house2", "trench_north"], danger: 2, note: "グリッドB2。西端の崩れた家。前進拠点に最適。" },
  house2:        { id: "house2",        name: "損壊家屋2番",                neighbors: ["house1", "house3", "trench_north", "house5", "house6"], danger: 3, note: "グリッドC2。北側中央。PMCの前哨。" },
  house3:        { id: "house3",        name: "損壊家屋3番",                neighbors: ["house2", "house4", "trench_north", "house6"], danger: 3, note: "グリッドC2。塹壕網の目の前。激戦区。" },
  house4:        { id: "house4",        name: "損壊家屋4番",                neighbors: ["house3", "trench_north", "house7", "enemy_east"], danger: 3, note: "グリッドD2。東寄り。ヴォルク社分隊長がいることがある。" },
  house5:        { id: "house5",        name: "損壊家屋5番",                neighbors: ["gardens_south", "house2", "house6", "trench_south"], danger: 2, note: "グリッドC3〜4。南西の家。負傷した地元スカブが隠れていることがある。" },
  house6:        { id: "house6",        name: "損壊家屋6番",                neighbors: ["house5", "house7", "house2", "house3", "trench_south"], danger: 3, note: "グリッドC4。南側中央。PMCの補給集積地点（弾薬・医療品）。" },
  house7:        { id: "house7",        name: "損壊家屋7番",                neighbors: ["house6", "house4", "trench_south", "mg_position"], danger: 3, note: "グリッドD4。南東の家。機関銃陣地の裏手に出られる。" },
  trench_north:  { id: "trench_north",  name: "北側塹壕網",                 neighbors: ["house1", "house2", "house3", "house4", "enemy_east"], danger: 3, note: "グリッドC〜D1。要塞化された塹壕。PMC主力が固める。" },
  trench_south:  { id: "trench_south",  name: "南側塹壕",                   neighbors: ["house5", "house6", "house7", "south_road"], danger: 2, note: "グリッドC〜D4。南を固める塹壕線。" },
  enemy_east:    { id: "enemy_east",    name: "東側敵陣地",                 neighbors: ["trench_north", "house4", "mg_position"], danger: 3, note: "グリッドE1〜2。塹壕の東端。レイドが長引くとPMC増援がここから入る。" },
  mg_position:   { id: "mg_position",   name: "機関銃陣地",                 neighbors: ["enemy_east", "house7", "extraction"], danger: 3, note: "グリッドE3。東通路を見張る機関銃。正面は危険。家屋7番から裏を取ると無力化できる。" },
  south_road:    { id: "south_road",    name: "南の大通り",                 neighbors: ["west_houses", "driveway", "gardens_south", "trench_south", "extraction"], danger: 1, note: "グリッドA〜E5。南端の幹線道路。東へ抜けると脱出方面。" },
  extraction:    { id: "extraction",    name: "脱出地点（南東・林道）",       neighbors: ["south_road", "mg_position"], danger: 0, note: "グリッドE5。森へ抜ける林道。ここで脱出操作が可能。" },
};

export const FACTIONS = `
- 地元スカブ自警団: 西側のFOBと西側住宅区を保持。基本友好的で、FOBで依頼も受けられる。攻撃すると敵対化しスカブ評判が下がる。
- PMC「ヴォルク社」分隊: 東側の塹壕網と家屋2〜7番を要塞化して占拠。全員敵対。機関銃陣地が要。
- ヴォルク社分隊長（ボス相当）: 低確率で家屋4番に滞在。装備良好で高価値ルートを持つ。
- 野良スカブ: たまに南の庭園地帯や大通りに出没。中立だが裏切り得る。
`;

export const START_LOCATION = "fob";
export const MAP_NAME = "住宅街区";

// アイテムカタログ（id -> 表示名・種別・重量kg・概算価値ルーブル）
export const ITEMS = {
  sniper_rifle:  { name: "SVD ドラグノフ（PSO-1 4倍スコープ）", kind: "weapon", weight: 4.5, value: 42000, ammoType: "rifle_ammo" },
  ak_rifle:      { name: "AKM",          kind: "weapon", weight: 3.3, value: 28000, ammoType: "ak_ammo" },
  shotgun:       { name: "Baikal MP-133（ポンプアクション）", kind: "weapon", weight: 3.2, value: 9000,  ammoType: "shells" },
  marksman_rifle:{ name: "SV-98（売却用）", kind: "loot", weight: 5.8, value: 35000 },
  broken_rifle:  { name: "破損したAK-74M（部品取り）", kind: "loot", weight: 3.0, value: 6000 },
  plate_carrier: { name: "6B45 アーマーベスト（良好）",     kind: "armor",  weight: 6.0, value: 30000 },
  rifle_ammo:    { name: "7.62×54mmR弾",               kind: "ammo",   weight: 0.03, value: 120 },
  ak_ammo:       { name: "7.62×39mm弾",                        kind: "ammo",   weight: 0.02, value: 60 },
  ak_mag:        { name: "AKM用 30連マガジン",           kind: "ammo",   weight: 0.9, value: 2500 },
  shells:        { name: "12/70 00バックショット",                        kind: "ammo",   weight: 0.05, value: 90 },
  frag_grenade:  { name: "F-1 破片手榴弾",                  kind: "throwable", weight: 0.6, value: 8000 },
  flash_grenade: { name: "閃光弾",                      kind: "throwable", weight: 0.4, value: 6000 },
  morphine:      { name: "モルヒネ注射器",               kind: "med",    weight: 0.1, value: 12000 },
  propital:      { name: "プロメドール注射器",   kind: "med",    weight: 0.1, value: 15000 },
  tourniquet:    { name: "CAT 止血帯",                      kind: "med",    weight: 0.1, value: 3000 },
  bandage:       { name: "包帯",                        kind: "med",    weight: 0.1, value: 800 },
  painkiller:    { name: "鎮痛剤",                      kind: "med",    weight: 0.05, value: 1500 },
  bar:           { name: "鉄製バール",                  kind: "tool",   weight: 1.2, value: 1200 },
  knife:         { name: "錆びたナイフ",                kind: "weapon", weight: 0.3, value: 300 },
  duct_tape:     { name: "ダクトテープ",                kind: "loot",   weight: 0.2, value: 2000 },
  bolts:         { name: "ボルト",                      kind: "loot",   weight: 0.1, value: 700 },
  canned_fish:   { name: "魚の缶詰",                    kind: "food",   weight: 0.3, value: 900 },
  water:         { name: "水ボトル（半分）",             kind: "food",   weight: 0.4, value: 600 },
  chocolate:     { name: "チョコバー",                  kind: "food",   weight: 0.1, value: 700 },
  radio:         { name: "R-187P1 軍用無線機＋ヘッドセット",         kind: "gear",   weight: 0.5, value: 9000 },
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

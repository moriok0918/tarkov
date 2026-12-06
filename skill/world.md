# ワールドデータ「ヴェルト経済特区」（正本）

> これはフィクションであり、実在の出来事・組織・人物とは関係ありません。

架空の紛争中のヴォルゴグラード経済特区を舞台とする、タルコフ風オリジナル設定。

- 地図画像：`assets/vert-sez-map.jpg`（14地区）
- **正本は本ファイルの地区・隣接表**。地図と食い違う場合は本ファイルを優先する
- 規模：環状道路を中心とする特区の一角。川が西と南を流れる
- 技術・社会水準：現代。銃器・車両・無線はあるが、インフラは紛争で部分的に止まっている

## 背景

- 首都で指導層が相次いで急逝・重病化し、国防軍・軍事省・内務防衛軍が分裂した。特区にいるのは内務防衛軍の分遣隊だけで、分遣隊が特区管理局を取り込み、表向きは管理局として検問と警備を担う
- 前線は特区から遠く膠着している。特区への影響は増援が来ない・物資が届かない形だけである
- その隙にPMCヴォルク社が蜂起して東側の工業地帯を押さえた。特区最大の武装勢力である

## 季節と避難（固定設定）

- 季節は6月（初夏）固定。支配開始1日目は6月1日。気温18〜22℃、日が長く、川は凍らない。天候は1日1回だけ決める
- 住民の約8割が公式避難を完了し、残り約2割は老人・病人・作業員などが West Residential Blocks、Old Town Quarter、North Market周辺、Green Belt Parkの縁に残り、配給に頼って生活する。正式な店舗はほぼなく、North Marketに商人組合と闇市が残るだけである

## 地区一覧（隣接は双方向）

| 地区 | 隣接 | 支配時の効果 |
|---|---|---|
| Northwest Corner | Freight Yard、West Residential Blocks | 防衛に有利。収入はほぼなし |
| Freight Yard | Northwest Corner、Railway Depot、North Market | 弾薬・物資の流通 |
| Railway Depot | Freight Yard、Old Factory District、North Market | 修理・部品 |
| North Market | Freight Yard、Railway Depot、Old Factory District、Central Plaza、West Residential Blocks | ソヴリン収入（中）。情報が集まる |
| Old Factory District | Railway Depot、North Market、Central Plaza、East Industrial Park | 生産・部品 |
| Central Plaza | North Market、Old Factory District、East Industrial Park、South Gate、Old Town Quarter、West Residential Blocks | 影響力。特区全体への認識が上がる |
| East Industrial Park | Old Factory District、Central Plaza、Riverside Port | 燃料・資材 |
| West Residential Blocks | Northwest Corner、North Market、Central Plaza、South Warehouse District、Old Town Quarter | 人員・食料 |
| Old Town Quarter | Central Plaza、West Residential Blocks、South Warehouse District、South Gate、Green Belt Park | 人員・隠れ家・情報 |
| South Warehouse District | West Residential Blocks、Old Town Quarter、Green Belt Park、Riverbend Docks | 保管。スタッシュ容量が増える |
| South Gate | Central Plaza、Old Town Quarter、Green Belt Park、Riverside Port | 通行料（小）。南への出口 |
| Green Belt Park | Old Town Quarter、South Warehouse District、South Gate、Riverbend Docks、Riverside Port | 食料。隠蔽に有利 |
| Riverbend Docks | South Warehouse District、Green Belt Park、Riverside Port | 川の密輸（小） |
| Riverside Port | East Industrial Park、South Gate、Green Belt Park、Riverbend Docks | ソヴリン収入（大）。川の密輸 |

収入の具体額はGMが情勢から決め、セーブの確定事実に残す。地区を失えば収入も失う。

## 移動・接続の判定

- 移動・攻撃・補給は上の隣接表だけで判定する。隣接1地区の移動は徒歩1〜2時間
- 川を渡れるのは西側の橋（West Residential BlocksとSouth Warehouse Districtの間）と南側の橋（Green Belt Parkの南）の2か所だけとする

## 支配段階

`未接触` → `潜伏・噂` → `争奪中` → `支配` → `要塞化`

- 支配するとその地区の効果が1日単位で入る。争奪中は収入なし。要塞化は支配済みのみ可
- 支配地区の数は `state/save.json` の `territory` が正本

## 勢力の枠組み

枠組みだけを固定する。ヴォルク社の名は固定で、その他の固有名・人物名（ライバルボス、商人組合、管理局の窓口など）はセーブ作成ごとに新規命名し、セーブの「隣接勢力」に記録する。

- **PMC「ヴォルク社」分隊**：東側の工業地帯を押さえる、全員敵対の主力。装備が良く、正面戦闘が強い
- **ライバルのスカブボス**：西側に1人。領土を奪い合う相手で、交渉も裏切りもありうる。野良スカブはこのボスの配下または流れ者として扱い、独立勢力としない
- **特区管理局（内務防衛軍分遣隊）**：表の顔は特区管理局、実権は背景の分遣隊。検問・通行料の交渉相手で、南側・住宅街の守備も担う。旧・地元自警団は分遣隊の末端として吸収され、独立勢力としない
- **特区の商人組合／闇市**：中立の交易相手。相場と密輸ルートを握る
- **IS-Hのセル**：常駐勢力とせず、確定イベントとしてのみ登場するゲリラ。襲撃や工作を起こす脅威で、交渉できない

## アイテムカタログ（実名で管理する）

| 名前 | 種別 | 重量kg | 概算価値Є | 備考 |
|---|---|---|---|---|
| AKM | weapon | 3.8 | 28,000 | 弾: 7.62×39mm |
| Baikal MP-133 | weapon | 3.2 | 9,000 | 弾: 12/70 |
| マカロフ PM | weapon | 0.7 | 9,000 | 弾: 9x18mm |
| SVDドラグノフ（PSO-1 4倍スコープ） | weapon | 4.5 | 42,000 | 弾: 7.62×54mmR |
| PPSh-41 | weapon | 3.6 | 16,000 | 弾: 7.62×25mm |
| 7.62×39mm弾 | ammo | 0.02 | 60 | AKM用 |
| 9x18mm弾 | ammo | 0.01 | 50 | マカロフ PM用 |
| 7.62×54mmR弾 | ammo | 0.03 | 120 | SVD用 |
| 7.62×25mm弾 | ammo | 0.01 | 40 | PPSh-41用 |
| 12/70 00バックショット | ammo | 0.05 | 90 | MP-133用 |
| F-1破片手榴弾 | throwable | 0.6 | 8,000 | |
| モルヒネ注射器 | med | 0.1 | 12,000 | |
| 包帯 | med | 0.1 | 800 | |
| R-187P1軍用無線機＋ヘッドセット | gear | 0.5 | 9,000 | |
| AKM用30連マガジン | ammo | 0.9 | 2,500 | |
| PPSh-41用71連ドラムマガジン | ammo | 1.2 | 5,500 | |
| PPSh-41用35連マガジン | ammo | 0.6 | 2,000 | |
| 魚の缶詰 | food | 0.3 | 900 | |

新しい銃・品目は既存品の価格帯を目安に妥当な額でGMが追加し、弾薬は口径で共用する。

export const generatedAt = "2026-05-11";
export const sourceName = "上野動物園 生き物図鑑";
export const sourceUrl = "https://www.tokyo-zoo.net/ueno/encyclopedia/index.html";
export const sourcePolicy = "一次資料ベース。各カードの primarySources に使用出典を記録します。";

export const redListDescriptions = {
  "EX": "絶滅。最後の個体がいなくなったと考えられています。",
  "EW": "野生絶滅。飼育下などでのみ残っている状態です。",
  "CR": "深刻な危機。野生で絶滅する危険が極めて高い状態です。",
  "EN": "危機。野生で絶滅する危険が非常に高い状態です。",
  "VU": "危急。野生で絶滅する危険が高い状態です。",
  "NT": "準絶滅危惧。将来、絶滅危惧に近づく可能性があります。",
  "LC": "低懸念。現時点では絶滅の危険度が比較的低い状態です。",
  "DD": "データ不足。評価に必要な情報が十分ではありません。",
  "LP": "絶滅のおそれのある地域個体群です。",
  "NE": "未掲載。目録内にIUCNの評価が確認できません。"
};

export const statusOrder = [
  "EX",
  "EW",
  "CR",
  "EN",
  "VU",
  "NT",
  "LC",
  "DD",
  "LP",
  "NE"
];

export const groupOrder = [
  "哺乳類",
  "鳥類",
  "爬虫類",
  "両生類",
  "魚類",
  "昆虫類",
  "無脊椎動物",
  "その他",
  "植物",
  "菌類",
  "原生生物",
  "細菌",
  "古細菌"
];

export const organisms = [
  {
    "id": "aardvark",
    "japaneseName": "ツチブタ",
    "scientificName": "Orycteropus afer",
    "englishName": "Aardvark",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　管歯目　ツチブタ科",
    "distribution": "サハラ以南のアフリカ大部分",
    "habitat": "サバンナ、乾燥草原、半乾燥地、疎林など",
    "size": "頭胴長：100cm～158cm\n体重：40～100kg\n体高：60～65cm\n尾長：約70cm\n耳長：15～21cm\n舌長：約30cm",
    "food": "アリ、シロアリ",
    "ecology": {
      "habitat": "サバンナ、乾燥草原、半乾燥地、疎林など",
      "distribution": "サハラ以南のアフリカ大部分",
      "food": "アリ、シロアリ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：100cm～158cm\n体重：40～100kg\n体高：60～65cm\n尾長：約70cm\n耳長：15～21cm\n舌長：約30cm",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/aardvark/index.html",
    "summary": "ツチブタはサバンナ、乾燥草原、半乾燥地、疎林などを主なすみかとする哺乳類です。主な食べ物はアリ、シロアリです。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ツチブタ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/aardvark/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "african-penguin",
    "japaneseName": "ケープペンギン",
    "scientificName": "Spheniscus demersus",
    "englishName": "African Penguin",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ペンギン目　ペンギン科",
    "distribution": "アフリカ南部の大西洋沿岸",
    "habitat": "寒冷な沿岸海域、海岸",
    "size": "全長：60～70cm\n体重：2～4kg",
    "food": "外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類",
    "ecology": {
      "habitat": "寒冷な沿岸海域、海岸",
      "distribution": "アフリカ南部の大西洋沿岸",
      "food": "外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：60～70cm\n体重：2～4kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・西園の鳥たち",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/birds-of-west-garden/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/african-penguin/index.html",
    "summary": "ケープペンギンは寒冷な沿岸海域、海岸を主なすみかとする鳥類です。主な食べ物は外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類です。西園の鳥たちで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ケープペンギン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/african-penguin/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "african-white-backed-vulture",
    "japaneseName": "コシジロハゲワシ",
    "scientificName": "Gyps africanus",
    "englishName": "African White-backed Vulture",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　タカ目　タカ科",
    "distribution": "アフリカ中部、南部",
    "habitat": "開けた草原や低木地の広がる乾いた地域",
    "size": "全長：78〜90cm\n体重：5.5kg",
    "food": "大型動物の死体の肉や骨の軟部組織",
    "ecology": {
      "habitat": "開けた草原や低木地の広がる乾いた地域",
      "distribution": "アフリカ中部、南部",
      "food": "大型動物の死体の肉や骨の軟部組織",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：78〜90cm\n体重：5.5kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/african-white-backed-vulture/index.html",
    "summary": "コシジロハゲワシは開けた草原や低木地の広がる乾いた地域を主なすみかとする鳥類です。主な食べ物は大型動物の死体の肉や骨の軟部組織です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コシジロハゲワシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/african-white-backed-vulture/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "alpaca",
    "japaneseName": "アルパカ",
    "scientificName": "Lama pacos (domestic)",
    "englishName": "Alpaca",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　ラクダ科",
    "distribution": "アンデス、ボリビア西部",
    "habitat": "-",
    "size": "頭胴長：120～225cm\n体高：94～104cm\n体重：55～65kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "アンデス、ボリビア西部",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：120～225cm\n体高：94～104cm\n体重：55～65kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/alpaca/index.html",
    "summary": "アルパカは-を主なすみかとする哺乳類です。主な食べ物は草です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アルパカ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/alpaca/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "american-bison",
    "japaneseName": "アメリカバイソン",
    "scientificName": "Bison bison",
    "englishName": "American Bison",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　ウシ科",
    "distribution": "北アメリカ大陸 （主に国立公園や保護区域など）",
    "habitat": "草原、ハコヤナギ属の公園、針葉樹林",
    "size": "頭胴長：380cm\n尾長：90cm\n体重：オス約800kg、メス約540kg",
    "food": "草",
    "ecology": {
      "habitat": "草原、ハコヤナギ属の公園、針葉樹林",
      "distribution": "北アメリカ大陸 （主に国立公園や保護区域など）",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：380cm\n尾長：90cm\n体重：オス約800kg、メス約540kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/american-bison/index.html",
    "summary": "アメリカバイソンは草原、ハコヤナギ属の公園、針葉樹林を主なすみかとする哺乳類です。主な食べ物は草です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アメリカバイソン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/american-bison/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "american-flamingo",
    "japaneseName": "ベニイロフラミンゴ",
    "scientificName": "Phoenicopterus ruber",
    "englishName": "American Flamingo",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　フラミンゴ目　フラミンゴ科",
    "distribution": "中央アメリカ～南アフリカ北部のカリブ海沿岸、ガラパゴス諸島",
    "habitat": "塩水湖",
    "size": "全長：120〜145cm\n体重：2100〜4100g\n翼開長：140〜146cm、メスの方がオスより20％ほど小さい",
    "food": "小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土など",
    "ecology": {
      "habitat": "塩水湖",
      "distribution": "中央アメリカ～南アフリカ北部のカリブ海沿岸、ガラパゴス諸島",
      "food": "小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：120〜145cm\n体重：2100〜4100g\n翼開長：140〜146cm、メスの方がオスより20％ほど小さい",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・西園の鳥たち",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/birds-of-west-garden/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/american-flamingo/index.html",
    "summary": "ベニイロフラミンゴは塩水湖を主なすみかとする鳥類です。主な食べ物は小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土などです。西園の鳥たちで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ベニイロフラミンゴ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/american-flamingo/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "anakatamaimai",
    "japaneseName": "アナカタマイマイ",
    "scientificName": "Mandarina hirasei",
    "englishName": "Land Snail",
    "kingdom": "Animalia",
    "group": "無脊椎動物",
    "classification": "腹足綱　柄眼目　ナンバンマイマイ科",
    "distribution": "日本（小笠原諸島父島南部（ほぼ絶滅状態）、巽島）",
    "habitat": "タコノキやオガサワラビロウが生育する林内の樹上から地上まで",
    "size": "殻長：13.0mm\n殻径：21.0mm",
    "food": "植物",
    "ecology": {
      "habitat": "タコノキやオガサワラビロウが生育する林内の樹上から地上まで",
      "distribution": "日本（小笠原諸島父島南部（ほぼ絶滅状態）、巽島）",
      "food": "植物",
      "behavior": "",
      "lifeHistory": "",
      "size": "殻長：13.0mm\n殻径：21.0mm",
      "conservation": "IUCN：DD（データ不足） 日本：CR＋EN（絶滅危惧Ⅰ類） 東京都：CR＋EN（絶滅危惧Ⅰ類）"
    },
    "redList": {
      "code": "DD",
      "label": "データ不足",
      "text": "IUCN：DD（データ不足） 日本：CR＋EN（絶滅危惧Ⅰ類） 東京都：CR＋EN（絶滅危惧Ⅰ類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/anakatamaimai/index.html",
    "summary": "アナカタマイマイはタコノキやオガサワラビロウが生育する林内の樹上から地上までを主なすみかとする無脊椎動物です。主な食べ物は植物です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アナカタマイマイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/anakatamaimai/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "andean-condor",
    "japaneseName": "コンドル",
    "scientificName": "Vultur gryphus",
    "englishName": "Andean Condor",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　タカ目　コンドル科",
    "distribution": "南アメリカ（ベネゼラからアンデス山脈、南はマゼラン岬の低地及び大西洋はネグロ河以南のパタゴニア）",
    "habitat": "高山",
    "size": "全長：約1.1m\n翼開長：約3.2ｍ\n体重：7.7〜15kg、メスよりもオスが大型",
    "food": "動物の死体の肉や骨",
    "ecology": {
      "habitat": "高山",
      "distribution": "南アメリカ（ベネゼラからアンデス山脈、南はマゼラン岬の低地及び大西洋はネグロ河以南のパタゴニア）",
      "food": "動物の死体の肉や骨",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：約1.1m\n翼開長：約3.2ｍ\n体重：7.7〜15kg、メスよりもオスが大型",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/andean-condor/index.html",
    "summary": "コンドルは高山を主なすみかとする鳥類です。主な食べ物は動物の死体の肉や骨です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コンドル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/andean-condor/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "asian-arowana",
    "japaneseName": "アジアアロワナ",
    "scientificName": "Scleropages formosus",
    "englishName": "Asian Arowana",
    "kingdom": "Animalia",
    "group": "魚類",
    "classification": "条鰭綱　アロワナ目　アロワナ科",
    "distribution": "東南アジア（インドネシア、マレーシア、タイ、カンボジア、ベトナム）",
    "habitat": "流れが穏やかで、水草があるような熱帯の淡水域",
    "size": "全長：60～90cm",
    "food": "小魚、甲殻類、昆虫、ときには小型の両生類、小動物",
    "ecology": {
      "habitat": "流れが穏やかで、水草があるような熱帯の淡水域",
      "distribution": "東南アジア（インドネシア、マレーシア、タイ、カンボジア、ベトナム）",
      "food": "小魚、甲殻類、昆虫、ときには小型の両生類、小動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：60～90cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/asian-arowana/index.html",
    "summary": "アジアアロワナは流れが穏やかで、水草があるような熱帯の淡水域を主なすみかとする魚類です。主な食べ物は小魚、甲殻類、昆虫、ときには小型の両生類、小動物です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アジアアロワナ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/asian-arowana/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "asian-elephant",
    "japaneseName": "アジアゾウ",
    "scientificName": "Elephas maximus",
    "englishName": "Asian Elephant",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　長鼻目　ゾウ科",
    "distribution": "南～東南アジア",
    "habitat": "森林",
    "size": "額からおしりまでの長さ：オス3.5～4.5m、メス3.0～4.0cm\n鼻の長さ：約2m\n肩高：オス2.5～3.3m（最高3.8m）、メス2.4m（最高2.6m）\n体重：オス2,500～6,000kg、メス2,000～4,500kg",
    "food": "樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの樹木、樹皮、果実、根、草、蔓など)",
    "ecology": {
      "habitat": "森林",
      "distribution": "南～東南アジア",
      "food": "樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの樹木、樹皮、果実、根、草、蔓など)",
      "behavior": "",
      "lifeHistory": "",
      "size": "額からおしりまでの長さ：オス3.5～4.5m、メス3.0～4.0cm\n鼻の長さ：約2m\n肩高：オス2.5～3.3m（最高3.8m）、メス2.4m（最高2.6m）\n体重：オス2,500～6,000kg、メス2,000～4,500kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ゾウのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/elephant-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/asian-elephant/index.html",
    "summary": "アジアゾウは森林を主なすみかとする哺乳類です。主な食べ物は樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの…です。ゾウのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アジアゾウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/asian-elephant/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "aye-aye",
    "japaneseName": "アイアイ",
    "scientificName": "Daubentonia madagascariensis",
    "englishName": "Aye-aye",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　アイアイ科",
    "distribution": "マダガスカル島の沿岸部ほぼ全域",
    "habitat": "森林",
    "size": "頭胴長：50〜60cm\n体重：オス2.6kg、メス2.4kg",
    "food": "種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島の沿岸部ほぼ全域",
      "food": "種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：50〜60cm\n体重：オス2.6kg、メス2.4kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アイアイのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/aye-aye-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/aye-aye/index.html",
    "summary": "アイアイは森林を主なすみかとする哺乳類です。主な食べ物は種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性です。アイアイのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アイアイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/aye-aye/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "bewicks-swan",
    "japaneseName": "コハクチョウ",
    "scientificName": "Cygnus columbianus bewickii",
    "englishName": "Bewick's Swan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　カモ目　カモ科",
    "distribution": "繁殖地：ユーラシア大陸北部のツンドラ地帯\n越冬地：ヨーロッパ、カスピ海周辺、韓国、中国東部、日本",
    "habitat": "草原、湿地",
    "size": "全長：120～150cm\n体重：4.3kg～9.6kg",
    "food": "草、水草",
    "ecology": {
      "habitat": "草原、湿地",
      "distribution": "繁殖地：ユーラシア大陸北部のツンドラ地帯\n越冬地：ヨーロッパ、カスピ海周辺、韓国、中国東部、日本",
      "food": "草、水草",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：120～150cm\n体重：4.3kg～9.6kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/bewicks-swan/index.html",
    "summary": "コハクチョウは草原、湿地を主なすみかとする鳥類です。主な食べ物は草、水草です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コハクチョウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/bewicks-swan/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "black-and-white-ruffed-lemur",
    "japaneseName": "クロシロエリマキキツネザル",
    "scientificName": "Varecia variegata",
    "englishName": "Black-and-White Ruffed Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　キツネザル科",
    "distribution": "マダガスカル島東部",
    "habitat": "森林",
    "size": "頭胴長：50～55cm\n尾長：60～65cm\n体重：3500g前後",
    "food": "果実、花、葉、虫など",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島東部",
      "food": "果実、花、葉、虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：50～55cm\n尾長：60～65cm\n体重：3500g前後",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アイアイのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/aye-aye-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-and-white-ruffed-lemur/index.html",
    "summary": "クロシロエリマキキツネザルは森林を主なすみかとする哺乳類です。主な食べ物は果実、花、葉、虫などです。アイアイのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クロシロエリマキキツネザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-and-white-ruffed-lemur/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "black-handed-spider-monkey",
    "japaneseName": "ジェフロイクモザル",
    "scientificName": "Ateles geoffroyi",
    "englishName": "Black-handed Spider Monkey",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　クモザル科",
    "distribution": "中央アメリカ（メキシコ南部〜グアテマラ、ホンジュラス、ニカラグア、コスタリカ、パナマなど）",
    "habitat": "森林",
    "size": "頭胴長：オス39～63cm、メス31～45cm\n体重：オス7.4～9kg、メス6～8kg\n尾長：オス70～86cm、メス64～75cm",
    "food": "主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの実も食べる",
    "ecology": {
      "habitat": "森林",
      "distribution": "中央アメリカ（メキシコ南部〜グアテマラ、ホンジュラス、ニカラグア、コスタリカ、パナマなど）",
      "food": "主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの実も食べる",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：オス39～63cm、メス31～45cm\n体重：オス7.4～9kg、メス6～8kg\n尾長：オス70～86cm、メス64～75cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-handed-spider-monkey/index.html",
    "summary": "ジェフロイクモザルは森林を主なすみかとする哺乳類です。主な食べ物は主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの…です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ジェフロイクモザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-handed-spider-monkey/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "black-lemur",
    "japaneseName": "クロキツネザル",
    "scientificName": "Eulemur macaco",
    "englishName": "Black Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　キツネザル科",
    "distribution": "マダガスカル島北西部",
    "habitat": "湿樹林",
    "size": "頭胴長：38～45cm\n尾長：51～64cm\n体重：2～2.9kg",
    "food": "果実、花、葉など",
    "ecology": {
      "habitat": "湿樹林",
      "distribution": "マダガスカル島北西部",
      "food": "果実、花、葉など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：38～45cm\n尾長：51～64cm\n体重：2～2.9kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アイアイのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/aye-aye-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-lemur/index.html",
    "summary": "クロキツネザルは湿樹林を主なすみかとする哺乳類です。主な食べ物は果実、花、葉などです。アイアイのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クロキツネザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-lemur/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "black-necked-crane",
    "japaneseName": "オグロヅル",
    "scientificName": "Grus nigricollis",
    "englishName": "Black-necked Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ツル目　ツル科",
    "distribution": "インド北部のラダクから中国のチベット、青海省",
    "habitat": "高山の湿原や湖沼",
    "size": "全長：約115〜125cm\n体重：約5〜7kg（成鳥）",
    "food": "植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類",
    "ecology": {
      "habitat": "高山の湿原や湖沼",
      "distribution": "インド北部のラダクから中国のチベット、青海省",
      "food": "植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：約115〜125cm\n体重：約5〜7kg（成鳥）",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-necked-crane/index.html",
    "summary": "オグロヅルは高山の湿原や湖沼を主なすみかとする鳥類です。主な食べ物は植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類です。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オグロヅル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-necked-crane/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "black-tailed-prairie-dog",
    "japaneseName": "オグロプレーリードッグ",
    "scientificName": "Cynomys ludovicianus",
    "englishName": "Black-tailed Prairie Dog",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　げっ歯目　リス科",
    "distribution": "北アメリカ",
    "habitat": "開けた草原（サバンナ・ステップ）",
    "size": "頭胴長：30～38㎝\n尾長：8～10㎝\n体重：オス850～1675g、メス705～1050ｇ",
    "food": "主に葉、茎、草の根、雑草",
    "ecology": {
      "habitat": "開けた草原（サバンナ・ステップ）",
      "distribution": "北アメリカ",
      "food": "主に葉、茎、草の根、雑草",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：30～38㎝\n尾長：8～10㎝\n体重：オス850～1675g、メス705～1050ｇ",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-tailed-prairie-dog/index.html",
    "summary": "オグロプレーリードッグは開けた草原（サバンナ・ステップ）を主なすみかとする哺乳類です。主な食べ物は主に葉、茎、草の根、雑草です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オグロプレーリードッグ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/black-tailed-prairie-dog/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "bonin-flying-fox",
    "japaneseName": "オガサワラオオコウモリ",
    "scientificName": "Pteropus pselaphon",
    "englishName": "Bonin Flying Fox",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　翼手目　オオコウモリ科",
    "distribution": "日本（小笠原諸島）",
    "habitat": "樹林",
    "size": "頭胴長：20～25cm\n前腕長：13～15cm\n翼開長：80cm",
    "food": "主に植物の果実や花蜜、葉",
    "ecology": {
      "habitat": "樹林",
      "distribution": "日本（小笠原諸島）",
      "food": "主に植物の果実や花蜜、葉",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：20～25cm\n前腕長：13～15cm\n翼開長：80cm",
      "conservation": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/bonin-flying-fox/index.html",
    "summary": "オガサワラオオコウモリは樹林を主なすみかとする哺乳類です。主な食べ物は主に植物の果実や花蜜、葉です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オガサワラオオコウモリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/bonin-flying-fox/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "brush-tailed-rat-kangaroo",
    "japaneseName": "フサオネズミカンガルー",
    "scientificName": "Bettongia penicillata",
    "englishName": "Brush-tailed Rat Kangaroo",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　双前歯目　ネズミカンガルー科",
    "distribution": "オーストラリア（ウェスタンオーストラリア州、ニューサウスウェールズ州、南オーストラリア州、ノーザンテリトリー州）",
    "habitat": "森林、低木地帯",
    "size": "頭胴長：31〜38cm\n尾長：29〜35cm\n体重：1.0〜1.6kg",
    "food": "植物の根、種子、豆類、キノコ、果実など",
    "ecology": {
      "habitat": "森林、低木地帯",
      "distribution": "オーストラリア（ウェスタンオーストラリア州、ニューサウスウェールズ州、南オーストラリア州、ノーザンテリトリー州）",
      "food": "植物の根、種子、豆類、キノコ、果実など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：31〜38cm\n尾長：29〜35cm\n体重：1.0〜1.6kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/brush-tailed-rat-kangaroo/index.html",
    "summary": "フサオネズミカンガルーは森林、低木地帯を主なすみかとする哺乳類です。主な食べ物は植物の根、種子、豆類、キノコ、果実などです。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: フサオネズミカンガルー",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/brush-tailed-rat-kangaroo/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "burmese-python",
    "japaneseName": "ビルマニシキヘビ",
    "scientificName": "Python bivittatus",
    "englishName": "Burmese Python",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有鱗目　ヘビ亜目　ニシキヘビ科",
    "distribution": "東南アジア（ミャンマー、タイ、ラオス、カンボジア、ベトナム、南中国）",
    "habitat": "森林、草原、沼地、河川・池周辺など湿った環境",
    "size": "全長：3～5m（最大で7m)\n体重：30～60kg（大型個体は90kgを超える）",
    "food": "鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類",
    "ecology": {
      "habitat": "森林、草原、沼地、河川・池周辺など湿った環境",
      "distribution": "東南アジア（ミャンマー、タイ、ラオス、カンボジア、ベトナム、南中国）",
      "food": "鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：3～5m（最大で7m)\n体重：30～60kg（大型個体は90kgを超える）",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/burmese-python/index.html",
    "summary": "ビルマニシキヘビは森林、草原、沼地、河川・池周辺など湿った環境を主なすみかとする爬虫類です。主な食べ物は鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ビルマニシキヘビ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/burmese-python/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "cackling-goose",
    "japaneseName": "シジュウカラガン",
    "scientificName": "Branta hutchinsii leucopareia",
    "englishName": "Cackling Goose",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　カモ目　カモ科",
    "distribution": "アリューシャン列島、千島列島",
    "habitat": "牧草地、水田、湿原、湖沼",
    "size": "全長：56～68cm\n体重：1.7kg",
    "food": "水草、イネの落ち穂、貝など",
    "ecology": {
      "habitat": "牧草地、水田、湿原、湖沼",
      "distribution": "アリューシャン列島、千島列島",
      "food": "水草、イネの落ち穂、貝など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：56～68cm\n体重：1.7kg",
      "conservation": "IUCN：LC（低懸念） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・西園の鳥たち",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/birds-of-west-garden/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/cackling-goose/index.html",
    "summary": "シジュウカラガンは牧草地、水田、湿原、湖沼を主なすみかとする鳥類です。主な食べ物は水草、イネの落ち穂、貝などです。西園の鳥たちで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シジュウカラガン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/cackling-goose/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "cape-hyrax",
    "japaneseName": "ケープハイラックス",
    "scientificName": "Procavia capensis",
    "englishName": "Cape Hyrax",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　岩狸目　イワダヌキ科",
    "distribution": "アフリカ中部・南部",
    "habitat": "サバンナ・岩場・砂漠",
    "size": "頭胴長：44～54cm\n体重：1.8kg～5.4kg",
    "food": "イネ科の草本",
    "ecology": {
      "habitat": "サバンナ・岩場・砂漠",
      "distribution": "アフリカ中部・南部",
      "food": "イネ科の草本",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：44～54cm\n体重：1.8kg～5.4kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/cape-hyrax/index.html",
    "summary": "ケープハイラックスはサバンナ・岩場・砂漠を主なすみかとする哺乳類です。主な食べ物はイネ科の草本です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ケープハイラックス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/cape-hyrax/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "chinese-bamboo-partridge",
    "japaneseName": "コジュケイ",
    "scientificName": "Bambusicola thoracicus",
    "englishName": "Chinese Bamboo Partridge",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "中国（中部～東部）、日本",
    "habitat": "竹林、低木地、草原",
    "size": "全長：31cm\n体重：200～342g",
    "food": "草木の葉、種子、昆虫類、クモ類",
    "ecology": {
      "habitat": "竹林、低木地、草原",
      "distribution": "中国（中部～東部）、日本",
      "food": "草木の葉、種子、昆虫類、クモ類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：31cm\n体重：200～342g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/chinese-bamboo-partridge/index.html",
    "summary": "コジュケイは竹林、低木地、草原を主なすみかとする鳥類です。主な食べ物は草木の葉、種子、昆虫類、クモ類です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コジュケイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/chinese-bamboo-partridge/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "coll-a-red-peccary",
    "japaneseName": "クビワペッカリー",
    "scientificName": "Pecari tajacu",
    "englishName": "Collａred Peccary",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　イノシシ科",
    "distribution": "アメリカ南部～メキシコ、アメリカ（アリゾナ州、テキサス州周辺）",
    "habitat": "森林、サバンナ、低木地、草原、砂漠",
    "size": "頭胴長：80～98cm\n肩高：30～40ｃｍ\n尾長：3.5～4.5cm\n体重：17～25kg",
    "food": "植物の根、種子、果実、昆虫、無脊椎動物",
    "ecology": {
      "habitat": "森林、サバンナ、低木地、草原、砂漠",
      "distribution": "アメリカ南部～メキシコ、アメリカ（アリゾナ州、テキサス州周辺）",
      "food": "植物の根、種子、果実、昆虫、無脊椎動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：80～98cm\n肩高：30～40ｃｍ\n尾長：3.5～4.5cm\n体重：17～25kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "展示エリア未掲載",
        "url": ""
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/coll-a-red-peccary/index.html",
    "summary": "クビワペッカリーは森林、サバンナ、低木地、草原、砂漠を主なすみかとする哺乳類です。主な食べ物は植物の根、種子、果実、昆虫、無脊椎動物です。公式ページで展示情報を確認できます。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クビワペッカリー",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/coll-a-red-peccary/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "cotton-top-tamarin",
    "japaneseName": "ワタボウシタマリン",
    "scientificName": "Oedipomidas oedipus",
    "englishName": "Cotton-top Tamarin",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　マーモセット科",
    "distribution": "中央アメリカのコスタリカ最南東部からコロンビア北西部",
    "habitat": "熱帯雨林の樹上",
    "size": "頭胴長：21〜26cm\n尾長：33〜40cm\n体重：400～420ｇ",
    "food": "樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル、トカゲ",
    "ecology": {
      "habitat": "熱帯雨林の樹上",
      "distribution": "中央アメリカのコスタリカ最南東部からコロンビア北西部",
      "food": "樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル、トカゲ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：21〜26cm\n尾長：33〜40cm\n体重：400～420ｇ",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/cotton-top-tamarin/index.html",
    "summary": "ワタボウシタマリンは熱帯雨林の樹上を主なすみかとする哺乳類です。主な食べ物は樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル…です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ワタボウシタマリン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/cotton-top-tamarin/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "crested-porcupine",
    "japaneseName": "アフリカタテガミヤマアラシ",
    "scientificName": "Hystrix cristata",
    "englishName": "Crested Porcupine",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　げっ歯目　ヤマアラシ科",
    "distribution": "アフリカ中北部、地中海沿岸部",
    "habitat": "開けた森林、サバンナ、乾いた岩場など",
    "size": "頭胴長：60～90cm\n尾長：8～15cm\nトゲの長さ：10～40cm\n体重：15～27kg",
    "food": "根、球根、果実など",
    "ecology": {
      "habitat": "開けた森林、サバンナ、乾いた岩場など",
      "distribution": "アフリカ中北部、地中海沿岸部",
      "food": "根、球根、果実など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：60～90cm\n尾長：8～15cm\nトゲの長さ：10～40cm\n体重：15～27kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/crested-porcupine/index.html",
    "summary": "アフリカタテガミヤマアラシは開けた森林、サバンナ、乾いた岩場などを主なすみかとする哺乳類です。主な食べ物は根、球根、果実などです。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アフリカタテガミヤマアラシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/crested-porcupine/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "de-brazzas-monkey",
    "japaneseName": "ブラッザグエノン",
    "scientificName": "Cercopithecus neglectus",
    "englishName": "De Brazza's Monkey",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　オナガザル科",
    "distribution": "中央アフリカ～東アフリカの熱帯雨林地帯（アンゴラ北東部、カメルーン、赤道ギニア（リオムニ）、ガボン、コンゴ、中央アフリカ共和国、コンゴ民主共和国、ウガンダ、ケニア、南スーダン、エチオピア南西部）",
    "habitat": "河川沿いの森林",
    "size": "頭胴長：40～63.5cm\n体重：オス最大7kg、メス約4kg",
    "food": "主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫も採食",
    "ecology": {
      "habitat": "河川沿いの森林",
      "distribution": "中央アフリカ～東アフリカの熱帯雨林地帯（アンゴラ北東部、カメルーン、赤道ギニア（リオムニ）、ガボン、コンゴ、中央アフリカ共和国、コンゴ民主共和国、ウガンダ、ケニア、南スーダン、エチオピア南西部）",
      "food": "主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫も採食",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：40～63.5cm\n体重：オス最大7kg、メス約4kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/de-brazzas-monkey/index.html",
    "summary": "ブラッザグエノンは河川沿いの森林を主なすみかとする哺乳類です。主な食べ物は主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫…です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ブラッザグエノン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/de-brazzas-monkey/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "domestic-guinea-pig",
    "japaneseName": "テンジクネズミ",
    "scientificName": "Cavia porcellus (domestic)",
    "englishName": "Domestic Guinea Pig",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱\tげっ歯目　テンジクネズミ科",
    "distribution": "-",
    "habitat": "-",
    "size": "体長：30～40cm",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "-",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：30～40cm",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-guinea-pig/index.html",
    "summary": "テンジクネズミは-を主なすみかとする哺乳類です。主な食べ物は草です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: テンジクネズミ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-guinea-pig/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "domestic-horse",
    "japaneseName": "ウマ",
    "scientificName": "Equus caballus (domestic)",
    "englishName": "Domestic Horse",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　奇蹄目　ウマ科",
    "distribution": "トカラ馬：鹿児島県トカラ列島\n野間馬：愛媛県今治市\n与那国馬：沖縄県与那国島",
    "habitat": "-",
    "size": "体高：110～130cm",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "トカラ馬：鹿児島県トカラ列島\n野間馬：愛媛県今治市\n与那国馬：沖縄県与那国島",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "体高：110～130cm",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-horse/index.html",
    "summary": "ウマは-を主なすみかとする哺乳類です。主な食べ物は草です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ウマ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-horse/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "domestic-rabbit",
    "japaneseName": "カイウサギ",
    "scientificName": "Oryctolagus cuniculus (domestic)",
    "englishName": "Domestic Rabbit",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　ウサギ目　ウサギ科",
    "distribution": "イベリア半島",
    "habitat": "-",
    "size": "頭胴長：30cm～50cm\n体重：平均2～4kg、最小0.9kg、最大7.0kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "イベリア半島",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：30cm～50cm\n体重：平均2～4kg、最小0.9kg、最大7.0kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-rabbit/index.html",
    "summary": "カイウサギは-を主なすみかとする哺乳類です。主な食べ物は草です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: カイウサギ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/domestic-rabbit/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "eastern-black-rhinoceros",
    "japaneseName": "クロサイ",
    "scientificName": "Diceros bicornis michaeli",
    "englishName": "Eastern Black Rhinoceros",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　奇蹄目　サイ科",
    "distribution": "ケニア東部と北部およびタンザニア北部",
    "habitat": "熱帯低木地とサバンナ",
    "size": "頭胴長：3〜3.8m\n体高：1.4～1.7m\n体重：800～1,350kg",
    "food": "木の葉や枝など",
    "ecology": {
      "habitat": "熱帯低木地とサバンナ",
      "distribution": "ケニア東部と北部およびタンザニア北部",
      "food": "木の葉や枝など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：3〜3.8m\n体高：1.4～1.7m\n体重：800～1,350kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アフリカの動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/animals-of-africa/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/eastern-black-rhinoceros/index.html",
    "summary": "クロサイは熱帯低木地とサバンナを主なすみかとする哺乳類です。主な食べ物は木の葉や枝などです。アフリカの動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クロサイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/eastern-black-rhinoceros/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "eastern-japanese-common-toad",
    "japaneseName": "アズマヒキガエル",
    "scientificName": "Bufo formosus",
    "englishName": "Eastern Japanese Common Toad",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　無尾目　ヒキガエル科",
    "distribution": "日本（東北～近畿、山陰の北東部。北海道の一部、佐渡島、伊豆大島に移入。）",
    "habitat": "海岸から高山、都市部の公園、人家の庭先など",
    "size": "体長：4～16.5cm",
    "food": "幼生：落ち葉や苔などの植物質\n成体：昆虫、ナメクジなど",
    "ecology": {
      "habitat": "海岸から高山、都市部の公園、人家の庭先など",
      "distribution": "日本（東北～近畿、山陰の北東部。北海道の一部、佐渡島、伊豆大島に移入。）",
      "food": "幼生：落ち葉や苔などの植物質\n成体：昆虫、ナメクジなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：4～16.5cm",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/eastern-japanese-common-toad/index.html",
    "summary": "アズマヒキガエルは海岸から高山、都市部の公園、人家の庭先などを主なすみかとする両生類です。主な食べ物は幼生：落ち葉や苔などの植物質 成体：昆虫、ナメクジなどです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アズマヒキガエル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/eastern-japanese-common-toad/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "edwards-pheasant",
    "japaneseName": "コサンケイ",
    "scientificName": "Lophura edwardsi",
    "englishName": "Lophura edwardsi",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "ベトナム中部",
    "habitat": "低地林",
    "size": "全長：オス58～65cm、メス58～65cm\n翼長：オス22～24cm、メス21～22cm\n尾長：オス24～26cm、メス20～22cm\nふ蹠：オス7.5cm、メス7.5cm\n体重：オス1.1kg、メス1.0kg",
    "food": "種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリなどの昆虫類など",
    "ecology": {
      "habitat": "低地林",
      "distribution": "ベトナム中部",
      "food": "種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリなどの昆虫類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス58～65cm、メス58～65cm\n翼長：オス22～24cm、メス21～22cm\n尾長：オス24～26cm、メス20～22cm\nふ蹠：オス7.5cm、メス7.5cm\n体重：オス1.1kg、メス1.0kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ゴリラ・トラのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/gorilla-and-tiger-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/edwards-pheasant/index.html",
    "summary": "コサンケイは低地林を主なすみかとする鳥類です。主な食べ物は種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリ…です。ゴリラ・トラのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コサンケイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/edwards-pheasant/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "emerald-tree-boa",
    "japaneseName": "エメラルドツリーボア",
    "scientificName": "Corallus caninus",
    "englishName": "Emerald Tree Boa",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有鱗目ヘビ亜目　ボア科",
    "distribution": "南アメリカ大陸北東部",
    "habitat": "低地の降雨林",
    "size": "全長：1.5～2m",
    "food": "主に鳥類やネズミ",
    "ecology": {
      "habitat": "低地の降雨林",
      "distribution": "南アメリカ大陸北東部",
      "food": "主に鳥類やネズミ",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：1.5～2m",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/emerald-tree-boa/index.html",
    "summary": "エメラルドツリーボアは低地の降雨林を主なすみかとする爬虫類です。主な食べ物は主に鳥類やネズミです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: エメラルドツリーボア",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/emerald-tree-boa/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "emu",
    "japaneseName": "エミュー",
    "scientificName": "Dromaius novaehollandiae",
    "englishName": "Emu",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ヒクイドリ目　エミュー科",
    "distribution": "オーストラリア大陸",
    "habitat": "森林から草原、内陸から沿岸などさまざまな地域",
    "size": "全長：150～190cm\n体重：30～55kg",
    "food": "種子、果実、新芽、イネ科植物、昆虫",
    "ecology": {
      "habitat": "森林から草原、内陸から沿岸などさまざまな地域",
      "distribution": "オーストラリア大陸",
      "food": "種子、果実、新芽、イネ科植物、昆虫",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：150～190cm\n体重：30～55kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/emu/index.html",
    "summary": "エミューは森林から草原、内陸から沿岸などさまざまな地域を主なすみかとする鳥類です。主な食べ物は種子、果実、新芽、イネ科植物、昆虫です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: エミュー",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/emu/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "eurasian-collared-dove",
    "japaneseName": "シラコバト",
    "scientificName": "Streptopelia decaocto",
    "englishName": "Eurasian Collared-dove",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ハト目　ハト科",
    "distribution": "ユーラシア、日本では埼玉県、千葉県、栃木県、茨城県の一部地域",
    "habitat": "農耕地、住宅地",
    "size": "全長：30～33cm\n翼長：オス17.3～18cm、メス15.9～17.1cm\n尾長：11.8～14.6cm\n嘴峰長：1.5～1.7cm\nふしょ長：2.1～2.5cm\n体重：202～225g",
    "food": "野草、野菜、種子、果実",
    "ecology": {
      "habitat": "農耕地、住宅地",
      "distribution": "ユーラシア、日本では埼玉県、千葉県、栃木県、茨城県の一部地域",
      "food": "野草、野菜、種子、果実",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：30～33cm\n翼長：オス17.3～18cm、メス15.9～17.1cm\n尾長：11.8～14.6cm\n嘴峰長：1.5～1.7cm\nふしょ長：2.1～2.5cm\n体重：202～225g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-collared-dove/index.html",
    "summary": "シラコバトは農耕地、住宅地を主なすみかとする鳥類です。主な食べ物は野草、野菜、種子、果実です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シラコバト",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-collared-dove/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "eurasian-otter",
    "japaneseName": "ユーラシアカワウソ",
    "scientificName": "Lutra lutra",
    "englishName": "Eurasian Otter",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　イタチ科",
    "distribution": "ツンドラ以南のユーラシア大陸の大部分と北アフリカ",
    "habitat": "内陸の河川や湖、湿原および湾になった海辺",
    "size": "頭胴長：57～70cm\n尾長：35～40cm\n体高：約30cm\n体重：4.1～16kg",
    "food": "魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類",
    "ecology": {
      "habitat": "内陸の河川や湖、湿原および湾になった海辺",
      "distribution": "ツンドラ以南のユーラシア大陸の大部分と北アフリカ",
      "food": "魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：57～70cm\n尾長：35～40cm\n体高：約30cm\n体重：4.1～16kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-otter/index.html",
    "summary": "ユーラシアカワウソは内陸の河川や湖、湿原および湾になった海辺を主なすみかとする哺乳類です。主な食べ物は魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ユーラシアカワウソ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-otter/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "eurasian-oystercatcher",
    "japaneseName": "ミヤコドリ",
    "scientificName": "Haematopus ostralegus",
    "englishName": "Eurasian Oystercatcher",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　チドリ目　ミヤコドリ科",
    "distribution": "ヨーロッパ、アジア、アフリカ、オーストラリア、南北アメリカ（高緯度をのぞく）",
    "habitat": "内陸の湿地、海岸、淡水域、汽水域",
    "size": "全長：40～45cm\n体重：450～650g",
    "food": "二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）",
    "ecology": {
      "habitat": "内陸の湿地、海岸、淡水域、汽水域",
      "distribution": "ヨーロッパ、アジア、アフリカ、オーストラリア、南北アメリカ（高緯度をのぞく）",
      "food": "二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：40～45cm\n体重：450～650g",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：VU（危急）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-oystercatcher/index.html",
    "summary": "ミヤコドリは内陸の湿地、海岸、淡水域、汽水域を主なすみかとする鳥類です。主な食べ物は二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ミヤコドリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/eurasian-oystercatcher/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "european-glass-lizard",
    "japaneseName": "ヨーロッパヘビトカゲ",
    "scientificName": "Pseudopus apodus",
    "englishName": "European Glass Lizard",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有鱗目　トカゲ亜目　アシナシトカゲ科",
    "distribution": "中央ヨーロッパ～バルカン半島、トルコ、中央アジア（カザフスタン・トルクメニスタン）",
    "habitat": "乾燥した草原、低木地帯、農耕地周辺など",
    "size": "全長：90～135cm（最大150cm）\n体重：0.5～1.0kg",
    "food": "カタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性",
    "ecology": {
      "habitat": "乾燥した草原、低木地帯、農耕地周辺など",
      "distribution": "中央ヨーロッパ～バルカン半島、トルコ、中央アジア（カザフスタン・トルクメニスタン）",
      "food": "カタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：90～135cm（最大150cm）\n体重：0.5～1.0kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/european-glass-lizard/index.html",
    "summary": "ヨーロッパヘビトカゲは乾燥した草原、低木地帯、農耕地周辺などを主なすみかとする爬虫類です。主な食べ物はカタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ヨーロッパヘビトカゲ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/european-glass-lizard/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "ezo-sika-deer",
    "japaneseName": "ニホンジカ",
    "scientificName": "Cervus nippon yesoensis",
    "englishName": "Ezo Sika Deer",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　シカ科",
    "distribution": "日本（北海道）",
    "habitat": "森林",
    "size": "肩高：約1m\n頭胴長：オス90～190cm、メス90～150cm\n体重：オス50～150kg、メス25～80kg",
    "food": "イネ科草本、木の葉、カシ類のドングリなど",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（北海道）",
      "food": "イネ科草本、木の葉、カシ類のドングリなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "肩高：約1m\n頭胴長：オス90～190cm、メス90～150cm\n体重：オス50～150kg、メス25～80kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/ezo-sika-deer/index.html",
    "summary": "ニホンジカは森林を主なすみかとする哺乳類です。主な食べ物はイネ科草本、木の葉、カシ類のドングリなどです。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンジカ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/ezo-sika-deer/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "false-gharial",
    "japaneseName": "マレーガビアル",
    "scientificName": "Tomistoma schlegelii",
    "englishName": "False Gharial",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　ワニ目　クロコダイル科",
    "distribution": "インドネシア、マレーシア",
    "habitat": "低地の河川や湖沼、湿原などの淡水域",
    "size": "全長：オス3.5～5m、メス3～4m\n体重：オス190～210kg、メス85～95kg",
    "food": "主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類など",
    "ecology": {
      "habitat": "低地の河川や湖沼、湿原などの淡水域",
      "distribution": "インドネシア、マレーシア",
      "food": "主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス3.5～5m、メス3～4m\n体重：オス190～210kg、メス85～95kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/false-gharial/index.html",
    "summary": "マレーガビアルは低地の河川や湖沼、湿原などの淡水域を主なすみかとする爬虫類です。主な食べ物は主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類などです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: マレーガビアル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/false-gharial/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "galapagos-tortoise",
    "japaneseName": "ガラパゴスゾウガメ",
    "scientificName": "Geochelone sp.",
    "englishName": "Galapagos Tortoise",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　カメ目　潜頸亜目　リクガメ科",
    "distribution": "ガラパゴス諸島",
    "habitat": "火山のふもとの暖かく乾燥した場所",
    "size": "甲らの長さ：1〜1.3ｍ\n体重：最大で270kg",
    "food": "ウチワサボテンや草木などの植物",
    "ecology": {
      "habitat": "火山のふもとの暖かく乾燥した場所",
      "distribution": "ガラパゴス諸島",
      "food": "ウチワサボテンや草木などの植物",
      "behavior": "",
      "lifeHistory": "",
      "size": "甲らの長さ：1〜1.3ｍ\n体重：最大で270kg",
      "conservation": "種が特定できていないので不明"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "種が特定できていないので不明"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/galapagos-tortoise/index.html",
    "summary": "ガラパゴスゾウガメは火山のふもとの暖かく乾燥した場所を主なすみかとする爬虫類です。主な食べ物はウチワサボテンや草木などの植物です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ガラパゴスゾウガメ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/galapagos-tortoise/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "giant-panda",
    "japaneseName": "ジャイアントパンダ",
    "scientificName": "Ailuropoda melanoleuca",
    "englishName": "Giant Panda",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　クマ科",
    "distribution": "中国南西部の四川省、陝西、甘粛省の一部の高山峡谷地帯",
    "habitat": "主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林",
    "size": "頭胴長：約150cm\n尾長：10～15cm\n体高：約90cm\n体重：オス100～120kg、メス90～100kg",
    "food": "タケの葉や稈（かん：茎のような部分）、タケノコ",
    "ecology": {
      "habitat": "主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林",
      "distribution": "中国南西部の四川省、陝西、甘粛省の一部の高山峡谷地帯",
      "food": "タケの葉や稈（かん：茎のような部分）、タケノコ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：約150cm\n尾長：10～15cm\n体高：約90cm\n体重：オス100～120kg、メス90～100kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・パンダのもり",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/panda-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/giant-panda/index.html",
    "summary": "ジャイアントパンダは主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林を主なすみかとする哺乳類です。主な食べ物はタケの葉や稈（かん：茎のような部分）、タケノコです。パンダのもりで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ジャイアントパンダ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/giant-panda/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "gila-monster",
    "japaneseName": "アメリカドクトカゲ",
    "scientificName": "Heloderma suspectum",
    "englishName": "Gila Monster",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有鱗目トカゲ亜目　ドクトカゲ科",
    "distribution": "アメリカ南西部（アリゾナ・ネバダ南部・ユタ南部）、メキシコ北部の乾燥地帯",
    "habitat": "砂漠、低木砂漠、岩場、乾燥した草原など",
    "size": "全長：50～60cm\n体重：0.7～1.3kg",
    "food": "小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多足類、各種の死体など",
    "ecology": {
      "habitat": "砂漠、低木砂漠、岩場、乾燥した草原など",
      "distribution": "アメリカ南西部（アリゾナ・ネバダ南部・ユタ南部）、メキシコ北部の乾燥地帯",
      "food": "小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多足類、各種の死体など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：50～60cm\n体重：0.7～1.3kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/gila-monster/index.html",
    "summary": "アメリカドクトカゲは砂漠、低木砂漠、岩場、乾燥した草原などを主なすみかとする爬虫類です。主な食べ物は小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多…です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アメリカドクトカゲ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/gila-monster/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "giraffe",
    "japaneseName": "キリン",
    "scientificName": "Giraffa camelopardalis",
    "englishName": "Giraffe",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　キリン科",
    "distribution": "サハラ砂漠以南のアフリカ",
    "habitat": "木のまばらに生えた草原",
    "size": "体高：オス5.3m、メス4.3m\n体重：オス1,200kg、メス830kg",
    "food": "木の葉",
    "ecology": {
      "habitat": "木のまばらに生えた草原",
      "distribution": "サハラ砂漠以南のアフリカ",
      "food": "木の葉",
      "behavior": "",
      "lifeHistory": "",
      "size": "体高：オス5.3m、メス4.3m\n体重：オス1,200kg、メス830kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アフリカの動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/animals-of-africa/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/giraffe/index.html",
    "summary": "キリンは木のまばらに生えた草原を主なすみかとする哺乳類です。主な食べ物は木の葉です。アフリカの動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: キリン",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/giraffe/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "goat",
    "japaneseName": "ヤギ",
    "scientificName": "Capra hircus",
    "englishName": "Goat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　ウシ科",
    "distribution": "世界中の気候が温暖な地域",
    "habitat": "-",
    "size": "体高：40～100cm\n体重：オス12.5～125kg 、メス10～100kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "世界中の気候が温暖な地域",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "体高：40～100cm\n体重：オス12.5～125kg 、メス10～100kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/goat/index.html",
    "summary": "ヤギは-を主なすみかとする哺乳類です。主な食べ物は草です。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ヤギ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/goat/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "golden-pheasant",
    "japaneseName": "キンケイ",
    "scientificName": "Chrysolophus pictus",
    "englishName": "Golden Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "中国（四川省、甘粛省、陝西省、湖北省）",
    "habitat": "低木や竹の茂みが密生する山岳地帯や谷間",
    "size": "全長：オス100～115cm、メス61～70cm\n尾長：オス63～79cm、メス34～37.5cm\n翼開長：65～75cm\n体重：オス900～1400g、メス550～700g",
    "food": "昆虫や木の芽、種子など",
    "ecology": {
      "habitat": "低木や竹の茂みが密生する山岳地帯や谷間",
      "distribution": "中国（四川省、甘粛省、陝西省、湖北省）",
      "food": "昆虫や木の芽、種子など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス100～115cm、メス61～70cm\n尾長：オス63～79cm、メス34～37.5cm\n翼開長：65～75cm\n体重：オス900～1400g、メス550～700g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・パンダのもり",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/panda-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/golden-pheasant/index.html",
    "summary": "キンケイは低木や竹の茂みが密生する山岳地帯や谷間を主なすみかとする鳥類です。主な食べ物は昆虫や木の芽、種子などです。パンダのもりで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: キンケイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/golden-pheasant/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "greater-slow-loris",
    "japaneseName": "スンダスローロリス",
    "scientificName": "Nycticebus coucang",
    "englishName": "Greater Slow Loris",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　ロリス科",
    "distribution": "東南アジア（マレーシア、スマトラ）",
    "habitat": "森林",
    "size": "頭胴長：20～40cm\n体重：400～600g",
    "food": "果実や昆虫、小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "東南アジア（マレーシア、スマトラ）",
      "food": "果実や昆虫、小動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：20～40cm\n体重：400～600g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・夜の森・バク",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/nocturnal-house-tapir/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/greater-slow-loris/index.html",
    "summary": "スンダスローロリスは森林を主なすみかとする哺乳類です。主な食べ物は果実や昆虫、小動物です。夜の森・バクで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: スンダスローロリス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/greater-slow-loris/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "harbor-seal",
    "japaneseName": "ゼニガタアザラシ",
    "scientificName": "Phoca vitulina stejnegeri",
    "englishName": "Harbor Seal",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　アザラシ科",
    "distribution": "北太平洋から北大西洋",
    "habitat": "海岸、岩礁、淡水、海洋",
    "size": "頭胴長：オス１60～170cm、メス150～156cm\n体重：オス110～120kg、メス80～90g",
    "food": "魚類、エビなどの甲殻類",
    "ecology": {
      "habitat": "海岸、岩礁、淡水、海洋",
      "distribution": "北太平洋から北大西洋",
      "food": "魚類、エビなどの甲殻類",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：オス１60～170cm、メス150～156cm\n体重：オス110～120kg、メス80～90g",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ホッキョクグマとアザラシの海",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/polar-bear-and-seal-oceans/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/harbor-seal/index.html",
    "summary": "ゼニガタアザラシは海岸、岩礁、淡水、海洋を主なすみかとする哺乳類です。主な食べ物は魚類、エビなどの甲殻類です。ホッキョクグマとアザラシの海で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ゼニガタアザラシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/harbor-seal/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "harvest-mouse",
    "japaneseName": "カヤネズミ",
    "scientificName": "Micromys minutus",
    "englishName": "Harvest Mouse",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　げっ歯目　ネズミ科",
    "distribution": "ヨーロッパ、ロシア、カザフスタン、中国、日本にかけて",
    "habitat": "森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷",
    "size": "頭胴長：54〜79mm\n尾長：47〜91mm\n体重：6〜14g",
    "food": "イネ科植物の種子や草の実、昆虫など",
    "ecology": {
      "habitat": "森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷",
      "distribution": "ヨーロッパ、ロシア、カザフスタン、中国、日本にかけて",
      "food": "イネ科植物の種子や草の実、昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：54〜79mm\n尾長：47〜91mm\n体重：6〜14g",
      "conservation": "IUCN：LC（低懸念） 東京都：VU（危急）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/harvest-mouse/index.html",
    "summary": "カヤネズミは森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷を主なすみかとする哺乳類です。主な食べ物はイネ科植物の種子や草の実、昆虫などです。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: カヤネズミ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/harvest-mouse/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "hippopotamus",
    "japaneseName": "カバ",
    "scientificName": "Hippopotamus amphibius",
    "englishName": "Hippopotamus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　カバ科",
    "distribution": "アフリカのサハラ砂漠以南",
    "habitat": "草原、ミオンボ森林地帯の川や湖などの水辺",
    "size": "頭胴長：209～505cm\n尾長：4～56cm\n肩高：150～165cm\n体重：1,000～4,500kg",
    "food": "草",
    "ecology": {
      "habitat": "草原、ミオンボ森林地帯の川や湖などの水辺",
      "distribution": "アフリカのサハラ砂漠以南",
      "food": "草",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：209～505cm\n尾長：4～56cm\n肩高：150～165cm\n体重：1,000～4,500kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アフリカの動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/animals-of-africa/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/hippopotamus/index.html",
    "summary": "カバは草原、ミオンボ森林地帯の川や湖などの水辺を主なすみかとする哺乳類です。主な食べ物は草です。アフリカの動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: カバ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/hippopotamus/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "hokkaido-brown-bear",
    "japaneseName": "ヒグマ",
    "scientificName": "Ursus arctos yesoensis",
    "englishName": "Hokkaido Brown Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　クマ科",
    "distribution": "日本(北海道）",
    "habitat": "山地、丘陵地の森林地帯とその間の天然草本地帯",
    "size": "頭胴長：1.3～2m\n体重：オス150～400kg、メス100～200kg",
    "food": "雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなど",
    "ecology": {
      "habitat": "山地、丘陵地の森林地帯とその間の天然草本地帯",
      "distribution": "日本(北海道）",
      "food": "雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：1.3～2m\n体重：オス150～400kg、メス100～200kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・クマたちの丘",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/bear-hill/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/hokkaido-brown-bear/index.html",
    "summary": "ヒグマは山地、丘陵地の森林地帯とその間の天然草本地帯を主なすみかとする哺乳類です。主な食べ物は雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなどです。クマたちの丘で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ヒグマ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/hokkaido-brown-bear/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "inca-tern",
    "japaneseName": "インカアジサシ",
    "scientificName": "Larosterna inca",
    "englishName": "Inca Tern",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　チドリ目　カモメ科",
    "distribution": "エクアドル～チリにかけての太平洋沿岸",
    "habitat": "磯や砂浜",
    "size": "全長：39〜42cm\n体重：175～200g",
    "food": "小魚やプランクトン",
    "ecology": {
      "habitat": "磯や砂浜",
      "distribution": "エクアドル～チリにかけての太平洋沿岸",
      "food": "小魚やプランクトン",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：39〜42cm\n体重：175～200g",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/inca-tern/index.html",
    "summary": "インカアジサシは磯や砂浜を主なすみかとする鳥類です。主な食べ物は小魚やプランクトンです。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: インカアジサシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/inca-tern/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-black-bear",
    "japaneseName": "ツキノワグマ",
    "scientificName": "Ursus thibetanus japonicus",
    "englishName": "Japanese Black Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱\t食肉目\tクマ科",
    "distribution": "日本（本州、四国）",
    "habitat": "山麓から標高3000mの高山帯まで多様な森林帯",
    "size": "頭胴長:1.2～1.8cm 尾長：7～11cm 体重：オス110～150kg、メス65〜90kg",
    "food": "雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よりも植物食",
    "ecology": {
      "habitat": "山麓から標高3000mの高山帯まで多様な森林帯",
      "distribution": "日本（本州、四国）",
      "food": "雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よりも植物食",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長:1.2～1.8cm 尾長：7～11cm 体重：オス110～150kg、メス65〜90kg",
      "conservation": "IUCN：VU（危急） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・クマたちの丘",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/bear-hill/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-black-bear/index.html",
    "summary": "ツキノワグマは山麓から標高3000mの高山帯まで多様な森林帯を主なすみかとする哺乳類です。主な食べ物は雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よ…です。クマたちの丘で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ツキノワグマ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-black-bear/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-giant-salamander",
    "japaneseName": "オオサンショウウオ",
    "scientificName": "Andrias japonicus",
    "englishName": "Japanese Giant Salamander",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　有尾目　オオサンショウウオ科",
    "distribution": "日本（岐阜県以西の本州、四国と九州の一部）",
    "habitat": "山地の川",
    "size": "全長：50～100cm、最大150cm\n体重：最大で約35kg",
    "food": "肉食性で、昆虫や魚など",
    "ecology": {
      "habitat": "山地の川",
      "distribution": "日本（岐阜県以西の本州、四国と九州の一部）",
      "food": "肉食性で、昆虫や魚など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：50～100cm、最大150cm\n体重：最大で約35kg",
      "conservation": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-giant-salamander/index.html",
    "summary": "オオサンショウウオは山地の川を主なすみかとする両生類です。主な食べ物は肉食性で、昆虫や魚などです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オオサンショウウオ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-giant-salamander/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-macaque",
    "japaneseName": "ニホンザル",
    "scientificName": "Macaca fuscata fuscata",
    "englishName": "Japanese Macaque",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　オナガザル科",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "森林",
    "size": "頭胴長：オス50～60cm、メス48～55cm\n体重：オス10～18kg、メス8～16kg\n尾長：6～13cm",
    "food": "主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花、キノコ類などや、木本の成熟葉、草本の茎、葉、花、種子を食べ、冬季などには木本の樹皮",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（本州、四国、九州）",
      "food": "主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花、キノコ類などや、木本の成熟葉、草本の茎、葉、花、種子を食べ、冬季などには木本の樹皮",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：オス50～60cm、メス48～55cm\n体重：オス10～18kg、メス8～16kg\n尾長：6～13cm",
      "conservation": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-macaque/index.html",
    "summary": "ニホンザルは森林を主なすみかとする哺乳類です。主な食べ物は主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花…です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-macaque/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-newt",
    "japaneseName": "アカハライモリ",
    "scientificName": "Cynops pyrrhogaster",
    "englishName": "Japanese Newt",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　有尾目　イモリ科",
    "distribution": "日本（北海道、沖縄、対馬、小笠原諸島を除く）の田んぼや池、小川など",
    "habitat": "幼生：水中\n幼体：水辺に近い森や林\n成体：おもに水中",
    "size": "全長：オス7〜11.5cm、メス8〜14cm\n体重：3〜12ｇ",
    "food": "肉食性で、オタマジャクシや水生昆虫を丸呑みにします。",
    "ecology": {
      "habitat": "幼生：水中\n幼体：水辺に近い森や林\n成体：おもに水中",
      "distribution": "日本（北海道、沖縄、対馬、小笠原諸島を除く）の田んぼや池、小川など",
      "food": "肉食性で、オタマジャクシや水生昆虫を丸呑みにします。",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス7〜11.5cm、メス8〜14cm\n体重：3〜12ｇ",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-newt/index.html",
    "summary": "アカハライモリは幼生：水中 幼体：水辺に近い森や林 成体：おもに水中を主なすみかとする両生類です。主な食べ物は肉食性で、オタマジャクシや水生昆虫を丸呑みにします。です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アカハライモリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-newt/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-pond-turtle",
    "japaneseName": "ニホンイシガメ",
    "scientificName": "Mauremys japonica",
    "englishName": "Japanese Pond Turtle",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　カメ目　イシガメ科",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "山間部や丘陵地の川、湖、沼など",
    "size": "甲らの長さ：8〜21cm",
    "food": "雑食性で、植物のほか、昆虫やミミズなど",
    "ecology": {
      "habitat": "山間部や丘陵地の川、湖、沼など",
      "distribution": "日本（本州、四国、九州）",
      "food": "雑食性で、植物のほか、昆虫やミミズなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "甲らの長さ：8〜21cm",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：VU（絶滅危惧Ⅱ類） 東京都：CR（絶滅危惧ⅠA類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：VU（絶滅危惧Ⅱ類） 東京都：CR（絶滅危惧ⅠA類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-pond-turtle/index.html",
    "summary": "ニホンイシガメは山間部や丘陵地の川、湖、沼などを主なすみかとする爬虫類です。主な食べ物は雑食性で、植物のほか、昆虫やミミズなどです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンイシガメ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-pond-turtle/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-ratsnake",
    "japaneseName": "アオダイショウ",
    "scientificName": "Elaphe climacophora",
    "englishName": "Japanese Ratsnake",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有隣目　ナミヘビ科",
    "distribution": "北海道、本州、四国、九州および国後島、伊豆諸島、対馬、薩南諸島",
    "habitat": "平地から低山地の林や耕地、人家やその周辺など",
    "size": "全長：1～2.5m、最大3ｍほど",
    "food": "鳥類やその卵、ネズミなどの小型哺乳類",
    "ecology": {
      "habitat": "平地から低山地の林や耕地、人家やその周辺など",
      "distribution": "北海道、本州、四国、九州および国後島、伊豆諸島、対馬、薩南諸島",
      "food": "鳥類やその卵、ネズミなどの小型哺乳類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：1～2.5m、最大3ｍほど",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-ratsnake/index.html",
    "summary": "アオダイショウは平地から低山地の林や耕地、人家やその周辺などを主なすみかとする爬虫類です。主な食べ物は鳥類やその卵、ネズミなどの小型哺乳類です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アオダイショウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-ratsnake/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-scops-owl",
    "japaneseName": "オオコノハズク",
    "scientificName": "Otus semitorques",
    "englishName": "Japanese Scops-owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　フクロウ目　フクロウ科",
    "distribution": "日本、東アジア",
    "habitat": "森林",
    "size": "全長：25cm",
    "food": "ネズミや鳥、トカゲ、昆虫などの小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本、東アジア",
      "food": "ネズミや鳥、トカゲ、昆虫などの小動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：25cm",
      "conservation": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-scops-owl/index.html",
    "summary": "オオコノハズクは森林を主なすみかとする鳥類です。主な食べ物はネズミや鳥、トカゲ、昆虫などの小動物です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オオコノハズク",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-scops-owl/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-serow",
    "japaneseName": "ニホンカモシカ",
    "scientificName": "Capricornis crispus",
    "englishName": "Capricornis crispus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　ウシ科",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "山地の森林",
    "size": "体長：1〜1.2m",
    "food": "木の葉や皮、芽、枝や草",
    "ecology": {
      "habitat": "山地の森林",
      "distribution": "日本（本州、四国、九州）",
      "food": "木の葉や皮、芽、枝や草",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：1〜1.2m",
      "conservation": "LC（低懸念） LP（絶滅のおそれのある 地域個体群） VU（危急）"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "LC（低懸念） LP（絶滅のおそれのある 地域個体群） VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-serow/index.html",
    "summary": "ニホンカモシカは山地の森林を主なすみかとする哺乳類です。主な食べ物は木の葉や皮、芽、枝や草です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンカモシカ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-serow/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-squirrel",
    "japaneseName": "ニホンリス",
    "scientificName": "Sciurus lis",
    "englishName": "Japanese Squirrel",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　げっ歯目　リス科",
    "distribution": "日本（本州、四国）",
    "habitat": "森林",
    "size": "体長：約20cm\n尾長：約15cm",
    "food": "クルミなどの堅果や種子、果実、キノコ、昆虫などの小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（本州、四国）",
      "food": "クルミなどの堅果や種子、果実、キノコ、昆虫などの小動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：約20cm\n尾長：約15cm",
      "conservation": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：○（ランク外）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：○（ランク外）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-squirrel/index.html",
    "summary": "ニホンリスは森林を主なすみかとする哺乳類です。主な食べ物はクルミなどの堅果や種子、果実、キノコ、昆虫などの小動物です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンリス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-squirrel/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-tree-frog",
    "japaneseName": "ニホンアマガエル",
    "scientificName": "Dryophytes japonica",
    "englishName": "Japanese Tree Frog",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　無尾目　アマガエル科",
    "distribution": "バイカル湖～沿海州、サハリン、大陸中国北部、朝鮮半島、済州島、日本列島（北海道、本州、四国、九州、国後島、佐渡島、隠岐、壱岐、対馬、大隅諸島など）",
    "habitat": "潅木や草本などの上",
    "size": "全長：オス2.2〜3.9cm 、メス2.6〜4.5cm",
    "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
    "ecology": {
      "habitat": "潅木や草本などの上",
      "distribution": "バイカル湖～沿海州、サハリン、大陸中国北部、朝鮮半島、済州島、日本列島（北海道、本州、四国、九州、国後島、佐渡島、隠岐、壱岐、対馬、大隅諸島など）",
      "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス2.2〜3.9cm 、メス2.6〜4.5cm",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-tree-frog/index.html",
    "summary": "ニホンアマガエルは潅木や草本などの上を主なすみかとする両生類です。主な食べ物は幼生：藻類、デトリタス、動物の死骸など雑食 変態後：クモ、昆虫類など…です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンアマガエル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-tree-frog/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "japanese-wood-pigeon",
    "japaneseName": "カラスバト",
    "scientificName": "Columba janthina janthina",
    "englishName": "Japanese Wood Pigeon",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ハト目　ハト科",
    "distribution": "日本（本州中部以南）、韓国（南部の島嶼部）、中国（山東省）",
    "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
    "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
    "food": "植物の種子、芽、果実",
    "ecology": {
      "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
      "distribution": "日本（本州中部以南）、韓国（南部の島嶼部）、中国（山東省）",
      "food": "植物の種子、芽、果実",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-wood-pigeon/index.html",
    "summary": "カラスバトは島嶼の密生した亜熱帯、熱帯の常緑広葉樹林を主なすみかとする鳥類です。主な食べ物は植物の種子、芽、果実です。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: カラスバト",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/japanese-wood-pigeon/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "lady-amhersts-pheasant",
    "japaneseName": "ギンケイ",
    "scientificName": "Chrysolophus amherstiae",
    "englishName": "Lady Amherst's Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "中国（雲南省、四川省北部）",
    "habitat": "丘陵や竹林、低木地、藪　標高2100～3600mの間に分布する",
    "size": "全長：オス130～173cm、メス66～68cm\n尾長：オス83～115cm、メス28～37.cm\n翼開長：70～85cm\n体重：オス675～850g、メス624～804g",
    "food": "昆虫や木の芽、種子など",
    "ecology": {
      "habitat": "丘陵や竹林、低木地、藪　標高2100～3600mの間に分布する",
      "distribution": "中国（雲南省、四川省北部）",
      "food": "昆虫や木の芽、種子など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス130～173cm、メス66～68cm\n尾長：オス83～115cm、メス28～37.cm\n翼開長：70～85cm\n体重：オス675～850g、メス624～804g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・パンダのもり",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/panda-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/lady-amhersts-pheasant/index.html",
    "summary": "ギンケイは丘陵や竹林、低木地、藪 標高2100～3600mの間に分布するを主なすみかとする鳥類です。主な食べ物は昆虫や木の芽、種子などです。パンダのもりで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ギンケイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/lady-amhersts-pheasant/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "leschenaults-rousette",
    "japaneseName": "デマレルーセットオオコウモリ",
    "scientificName": "Rousettus leschenaultii",
    "englishName": "Leschenault's Rousette",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　翼手目　オオコウモリ科",
    "distribution": "南～東南アジア（インド、パキスタン、ネパール、スリランカ、中国南部、ミャンマー、タイ・ラオス・カンボジア・ベトナム、インドネシアなど)",
    "habitat": "熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざま",
    "size": "頭胴長：約9.5～12cm\n尾長：1.0～1.8cm\n前腕長：7.5～8.6cm\n体重：45～106ｇ",
    "food": "果実、蜜、花",
    "ecology": {
      "habitat": "熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざま",
      "distribution": "南～東南アジア（インド、パキスタン、ネパール、スリランカ、中国南部、ミャンマー、タイ・ラオス・カンボジア・ベトナム、インドネシアなど)",
      "food": "果実、蜜、花",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：約9.5～12cm\n尾長：1.0～1.8cm\n前腕長：7.5～8.6cm\n体重：45～106ｇ",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・夜の森・バク",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/nocturnal-house-tapir/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/leschenaults-rousette/index.html",
    "summary": "デマレルーセットオオコウモリは熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざまを主なすみかとする哺乳類です。主な食べ物は果実、蜜、花です。夜の森・バクで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: デマレルーセットオオコウモリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/leschenaults-rousette/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "lesser-bushbaby",
    "japaneseName": "ショウガラゴ",
    "scientificName": "Galago senegalensis",
    "englishName": "Lesser Bushbaby",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　ガラゴ科",
    "distribution": "セネガルから南スーダン、エチオピア、ケニア、タンザニア",
    "habitat": "乾燥林、川辺林、木の生えたサバンナ",
    "size": "頭胴長：16cm\n尾長：23cm\n体重：250g",
    "food": "小型の動物、アカシアのゴムや樹脂、果実、蜜",
    "ecology": {
      "habitat": "乾燥林、川辺林、木の生えたサバンナ",
      "distribution": "セネガルから南スーダン、エチオピア、ケニア、タンザニア",
      "food": "小型の動物、アカシアのゴムや樹脂、果実、蜜",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：16cm\n尾長：23cm\n体重：250g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/lesser-bushbaby/index.html",
    "summary": "ショウガラゴは乾燥林、川辺林、木の生えたサバンナを主なすみかとする哺乳類です。主な食べ物は小型の動物、アカシアのゴムや樹脂、果実、蜜です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ショウガラゴ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/lesser-bushbaby/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "lesser-slow-loris",
    "japaneseName": "レッサースローロリス",
    "scientificName": "Nycticebus coucang",
    "englishName": "Lesser Slow Loris",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　ロリス科",
    "distribution": "ベトナムからラオス",
    "habitat": "森林",
    "size": "頭胴長：約20cm\n体重：約200g",
    "food": "果実や昆虫、小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "ベトナムからラオス",
      "food": "果実や昆虫、小動物",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：約20cm\n体重：約200g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/lesser-slow-loris/index.html",
    "summary": "レッサースローロリスは森林を主なすみかとする哺乳類です。主な食べ物は果実や昆虫、小動物です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: レッサースローロリス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/lesser-slow-loris/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "lidths-jay",
    "japaneseName": "ルリカケス",
    "scientificName": "Garrulus lidthi",
    "englishName": "Lidth's Jay",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　スズメ目　カラス科",
    "distribution": "鹿児島県奄美諸島の奄美大島、加計呂麻島、請島、枝手久島",
    "habitat": "照葉樹林帯の二次林（農耕地や海岸などで見られることもある）",
    "size": "全長：約38cm\n体重：約170～200g",
    "food": "雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類など",
    "ecology": {
      "habitat": "照葉樹林帯の二次林（農耕地や海岸などで見られることもある）",
      "distribution": "鹿児島県奄美諸島の奄美大島、加計呂麻島、請島、枝手久島",
      "food": "雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：約38cm\n体重：約170～200g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/lidths-jay/index.html",
    "summary": "ルリカケスは照葉樹林帯の二次林（農耕地や海岸などで見られることもある）を主なすみかとする鳥類です。主な食べ物は雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類などです。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ルリカケス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/lidths-jay/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "miyako-grass-lizard",
    "japaneseName": "ミヤコカナヘビ",
    "scientificName": "Takydromus toyamai",
    "englishName": "Miyako Grass Lizard",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　有鱗目　トカゲ亜目　カナヘビ科",
    "distribution": "日本（宮古諸島の宮古島、伊良部島、下地島）",
    "habitat": "平地から山地。主に藪や草むら、耕作地",
    "size": "全長：16～22cm\n頭胴長：4.5～6cm\n尾長：11.5～16cm",
    "food": "昆虫やクモ",
    "ecology": {
      "habitat": "平地から山地。主に藪や草むら、耕作地",
      "distribution": "日本（宮古諸島の宮古島、伊良部島、下地島）",
      "food": "昆虫やクモ",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：16～22cm\n頭胴長：4.5～6cm\n尾長：11.5～16cm",
      "conservation": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/miyako-grass-lizard/index.html",
    "summary": "ミヤコカナヘビは平地から山地。主に藪や草むら、耕作地を主なすみかとする爬虫類です。主な食べ物は昆虫やクモです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ミヤコカナヘビ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/miyako-grass-lizard/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "mountain-hawk-eagle",
    "japaneseName": "クマタカ",
    "scientificName": "Nisaetus nipalensis orientalis",
    "englishName": "Mountain Hawk-eagle",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　タカ目　タカ科",
    "distribution": "日本、中国南部、インド南部、ネパール、インドシナ半島",
    "habitat": "山岳森林",
    "size": "全長：67～86cm\n翼開長：130～165cm\n体重：1.8～3.5kg",
    "food": "小・中型哺乳類、鳥類",
    "ecology": {
      "habitat": "山岳森林",
      "distribution": "日本、中国南部、インド南部、ネパール、インドシナ半島",
      "food": "小・中型哺乳類、鳥類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：67～86cm\n翼開長：130～165cm\n体重：1.8～3.5kg",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/mountain-hawk-eagle/index.html",
    "summary": "クマタカは山岳森林を主なすみかとする鳥類です。主な食べ物は小・中型哺乳類、鳥類です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クマタカ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/mountain-hawk-eagle/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "naked-mole-rat",
    "japaneseName": "ハダカデバネズミ",
    "scientificName": "Heterocephalus glaber",
    "englishName": "Naked Mole-rat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　げっ歯目　デバネズミ科",
    "distribution": "ソマリア、ケニア、エチオピア",
    "habitat": "乾燥した地域の土壌の地下",
    "size": "頭胴長：90〜120mm\n体重：30〜60g",
    "food": "根や地下植物",
    "ecology": {
      "habitat": "乾燥した地域の土壌の地下",
      "distribution": "ソマリア、ケニア、エチオピア",
      "food": "根や地下植物",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：90〜120mm\n体重：30〜60g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/naked-mole-rat/index.html",
    "summary": "ハダカデバネズミは乾燥した地域の土壌の地下を主なすみかとする哺乳類です。主な食べ物は根や地下植物です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ハダカデバネズミ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/naked-mole-rat/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "northern-bald-ibis",
    "japaneseName": "ホオアカトキ",
    "scientificName": "Geronticus eremita",
    "englishName": "Northern Bald Ibis",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ペリカン目　トキ科",
    "distribution": "モロッコ、イエメン、シリア・アラブ共和国、トルコ",
    "habitat": "乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は山岳草原、刈り取り後の畑、草丈が短い草地、岩の多い半乾燥地、高原低地の湿潤地も利用",
    "size": "体重：1,100～1,400g",
    "food": "昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ、小型齧歯類、小型鳥類、ベリー類、新芽、アオミドロ、水生植物の根茎など",
    "ecology": {
      "habitat": "乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は山岳草原、刈り取り後の畑、草丈が短い草地、岩の多い半乾燥地、高原低地の湿潤地も利用",
      "distribution": "モロッコ、イエメン、シリア・アラブ共和国、トルコ",
      "food": "昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ、小型齧歯類、小型鳥類、ベリー類、新芽、アオミドロ、水生植物の根茎など",
      "behavior": "",
      "lifeHistory": "",
      "size": "体重：1,100～1,400g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/northern-bald-ibis/index.html",
    "summary": "ホオアカトキは乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は…を主なすみかとする鳥類です。主な食べ物は昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ…です。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ホオアカトキ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/northern-bald-ibis/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "oriental-small-clawed-otter",
    "japaneseName": "コツメカワウソ",
    "scientificName": "Aonyx cinereus",
    "englishName": "Oriental Small-clawed Otter",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　イタチ科",
    "distribution": "中国南部、東南アジア、インド",
    "habitat": "熱帯林に流れる河川や湖沼、湿地などの水辺",
    "size": "体長：41～64cm\n尾長：25～35cm\n体重：オス約3.5kg、メス約3kg",
    "food": "カニ、エビ、貝、魚、カエル",
    "ecology": {
      "habitat": "熱帯林に流れる河川や湖沼、湿地などの水辺",
      "distribution": "中国南部、東南アジア、インド",
      "food": "カニ、エビ、貝、魚、カエル",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：41～64cm\n尾長：25～35cm\n体重：オス約3.5kg、メス約3kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・クマたちの丘",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/bear-hill/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/oriental-small-clawed-otter/index.html",
    "summary": "コツメカワウソは熱帯林に流れる河川や湖沼、湿地などの水辺を主なすみかとする哺乳類です。主な食べ物はカニ、エビ、貝、魚、カエルです。クマたちの丘で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コツメカワウソ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/oriental-small-clawed-otter/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "oriental-white-stork",
    "japaneseName": "ニホンコウノトリ",
    "scientificName": "Ciconia boyciana",
    "englishName": "Oriental White Stork",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　コウノトリ目　コウノトリ科",
    "distribution": "日本、中国東北部、アムール川・ウスリー川流域、朝鮮半島",
    "habitat": "樹木が点在する湿地、草原、川岸、水田",
    "size": "全長：100～120cm\n翼開長：180～200cm\n体重：4～5kg",
    "food": "魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類",
    "ecology": {
      "habitat": "樹木が点在する湿地、草原、川岸、水田",
      "distribution": "日本、中国東北部、アムール川・ウスリー川流域、朝鮮半島",
      "food": "魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：100～120cm\n翼開長：180～200cm\n体重：4～5kg",
      "conservation": "IUCN：EN（危機） 日本：CR（絶滅危惧ⅠA類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：CR（絶滅危惧ⅠA類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・西園の鳥たち",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/birds-of-west-garden/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/oriental-white-stork/index.html",
    "summary": "ニホンコウノトリは樹木が点在する湿地、草原、川岸、水田を主なすみかとする鳥類です。主な食べ物は魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類です。西園の鳥たちで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニホンコウノトリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/oriental-white-stork/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "palawan-peacock-pheasant",
    "japaneseName": "パラワンコクジャク",
    "scientificName": "Polyplectron napoleonis",
    "englishName": "Palawan Peacock Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "フィリピンのパラワン島",
    "habitat": "標高600ｍ以下の原生林",
    "size": "全長：オス約50cm、メス約40cm",
    "food": "果実・種子・昆虫など",
    "ecology": {
      "habitat": "標高600ｍ以下の原生林",
      "distribution": "フィリピンのパラワン島",
      "food": "果実・種子・昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス約50cm、メス約40cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/palawan-peacock-pheasant/index.html",
    "summary": "パラワンコクジャクは標高600ｍ以下の原生林を主なすみかとする鳥類です。主な食べ物は果実・種子・昆虫などです。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: パラワンコクジャク",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/palawan-peacock-pheasant/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "pallas-cat",
    "japaneseName": "マヌルネコ",
    "scientificName": "Otocolobus manul",
    "englishName": "Pallas' Cat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　ネコ科",
    "distribution": "アジア大陸（アフガニスタン、ブータン、中国、インド、イラン、イスラム共和国、カザフスタン、キルギス、モンゴル、ネパール、パキスタン、ロシア連邦、トルクメニスタン）",
    "habitat": "低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他",
    "size": "頭胴長：46～65cm\n尾長：21～31cm\n体重：2～5kg",
    "food": "ナキウサギや小型哺乳類、小鳥、爬虫類、昆虫など",
    "ecology": {
      "habitat": "低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他",
      "distribution": "アジア大陸（アフガニスタン、ブータン、中国、インド、イラン、イスラム共和国、カザフスタン、キルギス、モンゴル、ネパール、パキスタン、ロシア連邦、トルクメニスタン）",
      "food": "ナキウサギや小型哺乳類、小鳥、爬虫類、昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：46～65cm\n尾長：21～31cm\n体重：2～5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/pallas-cat/index.html",
    "summary": "マヌルネコは低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他を主なすみかとする哺乳類です。主な食べ物はナキウサギや小型哺乳類、小鳥、爬虫類、昆虫などです。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: マヌルネコ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/pallas-cat/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "polar-bear",
    "japaneseName": "ホッキョクグマ",
    "scientificName": "Ursus maritimus",
    "englishName": "Polar Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　クマ科",
    "distribution": "カナダ、デンマーク、ノルウェー、ロシア連邦、アメリカ、アイスランド",
    "habitat": "北極周囲の氷で覆われた水域の上",
    "size": "頭胴長：2.0～2.6m\n体高：160cmまで\n尾長：76～127cm\n体重：オス300～800kg、メス150～300kg",
    "food": "ワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナカイ、セイウチなど",
    "ecology": {
      "habitat": "北極周囲の氷で覆われた水域の上",
      "distribution": "カナダ、デンマーク、ノルウェー、ロシア連邦、アメリカ、アイスランド",
      "food": "ワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナカイ、セイウチなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：2.0～2.6m\n体高：160cmまで\n尾長：76～127cm\n体重：オス300～800kg、メス150～300kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ホッキョクグマとアザラシの海",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/polar-bear-and-seal-oceans/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/polar-bear/index.html",
    "summary": "ホッキョクグマは北極周囲の氷で覆われた水域の上を主なすみかとする哺乳類です。主な食べ物はワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナ…です。ホッキョクグマとアザラシの海で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ホッキョクグマ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/polar-bear/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "pygmy-hippopotamus",
    "japaneseName": "コビトカバ",
    "scientificName": "Choeropsis liberiensis",
    "englishName": "Pygmy Hippopotamus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　偶蹄目　カバ科",
    "distribution": "コートジボワール、リベリア、シエラレオネ、ギニア",
    "habitat": "熱帯雨林",
    "size": "頭胴長：1.5～1.7ｍ\n肩高：0.7〜1ｍ\n体重：160～270kg",
    "food": "水生植物、木の葉、草、コケ",
    "ecology": {
      "habitat": "熱帯雨林",
      "distribution": "コートジボワール、リベリア、シエラレオネ、ギニア",
      "food": "水生植物、木の葉、草、コケ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：1.5～1.7ｍ\n肩高：0.7〜1ｍ\n体重：160～270kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アフリカの動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/animals-of-africa/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/pygmy-hippopotamus/index.html",
    "summary": "コビトカバは熱帯雨林を主なすみかとする哺乳類です。主な食べ物は水生植物、木の葉、草、コケです。アフリカの動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: コビトカバ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/pygmy-hippopotamus/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "radiated-tortoise",
    "japaneseName": "ホウシャガメ",
    "scientificName": "Astrochelys radiata",
    "englishName": "Radiated Tortoise",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　カメ目　潜頸亜目　リクガメ科",
    "distribution": "マダガスカル島南西部",
    "habitat": "乾燥した森林",
    "size": "甲らの長さ：約40cm\n体重：約13kg",
    "food": "メロンなどの果実や柔らかい葉などの植物",
    "ecology": {
      "habitat": "乾燥した森林",
      "distribution": "マダガスカル島南西部",
      "food": "メロンなどの果実や柔らかい葉などの植物",
      "behavior": "",
      "lifeHistory": "",
      "size": "甲らの長さ：約40cm\n体重：約13kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アイアイのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/aye-aye-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/radiated-tortoise/index.html",
    "summary": "ホウシャガメは乾燥した森林を主なすみかとする爬虫類です。主な食べ物はメロンなどの果実や柔らかい葉などの植物です。アイアイのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ホウシャガメ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/radiated-tortoise/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "red-crowned-crane",
    "japaneseName": "タンチョウ",
    "scientificName": "Grus japonensis",
    "englishName": "Red-crowned Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ツル目　ツル科",
    "distribution": "北東アジア（ロシア南東部、中国北東部、日本の北海道東部、モンゴル）、日本では北海道",
    "habitat": "湿地、農耕地",
    "size": "全長：オス約137cm、メス約125cm\n体重：約6〜11kg（成鳥）",
    "food": "雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生類（カエルなど）、爬虫類（トカゲなど）、魚類（ドジョウなど）、甲殻類（エビなど）、貝類（タニシなど）、植物の葉（セリなど）、芽（ヨシなど）、茎（スギナなど）、実（ミズナラなど）など",
    "ecology": {
      "habitat": "湿地、農耕地",
      "distribution": "北東アジア（ロシア南東部、中国北東部、日本の北海道東部、モンゴル）、日本では北海道",
      "food": "雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生類（カエルなど）、爬虫類（トカゲなど）、魚類（ドジョウなど）、甲殻類（エビなど）、貝類（タニシなど）、植物の葉（セリなど）、芽（ヨシなど）、茎（スギナなど）、実（ミズナラなど）など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス約137cm、メス約125cm\n体重：約6〜11kg（成鳥）",
      "conservation": "IUCN：VU（危急） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/red-crowned-crane/index.html",
    "summary": "タンチョウは湿地、農耕地を主なすみかとする鳥類です。主な食べ物は雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生…です。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: タンチョウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/red-crowned-crane/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "red-headed-wood-pigeon",
    "japaneseName": "カラスバト",
    "scientificName": "Columba janthina nitens",
    "englishName": "Red-headed Wood Pigeon",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ハト目　ハト科",
    "distribution": "日本（小笠原諸島）",
    "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
    "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
    "food": "植物の種子、芽、果実",
    "ecology": {
      "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
      "distribution": "日本（小笠原諸島）",
      "food": "植物の種子、芽、果実",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
      "conservation": "IUCN：LC（低懸念） 日本：CR（絶滅危惧IA類） 東京都：CR（絶滅危惧IA類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：CR（絶滅危惧IA類） 東京都：CR（絶滅危惧IA類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/red-headed-wood-pigeon/index.html",
    "summary": "カラスバトは島嶼の密生した亜熱帯、熱帯の常緑広葉樹林を主なすみかとする鳥類です。主な食べ物は植物の種子、芽、果実です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: カラスバト",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/red-headed-wood-pigeon/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "ring-tailed-lemur",
    "japaneseName": "ワオキツネザル",
    "scientificName": "Lemur catta",
    "englishName": "Ring-tailed Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　キツネザル科",
    "distribution": "マダガスカル島南西部",
    "habitat": "森林",
    "size": "頭胴長：約42.5cm\n尾長：約60cm\n体重：2.2〜2.7kg",
    "food": "果実、花、葉、小動物など",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島南西部",
      "food": "果実、花、葉、小動物など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：約42.5cm\n尾長：約60cm\n体重：2.2〜2.7kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・アイアイのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/aye-aye-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/ring-tailed-lemur/index.html",
    "summary": "ワオキツネザルは森林を主なすみかとする哺乳類です。主な食べ物は果実、花、葉、小動物などです。アイアイのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ワオキツネザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/ring-tailed-lemur/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "rock-ptarmigan",
    "japaneseName": "ライチョウ",
    "scientificName": "Lagopus muta japonica",
    "englishName": "Rock Ptarmigan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "ユーラシア北部、北アメリカ北部、日本では本州中部の高山地帯（頸城山塊、北アルプス、乗鞍岳、御嶽山、南アルプス）",
    "habitat": "寒冷で、岩場に低木や草、コケなどが生える環境\n日本では高山のハイマツ帯",
    "size": "全長：約37cm",
    "food": "植物の葉、芽、花、実、種子、昆虫など",
    "ecology": {
      "habitat": "寒冷で、岩場に低木や草、コケなどが生える環境\n日本では高山のハイマツ帯",
      "distribution": "ユーラシア北部、北アメリカ北部、日本では本州中部の高山地帯（頸城山塊、北アルプス、乗鞍岳、御嶽山、南アルプス）",
      "food": "植物の葉、芽、花、実、種子、昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：約37cm",
      "conservation": "日本：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "日本：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・日本の動物",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/japanese-animals/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/rock-ptarmigan/index.html",
    "summary": "ライチョウは寒冷で、岩場に低木や草、コケなどが生える環境 日本では高山のハイマツ…を主なすみかとする鳥類です。主な食べ物は植物の葉、芽、花、実、種子、昆虫などです。日本の動物で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ライチョウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/rock-ptarmigan/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "ryukyu-flying-fox",
    "japaneseName": "クビワオオコウモリ",
    "scientificName": "Pteropus dasymallus inopinatus",
    "englishName": "Orii Flying Fox",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　翼手目　オオコウモリ科",
    "distribution": "日本（沖縄本島）",
    "habitat": "樹林",
    "size": "前腕長120～145mm\n頭胴長190～250mm\n体重320～530g",
    "food": "おもに様々な植物の果実、葉などほかの植物体",
    "ecology": {
      "habitat": "樹林",
      "distribution": "日本（沖縄本島）",
      "food": "おもに様々な植物の果実、葉などほかの植物体",
      "behavior": "",
      "lifeHistory": "",
      "size": "前腕長120～145mm\n頭胴長190～250mm\n体重320～530g",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/ryukyu-flying-fox/index.html",
    "summary": "クビワオオコウモリは樹林を主なすみかとする哺乳類です。主な食べ物はおもに様々な植物の果実、葉などほかの植物体です。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: クビワオオコウモリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/ryukyu-flying-fox/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "sacred-ibis",
    "japaneseName": "アフリカクロトキ",
    "scientificName": "Threskiornis aethiopicus",
    "englishName": "Sacred Ibis",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ペリカン目　トキ科",
    "distribution": "アフリカのサハラ砂漠以南",
    "habitat": "森林、草原、湿地、海岸、海洋",
    "size": "全長：オス65～89cm\n翼開長：112～124cm\n体重：1.5kg",
    "food": "昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども食べる。",
    "ecology": {
      "habitat": "森林、草原、湿地、海岸、海洋",
      "distribution": "アフリカのサハラ砂漠以南",
      "food": "昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども食べる。",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス65～89cm\n翼開長：112～124cm\n体重：1.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/sacred-ibis/index.html",
    "summary": "アフリカクロトキは森林、草原、湿地、海岸、海洋を主なすみかとする鳥類です。主な食べ物は昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども…です。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アフリカクロトキ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/sacred-ibis/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "saltwater-crocodile",
    "japaneseName": "イリエワニ",
    "scientificName": "Crocodylus porosus",
    "englishName": "Saltwater Crocodile",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　ワニ目　クロコダイル科",
    "distribution": "インド南西部から中国南部、マレーシア、インドネシア、フィリピン、ニューギニア、オーストラリア北部",
    "habitat": "河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸域（淡水／汽水／海水域を含む）",
    "size": "全長：オス4.3～4.9m、メス2.5～3m\n体重：オス400～550kg、メス80～100kg",
    "food": "小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も食べる",
    "ecology": {
      "habitat": "河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸域（淡水／汽水／海水域を含む）",
      "distribution": "インド南西部から中国南部、マレーシア、インドネシア、フィリピン、ニューギニア、オーストラリア北部",
      "food": "小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も食べる",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス4.3～4.9m、メス2.5～3m\n体重：オス400～550kg、メス80～100kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/saltwater-crocodile/index.html",
    "summary": "イリエワニは河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸…を主なすみかとする爬虫類です。主な食べ物は小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も…です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: イリエワニ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/saltwater-crocodile/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "secretarybird",
    "japaneseName": "ヘビクイワシ",
    "scientificName": "Sagittarius serpentarius",
    "englishName": "Secretarybird",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　タカ目　ヘビクイワシ科",
    "distribution": "サハラ砂漠のアフリカ南部",
    "habitat": "サバンナ",
    "size": "全長：125～150cm\n体重：3.4～4kg",
    "food": "昆虫類、小型げっ歯類、爬虫類、両生類など",
    "ecology": {
      "habitat": "サバンナ",
      "distribution": "サハラ砂漠のアフリカ南部",
      "food": "昆虫類、小型げっ歯類、爬虫類、両生類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：125～150cm\n体重：3.4～4kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/secretarybird/index.html",
    "summary": "ヘビクイワシはサバンナを主なすみかとする鳥類です。主な食べ物は昆虫類、小型げっ歯類、爬虫類、両生類などです。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ヘビクイワシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/secretarybird/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "shoebill",
    "japaneseName": "ハシビロコウ",
    "scientificName": "Balaeniceps rex",
    "englishName": "Shoebill",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ペリカン目　ハシビロコウ科",
    "distribution": "アフリカ中東部",
    "habitat": "水草の多い湿地、川、湖沼",
    "size": "全長：1.0～1.4m（頭長までの高さ1.1～1.4m）\n体重：約オス5.6kg、メス5kg\n翼開長：2.5m\nくちばしの長さ：14～28cm",
    "food": "ハイギョやナマズ等の魚類、両生類",
    "ecology": {
      "habitat": "水草の多い湿地、川、湖沼",
      "distribution": "アフリカ中東部",
      "food": "ハイギョやナマズ等の魚類、両生類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：1.0～1.4m（頭長までの高さ1.1～1.4m）\n体重：約オス5.6kg、メス5kg\n翼開長：2.5m\nくちばしの長さ：14～28cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・西園の鳥たち",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/birds-of-west-garden/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/shoebill/index.html",
    "summary": "ハシビロコウは水草の多い湿地、川、湖沼を主なすみかとする鳥類です。主な食べ物はハイギョやナマズ等の魚類、両生類です。西園の鳥たちで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ハシビロコウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/shoebill/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "short-beaked-echidna",
    "japaneseName": "ハリモグラ",
    "scientificName": "Tachyglossus aculeatus",
    "englishName": "Short-beaked Echidna",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　単孔目　ハリモグラ科",
    "distribution": "オーストラリア、ニューギニア、タスマニア",
    "habitat": "森林、サバンナ、低木地、草原、砂漠",
    "size": "頭胴長：40〜55cm\n体重：2.5〜8kg",
    "food": "主にアリやシロアリ",
    "ecology": {
      "habitat": "森林、サバンナ、低木地、草原、砂漠",
      "distribution": "オーストラリア、ニューギニア、タスマニア",
      "food": "主にアリやシロアリ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：40〜55cm\n体重：2.5〜8kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・小獣館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/small-mammal-house/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/short-beaked-echidna/index.html",
    "summary": "ハリモグラは森林、サバンナ、低木地、草原、砂漠を主なすみかとする哺乳類です。主な食べ物は主にアリやシロアリです。小獣館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ハリモグラ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/short-beaked-echidna/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "snowy-owl",
    "japaneseName": "シロフクロウ",
    "scientificName": "Bubo scandiacus",
    "englishName": "Snowy Owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　フクロウ目　フクロウ科",
    "distribution": "北極圏とそのまわり",
    "habitat": "ツンドラ地帯",
    "size": "全長：55～70cm\n体重：1.8～2.3kg",
    "food": "主にレミングやネズミ類",
    "ecology": {
      "habitat": "ツンドラ地帯",
      "distribution": "北極圏とそのまわり",
      "food": "主にレミングやネズミ類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：55～70cm\n体重：1.8～2.3kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/snowy-owl/index.html",
    "summary": "シロフクロウはツンドラ地帯を主なすみかとする鳥類です。主な食べ物は主にレミングやネズミ類です。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シロフクロウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/snowy-owl/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "south-american-tapir",
    "japaneseName": "アメリカバク",
    "scientificName": "Tapirus terrestris",
    "englishName": "South American Tapir",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　奇蹄目　バク科",
    "distribution": "アルゼンチン北部、パラグアイからブラジル、コロンビア西南部",
    "habitat": "熱帯森林の奥深い湖や川の近く",
    "size": "体高：1ｍ前後\n体重：170〜250kg",
    "food": "主に水中や森林の植物",
    "ecology": {
      "habitat": "熱帯森林の奥深い湖や川の近く",
      "distribution": "アルゼンチン北部、パラグアイからブラジル、コロンビア西南部",
      "food": "主に水中や森林の植物",
      "behavior": "",
      "lifeHistory": "",
      "size": "体高：1ｍ前後\n体重：170〜250kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・夜の森・バク",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/nocturnal-house-tapir/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/south-american-tapir/index.html",
    "summary": "アメリカバクは熱帯森林の奥深い湖や川の近くを主なすみかとする哺乳類です。主な食べ物は主に水中や森林の植物です。夜の森・バクで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アメリカバク",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/south-american-tapir/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "stellers-sea-eagle",
    "japaneseName": "オオワシ",
    "scientificName": "Haliaeetus pelagicus",
    "englishName": "Steller's Sea Eagle",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　タカ目　タカ科",
    "distribution": "ロシア極東及び日本、日本では北海道、東北",
    "habitat": "海岸近く、湖沼",
    "size": "全長：オス88㎝、メス102㎝\n翼長：オス56〜65㎝、メス60〜65㎝\n翼開張：220〜250㎝",
    "food": "サケやマスなどの大型魚類や弱った魚、鳥類など",
    "ecology": {
      "habitat": "海岸近く、湖沼",
      "distribution": "ロシア極東及び日本、日本では北海道、東北",
      "food": "サケやマスなどの大型魚類や弱った魚、鳥類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス88㎝、メス102㎝\n翼長：オス56〜65㎝、メス60〜65㎝\n翼開張：220〜250㎝",
      "conservation": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/stellers-sea-eagle/index.html",
    "summary": "オオワシは海岸近く、湖沼を主なすみかとする鳥類です。主な食べ物はサケやマスなどの大型魚類や弱った魚、鳥類などです。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: オオワシ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/stellers-sea-eagle/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "striped-skunk",
    "japaneseName": "シマスカンク",
    "scientificName": "Mephitis mephitis",
    "englishName": "Striped Skunk",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　スカンク科",
    "distribution": "カナダ南部からアメリカ、メキシコ北部",
    "habitat": "まばらな森林、草原、砂漠など",
    "size": "頭胴長：33～45cm\n尾長：18～30cm\n体重：0.7～2.5kg",
    "food": "雑食性でげっ歯類から昆虫、果実、穀類など",
    "ecology": {
      "habitat": "まばらな森林、草原、砂漠など",
      "distribution": "カナダ南部からアメリカ、メキシコ北部",
      "food": "雑食性でげっ歯類から昆虫、果実、穀類など",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：33～45cm\n尾長：18～30cm\n体重：0.7～2.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・子ども動物園 すてっぷ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/childrens-zoo-step/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/striped-skunk/index.html",
    "summary": "シマスカンクはまばらな森林、草原、砂漠などを主なすみかとする哺乳類です。主な食べ物は雑食性でげっ歯類から昆虫、果実、穀類などです。子ども動物園 すてっぷで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シマスカンク",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/striped-skunk/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "styans-red-panda",
    "japaneseName": "レッサーパンダ",
    "scientificName": "Ailurus fulgens refulgens",
    "englishName": "Styan’s Red Panda",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　レッサーパンダ科",
    "distribution": "中国南西部、ミャンマー北部",
    "habitat": "森林、山地",
    "size": "体長：約60cm\n体重：4～7kg\n尾長：約50cm",
    "food": "タケの葉、果実、鳥の卵、昆虫など",
    "ecology": {
      "habitat": "森林、山地",
      "distribution": "中国南西部、ミャンマー北部",
      "food": "タケの葉、果実、鳥の卵、昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：約60cm\n体重：4～7kg\n尾長：約50cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・パンダのもり",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/panda-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/styans-red-panda/index.html",
    "summary": "レッサーパンダは森林、山地を主なすみかとする哺乳類です。主な食べ物はタケの葉、果実、鳥の卵、昆虫などです。パンダのもりで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: レッサーパンダ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/styans-red-panda/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "sumatran-tiger",
    "japaneseName": "トラ",
    "scientificName": "Panthera tigris sumatrae",
    "englishName": "Sumatran Tiger",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　食肉目　ネコ科",
    "distribution": "インドネシアのスマトラ島",
    "habitat": "森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のある森林など）",
    "size": "頭胴長：オス2.2～2.55m、メス2.15～2.3m\n体重：オス100～140kg、メス75～110kg\n頭骨長：オス29.5～33.6cm、メス26.3～29.4cm",
    "food": "動物食、主にシカやウシのなかま、ブタ、イノシシ",
    "ecology": {
      "habitat": "森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のある森林など）",
      "distribution": "インドネシアのスマトラ島",
      "food": "動物食、主にシカやウシのなかま、ブタ、イノシシ",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：オス2.2～2.55m、メス2.15～2.3m\n体重：オス100～140kg、メス75～110kg\n頭骨長：オス29.5～33.6cm、メス26.3～29.4cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ゴリラ・トラのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/gorilla-and-tiger-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/sumatran-tiger/index.html",
    "summary": "トラは森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のあ…を主なすみかとする哺乳類です。主な食べ物は動物食、主にシカやウシのなかま、ブタ、イノシシです。ゴリラ・トラのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: トラ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/sumatran-tiger/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "temmincks-tragopan",
    "japaneseName": "ベニジュケイ",
    "scientificName": "Tragopan temminckii",
    "englishName": "Temminck's Tragopan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　キジ目　キジ科",
    "distribution": "中国南部、台湾、日本",
    "habitat": "密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地",
    "size": "全長：オス64cm、メス58cm\n尾長：オス18.5～23cm、メス17.5cm\n体重：オス1362g～1447g、メス907g～1021g",
    "food": "草の種子、低木の木、昆虫",
    "ecology": {
      "habitat": "密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地",
      "distribution": "中国南部、台湾、日本",
      "food": "草の種子、低木の木、昆虫",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス64cm、メス58cm\n尾長：オス18.5～23cm、メス17.5cm\n体重：オス1362g～1447g、メス907g～1021g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・パンダのもり",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/panda-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/temmincks-tragopan/index.html",
    "summary": "ベニジュケイは密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地を主なすみかとする鳥類です。主な食べ物は草の種子、低木の木、昆虫です。パンダのもりで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ベニジュケイ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/temmincks-tragopan/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "tokyo-daruma-pond-frog",
    "japaneseName": "ダルマガエル",
    "scientificName": "Pelophylax porosus porosus",
    "englishName": "Tokyo Daruma Pond Frog",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　無尾目　アカガエル科",
    "distribution": "仙台平野から関東地方および新潟県中部・南部、長野県北部・中部",
    "habitat": "平地（田んぼの用水路など）",
    "size": "全長：オス39～75mm 、メス43～87mm",
    "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
    "ecology": {
      "habitat": "平地（田んぼの用水路など）",
      "distribution": "仙台平野から関東地方および新潟県中部・南部、長野県北部・中部",
      "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：オス39～75mm 、メス43～87mm",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/tokyo-daruma-pond-frog/index.html",
    "summary": "ダルマガエルは平地（田んぼの用水路など）を主なすみかとする両生類です。主な食べ物は幼生：藻類、デトリタス、動物の死骸など雑食 変態後：クモ、昆虫類など…です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ダルマガエル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/tokyo-daruma-pond-frog/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "tokyo-salamander",
    "japaneseName": "トウキョウサンショウウオ",
    "scientificName": "Hynobius tokyoensis",
    "englishName": "Tokyo Salamander",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "両生綱　有尾目　サンショウウオ科",
    "distribution": "関東地方から福島県南部",
    "habitat": "標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林",
    "size": "全長8〜13cm\n体重3〜10g",
    "food": "幼生：動物プランクトンや水生昆虫などの動物食\n変態後：クモ、昆虫類、ミミズなどの動物食",
    "ecology": {
      "habitat": "標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林",
      "distribution": "関東地方から福島県南部",
      "food": "幼生：動物プランクトンや水生昆虫などの動物食\n変態後：クモ、昆虫類、ミミズなどの動物食",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長8〜13cm\n体重3〜10g",
      "conservation": "IUCN：VU（危急） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/tokyo-salamander/index.html",
    "summary": "トウキョウサンショウウオは標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林を主なすみかとする両生類です。主な食べ物は幼生：動物プランクトンや水生昆虫などの動物食 変態後：クモ、昆虫類、…です。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: トウキョウサンショウウオ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/tokyo-salamander/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "ural-owl",
    "japaneseName": "フクロウ",
    "scientificName": "Strix uralensis",
    "englishName": "Ural Owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　フクロウ目　フクロウ科",
    "distribution": "日本、ユーラシア",
    "habitat": "平地から山地の林",
    "size": "体長：約50cm",
    "food": "ネズミや鳥、昆虫など",
    "ecology": {
      "habitat": "平地から山地の林",
      "distribution": "日本、ユーラシア",
      "food": "ネズミや鳥、昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "体長：約50cm",
      "conservation": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・キジ類・カワウソ・猛禽類",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/pheasant-otter-birds-of-prey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/ural-owl/index.html",
    "summary": "フクロウは平地から山地の林を主なすみかとする鳥類です。主な食べ物はネズミや鳥、昆虫などです。キジ類・カワウソ・猛禽類で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: フクロウ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/ural-owl/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "wattled-crane",
    "japaneseName": "ホオカザリヅル",
    "scientificName": "Bugeranus carunculatus",
    "englishName": "Wattled Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　ツル目　ツル科",
    "distribution": "ザンビア、ジンバブエ、ボツワナ、南アフリカ共和国、エジプトなど",
    "habitat": "草原、湿地",
    "size": "全長：175cm\n体重：オス8.3～8.5kg、メス7.1～7.9kg\n翼開長：2.3～2.6m",
    "food": "植物の茎、種子、昆虫、魚類、小型爬虫類",
    "ecology": {
      "habitat": "草原、湿地",
      "distribution": "ザンビア、ジンバブエ、ボツワナ、南アフリカ共和国、エジプトなど",
      "food": "植物の茎、種子、昆虫、魚類、小型爬虫類",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：175cm\n体重：オス8.3～8.5kg、メス7.1～7.9kg\n翼開長：2.3～2.6m",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/wattled-crane/index.html",
    "summary": "ホオカザリヅルは草原、湿地を主なすみかとする鳥類です。主な食べ物は植物の茎、種子、昆虫、魚類、小型爬虫類です。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ホオカザリヅル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/wattled-crane/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "west-african-dwarf-crocodile",
    "japaneseName": "ニシアフリカコガタワニ",
    "scientificName": "Osteolaemus tetraspis",
    "englishName": "West African Dwarf Crocodile",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "爬虫綱　ワニ目　クロコダイル科",
    "distribution": "アフリカ西部と中部のギニア湾沿岸諸国",
    "habitat": "主に熱帯雨林内の渓流などの淡水域",
    "size": "全長：200cm",
    "food": "貝類、甲殻類、魚類、カエルなど",
    "ecology": {
      "habitat": "主に熱帯雨林内の渓流などの淡水域",
      "distribution": "アフリカ西部と中部のギニア湾沿岸諸国",
      "food": "貝類、甲殻類、魚類、カエルなど",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：200cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・両生爬虫類館",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/vivarium/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/west-african-dwarf-crocodile/index.html",
    "summary": "ニシアフリカコガタワニは主に熱帯雨林内の渓流などの淡水域を主なすみかとする爬虫類です。主な食べ物は貝類、甲殻類、魚類、カエルなどです。両生爬虫類館で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニシアフリカコガタワニ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/west-african-dwarf-crocodile/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "western-lowland-gorilla",
    "japaneseName": "ニシゴリラ",
    "scientificName": "Gorilla gorilla gorilla",
    "englishName": "Western Lowland Gorilla",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　ヒト科",
    "distribution": "中央アフリカ西部～中央部（ナイジェリア、カメルーン、中央アフリカ共和国、赤道ギニア、ガボン、コンゴ共和国、アンゴラ、コンゴ民主共和国）",
    "habitat": "森林",
    "size": "身長：1.7m以下\n体重：オス140～160kg",
    "food": "主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実や昆虫など",
    "ecology": {
      "habitat": "森林",
      "distribution": "中央アフリカ西部～中央部（ナイジェリア、カメルーン、中央アフリカ共和国、赤道ギニア、ガボン、コンゴ共和国、アンゴラ、コンゴ民主共和国）",
      "food": "主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実や昆虫など",
      "behavior": "",
      "lifeHistory": "",
      "size": "身長：1.7m以下\n体重：オス140～160kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ゴリラ・トラのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/gorilla-and-tiger-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/western-lowland-gorilla/index.html",
    "summary": "ニシゴリラは森林を主なすみかとする哺乳類です。主な食べ物は主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実…です。ゴリラ・トラのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: ニシゴリラ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/western-lowland-gorilla/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "white-bellied-go-away-bird",
    "japaneseName": "シロハラハイイロエボシドリ",
    "scientificName": "Criniferoides leucogaster",
    "englishName": "White-bellied Go-away-bird",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "鳥綱　エボシドリ目　エボシドリ科",
    "distribution": "東アフリカ（エチオピア～タンザニアにかけて）",
    "habitat": "サバンナ",
    "size": "全長：50cm\n尾長：24〜25cm\n体重：オス170～225g、メス225～250g",
    "food": "果実、花、種子など",
    "ecology": {
      "habitat": "サバンナ",
      "distribution": "東アフリカ（エチオピア～タンザニアにかけて）",
      "food": "果実、花、種子など",
      "behavior": "",
      "lifeHistory": "",
      "size": "全長：50cm\n尾長：24〜25cm\n体重：オス170～225g、メス225～250g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ツル・ヘビクイワシ・トキ",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/crane-ibis/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-bellied-go-away-bird/index.html",
    "summary": "シロハラハイイロエボシドリはサバンナを主なすみかとする鳥類です。主な食べ物は果実、花、種子などです。ツル・ヘビクイワシ・トキで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シロハラハイイロエボシドリ",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-bellied-go-away-bird/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "white-handed-gibbon",
    "japaneseName": "シロテテナガザル",
    "scientificName": "Hylobates lar",
    "englishName": "White-handed Gibbon",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　テナガザル科",
    "distribution": "東南アジア（インドネシア、ラオス、マレーシア、ミャンマー、タイ）",
    "habitat": "森林の樹冠部から中層部",
    "size": "頭胴長：45～60cm\n体重：5～6kg",
    "food": "果実、木の実、木の葉、昆虫等",
    "ecology": {
      "habitat": "森林の樹冠部から中層部",
      "distribution": "東南アジア（インドネシア、ラオス、マレーシア、ミャンマー、タイ）",
      "food": "果実、木の実、木の葉、昆虫等",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：45～60cm\n体重：5～6kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・ゴリラ・トラのすむ森",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/gorilla-and-tiger-forest/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-handed-gibbon/index.html",
    "summary": "シロテテナガザルは森林の樹冠部から中層部を主なすみかとする哺乳類です。主な食べ物は果実、木の実、木の葉、昆虫等です。ゴリラ・トラのすむ森で紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: シロテテナガザル",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-handed-gibbon/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  },
  {
    "id": "white-mantled-black-colobus",
    "japaneseName": "アビシニアコロブス",
    "scientificName": "Colobus guereza",
    "englishName": "White-mantled Black Colobus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "哺乳綱　霊長目　オナガザル科",
    "distribution": "中央アフリカ～東アフリカの熱帯・亜熱帯地域（コンゴ北部、ガボン東部、カメルーン、ナイジェリア東部、中央アフリカ共和国、ザイール北東部、ルワンダ北西部、ウガンダ、スーダン南部、エチオピア、ケニア西部、タンザニア）",
    "habitat": "森林や疎開林",
    "size": "頭胴長：約58～62cm\n尾長：約67～69cm\n体重：約9.2～13.5kg",
    "food": "葉食であるが、種子・芽・若枝・未成熟の果実",
    "ecology": {
      "habitat": "森林や疎開林",
      "distribution": "中央アフリカ～東アフリカの熱帯・亜熱帯地域（コンゴ北部、ガボン東部、カメルーン、ナイジェリア東部、中央アフリカ共和国、ザイール北東部、ルワンダ北西部、ウガンダ、スーダン南部、エチオピア、ケニア西部、タンザニア）",
      "food": "葉食であるが、種子・芽・若枝・未成熟の果実",
      "behavior": "",
      "lifeHistory": "",
      "size": "頭胴長：約58～62cm\n尾長：約67～69cm\n体重：約9.2～13.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [
      {
        "name": "上野動物園・プレーリーにすむ動物たち・世界のサル",
        "url": "https://www.tokyo-zoo.net/ueno/exhibits/prairie-monkey/index.html"
      }
    ],
    "officialUrl": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-mantled-black-colobus/index.html",
    "summary": "アビシニアコロブスは森林や疎開林を主なすみかとする哺乳類です。主な食べ物は葉食であるが、種子・芽・若枝・未成熟の果実です。プレーリーにすむ動物たち・世界のサルで紹介されています。",
    "primarySources": [
      {
        "title": "上野動物園 生き物図鑑: アビシニアコロブス",
        "url": "https://www.tokyo-zoo.net/ueno/encyclopedia/white-mantled-black-colobus/index.html",
        "type": "official-source",
        "publisher": "公益財団法人東京動物園協会",
        "accessedAt": "2026-05-10",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "size",
          "food",
          "conservation"
        ]
      }
    ],
    "sourceTier": "official-primary",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified"
  }
];

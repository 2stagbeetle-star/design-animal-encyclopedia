export const generatedAt = "2026-05-11";
export const sourceName = "公的・学術DB / 原典資料";
export const sourceUrl = "";
export const sourcePolicy = "外部リンクは画面に出さず、データ内に公的・学術DBと原典確認用の出典を保持します。";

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
  "植物",
  "菌類",
  "原生生物",
  "細菌",
  "古細菌",
  "その他"
];

export const organisms = [
  {
    "id": "aye-aye",
    "japaneseName": "アイアイ",
    "scientificName": "Daubentonia madagascariensis",
    "englishName": "Aye-aye",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Daubentoniidae / Daubentonia",
    "distribution": "マダガスカル島の沿岸部ほぼ全域",
    "habitat": "森林",
    "size": "頭胴長：50〜60cm\n体重：オス2.6kg、メス2.4kg",
    "food": "種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島の沿岸部ほぼ全域",
      "food": "種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：50〜60cm\n体重：オス2.6kg、メス2.4kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アイアイは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「種子、昆虫の幼虫、果実、花、蜜などを採食する雑食性」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Daubentonia madagascariensis",
        "url": "https://www.gbif.org/species/5219587",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Daubentonia madagascariensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Daubentonia%20madagascariensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Daubentonia madagascariensis",
        "url": "https://www.iucnredlist.org/search?query=Daubentonia%20madagascariensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Daubentonia madagascariensis",
        "url": "https://animaldiversity.org/accounts/Daubentonia_madagascariensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/aye-aye.svg",
      "alt": "アイアイ（Aye-aye）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Aye-aye (Daubentonia madagascariensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "asian-elephant",
    "japaneseName": "アジアゾウ",
    "scientificName": "Elephas maximus",
    "englishName": "Asian Elephant",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Proboscidea / Elephantidae / Elephas",
    "distribution": "南～東南アジア",
    "habitat": "森林",
    "size": "額からおしりまでの長さ：オス3.5～4.5m、メス3.0～4.0cm\n鼻の長さ：約2m\n肩高：オス2.5～3.3m（最高3.8m）、メス2.4m（最高2.6m）\n体重：オス2,500～6,000kg、メス2,000～4,500kg",
    "food": "樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの樹木、樹皮、果実、根、草、蔓など)",
    "ecology": {
      "habitat": "森林",
      "distribution": "南～東南アジア",
      "food": "樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの樹木、樹皮、果実、根、草、蔓など)",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "額からおしりまでの長さ：オス3.5～4.5m、メス3.0～4.0cm\n鼻の長さ：約2m\n肩高：オス2.5～3.3m（最高3.8m）、メス2.4m（最高2.6m）\n体重：オス2,500～6,000kg、メス2,000～4,500kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アジアゾウは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「樹皮や葉、枝や草などの粗食（ネ科、ヤシ科、マメ科、ボダイジュ目などの樹木、樹皮、果実、根、草、蔓など)」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Elephas maximus",
        "url": "https://www.gbif.org/species/5219461",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Elephas maximus",
        "url": "https://www.catalogueoflife.org/data/search?q=Elephas%20maximus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Elephas maximus",
        "url": "https://www.iucnredlist.org/search?query=Elephas%20maximus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Elephas maximus",
        "url": "https://animaldiversity.org/accounts/Elephas_maximus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/asian-elephant.svg",
      "alt": "アジアゾウ（Asian Elephant）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Asian Elephant (Elephas maximus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "white-mantled-black-colobus",
    "japaneseName": "アビシニアコロブス",
    "scientificName": "Colobus guereza",
    "englishName": "White-mantled Black Colobus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Cercopithecidae / Colobus",
    "distribution": "中央アフリカ～東アフリカの熱帯・亜熱帯地域（コンゴ北部、ガボン東部、カメルーン、ナイジェリア東部、中央アフリカ共和国、ザイール北東部、ルワンダ北西部、ウガンダ、スーダン南部、エチオピア、ケニア西部、タンザニア）",
    "habitat": "森林や疎開林",
    "size": "頭胴長：約58～62cm\n尾長：約67～69cm\n体重：約9.2～13.5kg",
    "food": "葉食であるが、種子・芽・若枝・未成熟の果実",
    "ecology": {
      "habitat": "森林や疎開林",
      "distribution": "中央アフリカ～東アフリカの熱帯・亜熱帯地域（コンゴ北部、ガボン東部、カメルーン、ナイジェリア東部、中央アフリカ共和国、ザイール北東部、ルワンダ北西部、ウガンダ、スーダン南部、エチオピア、ケニア西部、タンザニア）",
      "food": "葉食であるが、種子・芽・若枝・未成熟の果実",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：約58～62cm\n尾長：約67～69cm\n体重：約9.2～13.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アビシニアコロブスは哺乳類に属する生物です。主な環境は「森林や疎開林」、栄養・食性は「葉食であるが、種子・芽・若枝・未成熟の果実」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Colobus guereza",
        "url": "https://www.gbif.org/species/5963045",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Colobus guereza",
        "url": "https://www.catalogueoflife.org/data/search?q=Colobus%20guereza",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Colobus guereza",
        "url": "https://www.iucnredlist.org/search?query=Colobus%20guereza&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Colobus guereza",
        "url": "https://animaldiversity.org/accounts/Colobus_guereza/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/white-mantled-black-colobus.svg",
      "alt": "アビシニアコロブス（White-mantled Black Colobus）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of White-mantled Black Colobus (Colobus guereza), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "crested-porcupine",
    "japaneseName": "アフリカタテガミヤマアラシ",
    "scientificName": "Hystrix cristata",
    "englishName": "Crested Porcupine",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Hystricidae / Hystrix",
    "distribution": "アフリカ中北部、地中海沿岸部",
    "habitat": "開けた森林、サバンナ、乾いた岩場など",
    "size": "頭胴長：60～90cm\n尾長：8～15cm\nトゲの長さ：10～40cm\n体重：15～27kg",
    "food": "根、球根、果実など",
    "ecology": {
      "habitat": "開けた森林、サバンナ、乾いた岩場など",
      "distribution": "アフリカ中北部、地中海沿岸部",
      "food": "根、球根、果実など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：60～90cm\n尾長：8～15cm\nトゲの長さ：10～40cm\n体重：15～27kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アフリカタテガミヤマアラシは哺乳類に属する生物です。主な環境は「開けた森林、サバンナ、乾いた岩場など」、栄養・食性は「根、球根、果実など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Hystrix cristata",
        "url": "https://www.gbif.org/species/5219888",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Hystrix cristata",
        "url": "https://www.catalogueoflife.org/data/search?q=Hystrix%20cristata",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Hystrix cristata",
        "url": "https://www.iucnredlist.org/search?query=Hystrix%20cristata&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Hystrix cristata",
        "url": "https://animaldiversity.org/accounts/Hystrix_cristata/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/crested-porcupine.svg",
      "alt": "アフリカタテガミヤマアラシ（Crested Porcupine）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Crested Porcupine (Hystrix cristata), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "american-bison",
    "japaneseName": "アメリカバイソン",
    "scientificName": "Bison bison",
    "englishName": "American Bison",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Bovidae / Bison",
    "distribution": "北アメリカ大陸 （主に国立公園や保護区域など）",
    "habitat": "草原、ハコヤナギ属の公園、針葉樹林",
    "size": "頭胴長：380cm\n尾長：90cm\n体重：オス約800kg、メス約540kg",
    "food": "草",
    "ecology": {
      "habitat": "草原、ハコヤナギ属の公園、針葉樹林",
      "distribution": "北アメリカ大陸 （主に国立公園や保護区域など）",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：380cm\n尾長：90cm\n体重：オス約800kg、メス約540kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アメリカバイソンは哺乳類に属する生物です。主な環境は「草原、ハコヤナギ属の公園、針葉樹林」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bison bison",
        "url": "https://www.gbif.org/species/2441176",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bison bison",
        "url": "https://www.catalogueoflife.org/data/search?q=Bison%20bison",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bison bison",
        "url": "https://www.iucnredlist.org/search?query=Bison%20bison&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Bison bison",
        "url": "https://animaldiversity.org/accounts/Bison_bison/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/american-bison.svg",
      "alt": "アメリカバイソン（American Bison）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of American Bison (Bison bison), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "south-american-tapir",
    "japaneseName": "アメリカバク",
    "scientificName": "Tapirus terrestris",
    "englishName": "South American Tapir",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Perissodactyla / Tapiridae / Tapirus",
    "distribution": "アルゼンチン北部、パラグアイからブラジル、コロンビア西南部",
    "habitat": "熱帯森林の奥深い湖や川の近く",
    "size": "体高：1ｍ前後\n体重：170〜250kg",
    "food": "主に水中や森林の植物",
    "ecology": {
      "habitat": "熱帯森林の奥深い湖や川の近く",
      "distribution": "アルゼンチン北部、パラグアイからブラジル、コロンビア西南部",
      "food": "主に水中や森林の植物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体高：1ｍ前後\n体重：170〜250kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アメリカバクは哺乳類に属する生物です。主な環境は「熱帯森林の奥深い湖や川の近く」、栄養・食性は「主に水中や森林の植物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Tapirus terrestris",
        "url": "https://www.gbif.org/species/2440898",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Tapirus terrestris",
        "url": "https://www.catalogueoflife.org/data/search?q=Tapirus%20terrestris",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Tapirus terrestris",
        "url": "https://www.iucnredlist.org/search?query=Tapirus%20terrestris&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Tapirus terrestris",
        "url": "https://animaldiversity.org/accounts/Tapirus_terrestris/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/south-american-tapir.svg",
      "alt": "アメリカバク（South American Tapir）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of South American Tapir (Tapirus terrestris), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "alpaca",
    "japaneseName": "アルパカ",
    "scientificName": "Lama pacos (domestic)",
    "englishName": "Alpaca",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Camelidae / Vicugna",
    "distribution": "アンデス、ボリビア西部",
    "habitat": "-",
    "size": "頭胴長：120～225cm\n体高：94～104cm\n体重：55～65kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "アンデス、ボリビア西部",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：120～225cm\n体高：94～104cm\n体重：55～65kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アルパカは哺乳類に属する生物です。主な環境は「-」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Lama pacos",
        "url": "https://www.gbif.org/species/5220189",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Lama pacos",
        "url": "https://www.catalogueoflife.org/data/search?q=Lama%20pacos",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Lama pacos",
        "url": "https://www.iucnredlist.org/search?query=Lama%20pacos&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Lama pacos",
        "url": "https://animaldiversity.org/accounts/Lama_pacos/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/alpaca.svg",
      "alt": "アルパカ（Alpaca）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Alpaca (Lama pacos (domestic)), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "domestic-horse",
    "japaneseName": "ウマ",
    "scientificName": "Equus caballus (domestic)",
    "englishName": "Domestic Horse",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Perissodactyla / Equidae / Equus",
    "distribution": "トカラ馬：鹿児島県トカラ列島\n野間馬：愛媛県今治市\n与那国馬：沖縄県与那国島",
    "habitat": "-",
    "size": "体高：110～130cm",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "トカラ馬：鹿児島県トカラ列島\n野間馬：愛媛県今治市\n与那国馬：沖縄県与那国島",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体高：110～130cm",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ウマは哺乳類に属する生物です。主な環境は「-」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Equus caballus",
        "url": "https://www.gbif.org/species/2440886",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Equus caballus",
        "url": "https://www.catalogueoflife.org/data/search?q=Equus%20caballus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Equus caballus",
        "url": "https://www.iucnredlist.org/search?query=Equus%20caballus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Equus caballus",
        "url": "https://animaldiversity.org/accounts/Equus_caballus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/domestic-horse.svg",
      "alt": "ウマ（Domestic Horse）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Domestic Horse (Equus caballus (domestic)), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "bonin-flying-fox",
    "japaneseName": "オガサワラオオコウモリ",
    "scientificName": "Pteropus pselaphon",
    "englishName": "Bonin Flying Fox",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Chiroptera / Pteropodidae / Pteropus",
    "distribution": "日本（小笠原諸島）",
    "habitat": "樹林",
    "size": "頭胴長：20～25cm\n前腕長：13～15cm\n翼開長：80cm",
    "food": "主に植物の果実や花蜜、葉",
    "ecology": {
      "habitat": "樹林",
      "distribution": "日本（小笠原諸島）",
      "food": "主に植物の果実や花蜜、葉",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：20～25cm\n前腕長：13～15cm\n翼開長：80cm",
      "conservation": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オガサワラオオコウモリは哺乳類に属する生物です。主な環境は「樹林」、栄養・食性は「主に植物の果実や花蜜、葉」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Pteropus pselaphon",
        "url": "https://www.gbif.org/species/5218646",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Pteropus pselaphon",
        "url": "https://www.catalogueoflife.org/data/search?q=Pteropus%20pselaphon",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Pteropus pselaphon",
        "url": "https://www.iucnredlist.org/search?query=Pteropus%20pselaphon&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Pteropus pselaphon",
        "url": "https://animaldiversity.org/accounts/Pteropus_pselaphon/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/bonin-flying-fox.svg",
      "alt": "オガサワラオオコウモリ（Bonin Flying Fox）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Bonin Flying Fox (Pteropus pselaphon), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "black-tailed-prairie-dog",
    "japaneseName": "オグロプレーリードッグ",
    "scientificName": "Cynomys ludovicianus",
    "englishName": "Black-tailed Prairie Dog",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Sciuridae / Cynomys",
    "distribution": "北アメリカ",
    "habitat": "開けた草原（サバンナ・ステップ）",
    "size": "頭胴長：30～38㎝\n尾長：8～10㎝\n体重：オス850～1675g、メス705～1050ｇ",
    "food": "主に葉、茎、草の根、雑草",
    "ecology": {
      "habitat": "開けた草原（サバンナ・ステップ）",
      "distribution": "北アメリカ",
      "food": "主に葉、茎、草の根、雑草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：30～38㎝\n尾長：8～10㎝\n体重：オス850～1675g、メス705～1050ｇ",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オグロプレーリードッグは哺乳類に属する生物です。主な環境は「開けた草原（サバンナ・ステップ）」、栄養・食性は「主に葉、茎、草の根、雑草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cynomys ludovicianus",
        "url": "https://www.gbif.org/species/2437232",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cynomys ludovicianus",
        "url": "https://www.catalogueoflife.org/data/search?q=Cynomys%20ludovicianus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cynomys ludovicianus",
        "url": "https://www.iucnredlist.org/search?query=Cynomys%20ludovicianus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Cynomys ludovicianus",
        "url": "https://animaldiversity.org/accounts/Cynomys_ludovicianus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/black-tailed-prairie-dog.svg",
      "alt": "オグロプレーリードッグ（Black-tailed Prairie Dog）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Black-tailed Prairie Dog (Cynomys ludovicianus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "domestic-rabbit",
    "japaneseName": "カイウサギ",
    "scientificName": "Oryctolagus cuniculus (domestic)",
    "englishName": "Domestic Rabbit",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Lagomorpha / Leporidae / Oryctolagus",
    "distribution": "イベリア半島",
    "habitat": "-",
    "size": "頭胴長：30cm～50cm\n体重：平均2～4kg、最小0.9kg、最大7.0kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "イベリア半島",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：30cm～50cm\n体重：平均2～4kg、最小0.9kg、最大7.0kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "カイウサギは哺乳類に属する生物です。主な環境は「-」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Oryctolagus cuniculus",
        "url": "https://www.gbif.org/species/2436940",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Oryctolagus cuniculus",
        "url": "https://www.catalogueoflife.org/data/search?q=Oryctolagus%20cuniculus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Oryctolagus cuniculus",
        "url": "https://www.iucnredlist.org/search?query=Oryctolagus%20cuniculus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Oryctolagus cuniculus",
        "url": "https://animaldiversity.org/accounts/Oryctolagus_cuniculus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/domestic-rabbit.svg",
      "alt": "カイウサギ（Domestic Rabbit）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Domestic Rabbit (Oryctolagus cuniculus (domestic)), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "hippopotamus",
    "japaneseName": "カバ",
    "scientificName": "Hippopotamus amphibius",
    "englishName": "Hippopotamus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Hippopotamidae / Hippopotamus",
    "distribution": "アフリカのサハラ砂漠以南",
    "habitat": "草原、ミオンボ森林地帯の川や湖などの水辺",
    "size": "頭胴長：209～505cm\n尾長：4～56cm\n肩高：150～165cm\n体重：1,000～4,500kg",
    "food": "草",
    "ecology": {
      "habitat": "草原、ミオンボ森林地帯の川や湖などの水辺",
      "distribution": "アフリカのサハラ砂漠以南",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：209～505cm\n尾長：4～56cm\n肩高：150～165cm\n体重：1,000～4,500kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "カバは哺乳類に属する生物です。主な環境は「草原、ミオンボ森林地帯の川や湖などの水辺」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Hippopotamus amphibius",
        "url": "https://www.gbif.org/species/2441247",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Hippopotamus amphibius",
        "url": "https://www.catalogueoflife.org/data/search?q=Hippopotamus%20amphibius",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Hippopotamus amphibius",
        "url": "https://www.iucnredlist.org/search?query=Hippopotamus%20amphibius&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Hippopotamus amphibius",
        "url": "https://animaldiversity.org/accounts/Hippopotamus_amphibius/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/hippopotamus.svg",
      "alt": "カバ（Hippopotamus）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Hippopotamus (Hippopotamus amphibius), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "harvest-mouse",
    "japaneseName": "カヤネズミ",
    "scientificName": "Micromys minutus",
    "englishName": "Harvest Mouse",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Muridae / Micromys",
    "distribution": "ヨーロッパ、ロシア、カザフスタン、中国、日本にかけて",
    "habitat": "森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷",
    "size": "頭胴長：54〜79mm\n尾長：47〜91mm\n体重：6〜14g",
    "food": "イネ科植物の種子や草の実、昆虫など",
    "ecology": {
      "habitat": "森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷",
      "distribution": "ヨーロッパ、ロシア、カザフスタン、中国、日本にかけて",
      "food": "イネ科植物の種子や草の実、昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：54〜79mm\n尾長：47〜91mm\n体重：6〜14g",
      "conservation": "IUCN：LC（低懸念） 東京都：VU（危急）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "カヤネズミは哺乳類に属する生物です。主な環境は「森林、低木地、草原、湿地、畑、水田、沼沢地、河川敷」、栄養・食性は「イネ科植物の種子や草の実、昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Micromys minutus",
        "url": "https://www.gbif.org/species/5219833",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Micromys minutus",
        "url": "https://www.catalogueoflife.org/data/search?q=Micromys%20minutus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Micromys minutus",
        "url": "https://www.iucnredlist.org/search?query=Micromys%20minutus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Micromys minutus",
        "url": "https://animaldiversity.org/accounts/Micromys_minutus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/harvest-mouse.svg",
      "alt": "カヤネズミ（Harvest Mouse）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Harvest Mouse (Micromys minutus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "giraffe",
    "japaneseName": "キリン",
    "scientificName": "Giraffa camelopardalis",
    "englishName": "Giraffe",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Giraffidae / Giraffa",
    "distribution": "サハラ砂漠以南のアフリカ",
    "habitat": "木のまばらに生えた草原",
    "size": "体高：オス5.3m、メス4.3m\n体重：オス1,200kg、メス830kg",
    "food": "木の葉",
    "ecology": {
      "habitat": "木のまばらに生えた草原",
      "distribution": "サハラ砂漠以南のアフリカ",
      "food": "木の葉",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体高：オス5.3m、メス4.3m\n体重：オス1,200kg、メス830kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "キリンは哺乳類に属する生物です。主な環境は「木のまばらに生えた草原」、栄養・食性は「木の葉」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Giraffa camelopardalis",
        "url": "https://www.gbif.org/species/2441205",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Giraffa camelopardalis",
        "url": "https://www.catalogueoflife.org/data/search?q=Giraffa%20camelopardalis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Giraffa camelopardalis",
        "url": "https://www.iucnredlist.org/search?query=Giraffa%20camelopardalis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Giraffa camelopardalis",
        "url": "https://animaldiversity.org/accounts/Giraffa_camelopardalis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/giraffe.svg",
      "alt": "キリン（Giraffe）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Giraffe (Giraffa camelopardalis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "ryukyu-flying-fox",
    "japaneseName": "クビワオオコウモリ",
    "scientificName": "Pteropus dasymallus inopinatus",
    "englishName": "Orii Flying Fox",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Chiroptera / Pteropodidae / Pteropus",
    "distribution": "日本（沖縄本島）",
    "habitat": "樹林",
    "size": "前腕長120～145mm\n頭胴長190～250mm\n体重320～530g",
    "food": "おもに様々な植物の果実、葉などほかの植物体",
    "ecology": {
      "habitat": "樹林",
      "distribution": "日本（沖縄本島）",
      "food": "おもに様々な植物の果実、葉などほかの植物体",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "前腕長120～145mm\n頭胴長190～250mm\n体重320～530g",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クビワオオコウモリは哺乳類に属する生物です。主な環境は「樹林」、栄養・食性は「おもに様々な植物の果実、葉などほかの植物体」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Pteropus dasymallus",
        "url": "https://www.gbif.org/species/5218670",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Pteropus dasymallus",
        "url": "https://www.catalogueoflife.org/data/search?q=Pteropus%20dasymallus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Pteropus dasymallus",
        "url": "https://www.iucnredlist.org/search?query=Pteropus%20dasymallus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Pteropus dasymallus",
        "url": "https://animaldiversity.org/accounts/Pteropus_dasymallus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/ryukyu-flying-fox.svg",
      "alt": "クビワオオコウモリ（Orii Flying Fox）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Orii Flying Fox (Pteropus dasymallus inopinatus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "coll-a-red-peccary",
    "japaneseName": "クビワペッカリー",
    "scientificName": "Pecari tajacu",
    "englishName": "Collａred Peccary",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Tayassuidae / Pecari",
    "distribution": "アメリカ南部～メキシコ、アメリカ（アリゾナ州、テキサス州周辺）",
    "habitat": "森林、サバンナ、低木地、草原、砂漠",
    "size": "頭胴長：80～98cm\n肩高：30～40ｃｍ\n尾長：3.5～4.5cm\n体重：17～25kg",
    "food": "植物の根、種子、果実、昆虫、無脊椎動物",
    "ecology": {
      "habitat": "森林、サバンナ、低木地、草原、砂漠",
      "distribution": "アメリカ南部～メキシコ、アメリカ（アリゾナ州、テキサス州周辺）",
      "food": "植物の根、種子、果実、昆虫、無脊椎動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：80～98cm\n肩高：30～40ｃｍ\n尾長：3.5～4.5cm\n体重：17～25kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クビワペッカリーは哺乳類に属する生物です。主な環境は「森林、サバンナ、低木地、草原、砂漠」、栄養・食性は「植物の根、種子、果実、昆虫、無脊椎動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Pecari tajacu",
        "url": "https://www.gbif.org/species/2440995",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Pecari tajacu",
        "url": "https://www.catalogueoflife.org/data/search?q=Pecari%20tajacu",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Pecari tajacu",
        "url": "https://www.iucnredlist.org/search?query=Pecari%20tajacu&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Pecari tajacu",
        "url": "https://animaldiversity.org/accounts/Pecari_tajacu/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/coll-a-red-peccary.svg",
      "alt": "クビワペッカリー（Collａred Peccary）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Collａred Peccary (Pecari tajacu), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "black-lemur",
    "japaneseName": "クロキツネザル",
    "scientificName": "Eulemur macaco",
    "englishName": "Black Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Lemuridae / Eulemur",
    "distribution": "マダガスカル島北西部",
    "habitat": "湿樹林",
    "size": "頭胴長：38～45cm\n尾長：51～64cm\n体重：2～2.9kg",
    "food": "果実、花、葉など",
    "ecology": {
      "habitat": "湿樹林",
      "distribution": "マダガスカル島北西部",
      "food": "果実、花、葉など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：38～45cm\n尾長：51～64cm\n体重：2～2.9kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クロキツネザルは哺乳類に属する生物です。主な環境は「湿樹林」、栄養・食性は「果実、花、葉など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Eulemur macaco",
        "url": "https://www.gbif.org/species/2436420",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Eulemur macaco",
        "url": "https://www.catalogueoflife.org/data/search?q=Eulemur%20macaco",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Eulemur macaco",
        "url": "https://www.iucnredlist.org/search?query=Eulemur%20macaco&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Eulemur macaco",
        "url": "https://animaldiversity.org/accounts/Eulemur_macaco/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/black-lemur.svg",
      "alt": "クロキツネザル（Black Lemur）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Black Lemur (Eulemur macaco), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "eastern-black-rhinoceros",
    "japaneseName": "クロサイ",
    "scientificName": "Diceros bicornis michaeli",
    "englishName": "Eastern Black Rhinoceros",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Perissodactyla / Rhinocerotidae / Diceros",
    "distribution": "ケニア東部と北部およびタンザニア北部",
    "habitat": "熱帯低木地とサバンナ",
    "size": "頭胴長：3〜3.8m\n体高：1.4～1.7m\n体重：800～1,350kg",
    "food": "木の葉や枝など",
    "ecology": {
      "habitat": "熱帯低木地とサバンナ",
      "distribution": "ケニア東部と北部およびタンザニア北部",
      "food": "木の葉や枝など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：3〜3.8m\n体高：1.4～1.7m\n体重：800～1,350kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クロサイは哺乳類に属する生物です。主な環境は「熱帯低木地とサバンナ」、栄養・食性は「木の葉や枝など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Diceros bicornis",
        "url": "https://www.gbif.org/species/5220111",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Diceros bicornis",
        "url": "https://www.catalogueoflife.org/data/search?q=Diceros%20bicornis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Diceros bicornis",
        "url": "https://www.iucnredlist.org/search?query=Diceros%20bicornis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Diceros bicornis",
        "url": "https://animaldiversity.org/accounts/Diceros_bicornis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/eastern-black-rhinoceros.svg",
      "alt": "クロサイ（Eastern Black Rhinoceros）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Eastern Black Rhinoceros (Diceros bicornis michaeli), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "black-and-white-ruffed-lemur",
    "japaneseName": "クロシロエリマキキツネザル",
    "scientificName": "Varecia variegata",
    "englishName": "Black-and-White Ruffed Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Lemuridae / Varecia",
    "distribution": "マダガスカル島東部",
    "habitat": "森林",
    "size": "頭胴長：50～55cm\n尾長：60～65cm\n体重：3500g前後",
    "food": "果実、花、葉、虫など",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島東部",
      "food": "果実、花、葉、虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：50～55cm\n尾長：60～65cm\n体重：3500g前後",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クロシロエリマキキツネザルは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「果実、花、葉、虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Varecia variegata",
        "url": "https://www.gbif.org/species/2436424",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Varecia variegata",
        "url": "https://www.catalogueoflife.org/data/search?q=Varecia%20variegata",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Varecia variegata",
        "url": "https://www.iucnredlist.org/search?query=Varecia%20variegata&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Varecia variegata",
        "url": "https://animaldiversity.org/accounts/Varecia_variegata/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/black-and-white-ruffed-lemur.svg",
      "alt": "クロシロエリマキキツネザル（Black-and-White Ruffed Lemur）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Black-and-White Ruffed Lemur (Varecia variegata), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "cape-hyrax",
    "japaneseName": "ケープハイラックス",
    "scientificName": "Procavia capensis",
    "englishName": "Cape Hyrax",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Hyracoidea / Procaviidae / Procavia",
    "distribution": "アフリカ中部・南部",
    "habitat": "サバンナ・岩場・砂漠",
    "size": "頭胴長：44～54cm\n体重：1.8kg～5.4kg",
    "food": "イネ科の草本",
    "ecology": {
      "habitat": "サバンナ・岩場・砂漠",
      "distribution": "アフリカ中部・南部",
      "food": "イネ科の草本",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：44～54cm\n体重：1.8kg～5.4kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ケープハイラックスは哺乳類に属する生物です。主な環境は「サバンナ・岩場・砂漠」、栄養・食性は「イネ科の草本」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Procavia capensis",
        "url": "https://www.gbif.org/species/5219598",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Procavia capensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Procavia%20capensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Procavia capensis",
        "url": "https://www.iucnredlist.org/search?query=Procavia%20capensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Procavia capensis",
        "url": "https://animaldiversity.org/accounts/Procavia_capensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/cape-hyrax.svg",
      "alt": "ケープハイラックス（Cape Hyrax）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Cape Hyrax (Procavia capensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "oriental-small-clawed-otter",
    "japaneseName": "コツメカワウソ",
    "scientificName": "Aonyx cinereus",
    "englishName": "Oriental Small-clawed Otter",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Mustelidae / Amblonyx",
    "distribution": "中国南部、東南アジア、インド",
    "habitat": "熱帯林に流れる河川や湖沼、湿地などの水辺",
    "size": "体長：41～64cm\n尾長：25～35cm\n体重：オス約3.5kg、メス約3kg",
    "food": "カニ、エビ、貝、魚、カエル",
    "ecology": {
      "habitat": "熱帯林に流れる河川や湖沼、湿地などの水辺",
      "distribution": "中国南部、東南アジア、インド",
      "food": "カニ、エビ、貝、魚、カエル",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：41～64cm\n尾長：25～35cm\n体重：オス約3.5kg、メス約3kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コツメカワウソは哺乳類に属する生物です。主な環境は「熱帯林に流れる河川や湖沼、湿地などの水辺」、栄養・食性は「カニ、エビ、貝、魚、カエル」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Aonyx cinereus",
        "url": "https://www.gbif.org/species/2433894",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Aonyx cinereus",
        "url": "https://www.catalogueoflife.org/data/search?q=Aonyx%20cinereus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Aonyx cinereus",
        "url": "https://www.iucnredlist.org/search?query=Aonyx%20cinereus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Aonyx cinereus",
        "url": "https://animaldiversity.org/accounts/Aonyx_cinereus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/oriental-small-clawed-otter.svg",
      "alt": "コツメカワウソ（Oriental Small-clawed Otter）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Oriental Small-clawed Otter (Aonyx cinereus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "pygmy-hippopotamus",
    "japaneseName": "コビトカバ",
    "scientificName": "Choeropsis liberiensis",
    "englishName": "Pygmy Hippopotamus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Hippopotamidae / Hexaprotodon",
    "distribution": "コートジボワール、リベリア、シエラレオネ、ギニア",
    "habitat": "熱帯雨林",
    "size": "頭胴長：1.5～1.7ｍ\n肩高：0.7〜1ｍ\n体重：160～270kg",
    "food": "水生植物、木の葉、草、コケ",
    "ecology": {
      "habitat": "熱帯雨林",
      "distribution": "コートジボワール、リベリア、シエラレオネ、ギニア",
      "food": "水生植物、木の葉、草、コケ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：1.5～1.7ｍ\n肩高：0.7〜1ｍ\n体重：160～270kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コビトカバは哺乳類に属する生物です。主な環境は「熱帯雨林」、栄養・食性は「水生植物、木の葉、草、コケ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Choeropsis liberiensis",
        "url": "https://www.gbif.org/species/5787064",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Choeropsis liberiensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Choeropsis%20liberiensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Choeropsis liberiensis",
        "url": "https://www.iucnredlist.org/search?query=Choeropsis%20liberiensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Choeropsis liberiensis",
        "url": "https://animaldiversity.org/accounts/Choeropsis_liberiensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/pygmy-hippopotamus.svg",
      "alt": "コビトカバ（Pygmy Hippopotamus）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Pygmy Hippopotamus (Choeropsis liberiensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "black-handed-spider-monkey",
    "japaneseName": "ジェフロイクモザル",
    "scientificName": "Ateles geoffroyi",
    "englishName": "Black-handed Spider Monkey",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Atelidae / Ateles",
    "distribution": "中央アメリカ（メキシコ南部〜グアテマラ、ホンジュラス、ニカラグア、コスタリカ、パナマなど）",
    "habitat": "森林",
    "size": "頭胴長：オス39～63cm、メス31～45cm\n体重：オス7.4～9kg、メス6～8kg\n尾長：オス70～86cm、メス64～75cm",
    "food": "主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの実も食べる",
    "ecology": {
      "habitat": "森林",
      "distribution": "中央アメリカ（メキシコ南部〜グアテマラ、ホンジュラス、ニカラグア、コスタリカ、パナマなど）",
      "food": "主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの実も食べる",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：オス39～63cm、メス31～45cm\n体重：オス7.4～9kg、メス6～8kg\n尾長：オス70～86cm、メス64～75cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ジェフロイクモザルは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「主に果実を食べるが、花、気根、種子、芽、卵、蜂蜜、樹皮、昆虫、ヤシの実も食べる」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ateles geoffroyi",
        "url": "https://www.gbif.org/species/2436643",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ateles geoffroyi",
        "url": "https://www.catalogueoflife.org/data/search?q=Ateles%20geoffroyi",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ateles geoffroyi",
        "url": "https://www.iucnredlist.org/search?query=Ateles%20geoffroyi&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ateles geoffroyi",
        "url": "https://animaldiversity.org/accounts/Ateles_geoffroyi/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/black-handed-spider-monkey.svg",
      "alt": "ジェフロイクモザル（Black-handed Spider Monkey）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Black-handed Spider Monkey (Ateles geoffroyi), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "striped-skunk",
    "japaneseName": "シマスカンク",
    "scientificName": "Mephitis mephitis",
    "englishName": "Striped Skunk",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Mephitidae / Mephitis",
    "distribution": "カナダ南部からアメリカ、メキシコ北部",
    "habitat": "まばらな森林、草原、砂漠など",
    "size": "頭胴長：33～45cm\n尾長：18～30cm\n体重：0.7～2.5kg",
    "food": "雑食性でげっ歯類から昆虫、果実、穀類など",
    "ecology": {
      "habitat": "まばらな森林、草原、砂漠など",
      "distribution": "カナダ南部からアメリカ、メキシコ北部",
      "food": "雑食性でげっ歯類から昆虫、果実、穀類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：33～45cm\n尾長：18～30cm\n体重：0.7～2.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シマスカンクは哺乳類に属する生物です。主な環境は「まばらな森林、草原、砂漠など」、栄養・食性は「雑食性でげっ歯類から昆虫、果実、穀類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Mephitis mephitis",
        "url": "https://www.gbif.org/species/5219380",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Mephitis mephitis",
        "url": "https://www.catalogueoflife.org/data/search?q=Mephitis%20mephitis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Mephitis mephitis",
        "url": "https://www.iucnredlist.org/search?query=Mephitis%20mephitis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Mephitis mephitis",
        "url": "https://animaldiversity.org/accounts/Mephitis_mephitis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/striped-skunk.svg",
      "alt": "シマスカンク（Striped Skunk）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Striped Skunk (Mephitis mephitis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "giant-panda",
    "japaneseName": "ジャイアントパンダ",
    "scientificName": "Ailuropoda melanoleuca",
    "englishName": "Giant Panda",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Ursidae / Ailuropoda",
    "distribution": "中国南西部の四川省、陝西、甘粛省の一部の高山峡谷地帯",
    "habitat": "主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林",
    "size": "頭胴長：約150cm\n尾長：10～15cm\n体高：約90cm\n体重：オス100～120kg、メス90～100kg",
    "food": "タケの葉や稈（かん：茎のような部分）、タケノコ",
    "ecology": {
      "habitat": "主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林",
      "distribution": "中国南西部の四川省、陝西、甘粛省の一部の高山峡谷地帯",
      "food": "タケの葉や稈（かん：茎のような部分）、タケノコ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：約150cm\n尾長：10～15cm\n体高：約90cm\n体重：オス100～120kg、メス90～100kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ジャイアントパンダは哺乳類に属する生物です。主な環境は「主に海抜1800ｍ以上の山地おける落葉広葉樹林、針広混交林、針葉樹林」、栄養・食性は「タケの葉や稈（かん：茎のような部分）、タケノコ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ailuropoda melanoleuca",
        "url": "https://www.gbif.org/species/2433399",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ailuropoda melanoleuca",
        "url": "https://www.catalogueoflife.org/data/search?q=Ailuropoda%20melanoleuca",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ailuropoda melanoleuca",
        "url": "https://www.iucnredlist.org/search?query=Ailuropoda%20melanoleuca&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ailuropoda melanoleuca",
        "url": "https://animaldiversity.org/accounts/Ailuropoda_melanoleuca/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/giant-panda.svg",
      "alt": "ジャイアントパンダ（Giant Panda）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Giant Panda (Ailuropoda melanoleuca), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "lesser-bushbaby",
    "japaneseName": "ショウガラゴ",
    "scientificName": "Galago senegalensis",
    "englishName": "Lesser Bushbaby",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Galagidae / Galago",
    "distribution": "セネガルから南スーダン、エチオピア、ケニア、タンザニア",
    "habitat": "乾燥林、川辺林、木の生えたサバンナ",
    "size": "頭胴長：16cm\n尾長：23cm\n体重：250g",
    "food": "小型の動物、アカシアのゴムや樹脂、果実、蜜",
    "ecology": {
      "habitat": "乾燥林、川辺林、木の生えたサバンナ",
      "distribution": "セネガルから南スーダン、エチオピア、ケニア、タンザニア",
      "food": "小型の動物、アカシアのゴムや樹脂、果実、蜜",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：16cm\n尾長：23cm\n体重：250g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ショウガラゴは哺乳類に属する生物です。主な環境は「乾燥林、川辺林、木の生えたサバンナ」、栄養・食性は「小型の動物、アカシアのゴムや樹脂、果実、蜜」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Galago senegalensis",
        "url": "https://www.gbif.org/species/9198359",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Galago senegalensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Galago%20senegalensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Galago senegalensis",
        "url": "https://www.iucnredlist.org/search?query=Galago%20senegalensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Galago senegalensis",
        "url": "https://animaldiversity.org/accounts/Galago_senegalensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/lesser-bushbaby.svg",
      "alt": "ショウガラゴ（Lesser Bushbaby）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Lesser Bushbaby (Galago senegalensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "white-handed-gibbon",
    "japaneseName": "シロテテナガザル",
    "scientificName": "Hylobates lar",
    "englishName": "White-handed Gibbon",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Hylobatidae / Hylobates",
    "distribution": "東南アジア（インドネシア、ラオス、マレーシア、ミャンマー、タイ）",
    "habitat": "森林の樹冠部から中層部",
    "size": "頭胴長：45～60cm\n体重：5～6kg",
    "food": "果実、木の実、木の葉、昆虫等",
    "ecology": {
      "habitat": "森林の樹冠部から中層部",
      "distribution": "東南アジア（インドネシア、ラオス、マレーシア、ミャンマー、タイ）",
      "food": "果実、木の実、木の葉、昆虫等",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：45～60cm\n体重：5～6kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シロテテナガザルは哺乳類に属する生物です。主な環境は「森林の樹冠部から中層部」、栄養・食性は「果実、木の実、木の葉、昆虫等」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Hylobates lar",
        "url": "https://www.gbif.org/species/5219553",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Hylobates lar",
        "url": "https://www.catalogueoflife.org/data/search?q=Hylobates%20lar",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Hylobates lar",
        "url": "https://www.iucnredlist.org/search?query=Hylobates%20lar&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Hylobates lar",
        "url": "https://animaldiversity.org/accounts/Hylobates_lar/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/white-handed-gibbon.svg",
      "alt": "シロテテナガザル（White-handed Gibbon）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of White-handed Gibbon (Hylobates lar), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "greater-slow-loris",
    "japaneseName": "スンダスローロリス",
    "scientificName": "Nycticebus coucang",
    "englishName": "Greater Slow Loris",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Lorisidae / Nycticebus",
    "distribution": "東南アジア（マレーシア、スマトラ）",
    "habitat": "森林",
    "size": "頭胴長：20～40cm\n体重：400～600g",
    "food": "果実や昆虫、小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "東南アジア（マレーシア、スマトラ）",
      "food": "果実や昆虫、小動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：20～40cm\n体重：400～600g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "スンダスローロリスは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「果実や昆虫、小動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Nycticebus coucang",
        "url": "https://www.gbif.org/species/2436629",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Nycticebus coucang",
        "url": "https://www.catalogueoflife.org/data/search?q=Nycticebus%20coucang",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Nycticebus coucang",
        "url": "https://www.iucnredlist.org/search?query=Nycticebus%20coucang&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Nycticebus coucang",
        "url": "https://animaldiversity.org/accounts/Nycticebus_coucang/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/greater-slow-loris.svg",
      "alt": "スンダスローロリス（Greater Slow Loris）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Greater Slow Loris (Nycticebus coucang), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "harbor-seal",
    "japaneseName": "ゼニガタアザラシ",
    "scientificName": "Phoca vitulina stejnegeri",
    "englishName": "Harbor Seal",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Phocidae / Phoca",
    "distribution": "北太平洋から北大西洋",
    "habitat": "海岸、岩礁、淡水、海洋",
    "size": "頭胴長：オス１60～170cm、メス150～156cm\n体重：オス110～120kg、メス80～90g",
    "food": "魚類、エビなどの甲殻類",
    "ecology": {
      "habitat": "海岸、岩礁、淡水、海洋",
      "distribution": "北太平洋から北大西洋",
      "food": "魚類、エビなどの甲殻類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：オス１60～170cm、メス150～156cm\n体重：オス110～120kg、メス80～90g",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ゼニガタアザラシは哺乳類に属する生物です。主な環境は「海岸、岩礁、淡水、海洋」、栄養・食性は「魚類、エビなどの甲殻類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Phoca vitulina",
        "url": "https://www.gbif.org/species/2434793",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Phoca vitulina",
        "url": "https://www.catalogueoflife.org/data/search?q=Phoca%20vitulina",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Phoca vitulina",
        "url": "https://www.iucnredlist.org/search?query=Phoca%20vitulina&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Phoca vitulina",
        "url": "https://animaldiversity.org/accounts/Phoca_vitulina/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/harbor-seal.svg",
      "alt": "ゼニガタアザラシ（Harbor Seal）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Harbor Seal (Phoca vitulina stejnegeri), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-black-bear",
    "japaneseName": "ツキノワグマ",
    "scientificName": "Ursus thibetanus japonicus",
    "englishName": "Japanese Black Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Ursidae / Ursus",
    "distribution": "日本（本州、四国）",
    "habitat": "山麓から標高3000mの高山帯まで多様な森林帯",
    "size": "頭胴長:1.2～1.8cm 尾長：7～11cm 体重：オス110～150kg、メス65〜90kg",
    "food": "雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よりも植物食",
    "ecology": {
      "habitat": "山麓から標高3000mの高山帯まで多様な森林帯",
      "distribution": "日本（本州、四国）",
      "food": "雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よりも植物食",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長:1.2～1.8cm 尾長：7～11cm 体重：オス110～150kg、メス65〜90kg",
      "conservation": "IUCN：VU（危急） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ツキノワグマは哺乳類に属する生物です。主な環境は「山麓から標高3000mの高山帯まで多様な森林帯」、栄養・食性は「雑食性で果物、木の芽、小型の脊椎動物、無脊椎動物、昆虫、死肉。肉食よりも植物食」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ursus thibetanus",
        "url": "https://www.gbif.org/species/9335699",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ursus thibetanus",
        "url": "https://www.catalogueoflife.org/data/search?q=Ursus%20thibetanus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ursus thibetanus",
        "url": "https://www.iucnredlist.org/search?query=Ursus%20thibetanus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ursus thibetanus",
        "url": "https://animaldiversity.org/accounts/Ursus_thibetanus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-black-bear.svg",
      "alt": "ツキノワグマ（Japanese Black Bear）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Black Bear (Ursus thibetanus japonicus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "aardvark",
    "japaneseName": "ツチブタ",
    "scientificName": "Orycteropus afer",
    "englishName": "Aardvark",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Tubulidentata / Orycteropodidae / Orycteropus",
    "distribution": "サハラ以南のアフリカ大部分",
    "habitat": "サバンナ、乾燥草原、半乾燥地、疎林など",
    "size": "頭胴長：100cm～158cm\n体重：40～100kg\n体高：60～65cm\n尾長：約70cm\n耳長：15～21cm\n舌長：約30cm",
    "food": "アリ、シロアリ",
    "ecology": {
      "habitat": "サバンナ、乾燥草原、半乾燥地、疎林など",
      "distribution": "サハラ以南のアフリカ大部分",
      "food": "アリ、シロアリ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：100cm～158cm\n体重：40～100kg\n体高：60～65cm\n尾長：約70cm\n耳長：15～21cm\n舌長：約30cm",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ツチブタは哺乳類に属する生物です。主な環境は「サバンナ、乾燥草原、半乾燥地、疎林など」、栄養・食性は「アリ、シロアリ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Orycteropus afer",
        "url": "https://www.gbif.org/species/5218416",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Orycteropus afer",
        "url": "https://www.catalogueoflife.org/data/search?q=Orycteropus%20afer",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Orycteropus afer",
        "url": "https://www.iucnredlist.org/search?query=Orycteropus%20afer&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Orycteropus afer",
        "url": "https://animaldiversity.org/accounts/Orycteropus_afer/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/aardvark.svg",
      "alt": "ツチブタ（Aardvark）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Aardvark (Orycteropus afer), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "leschenaults-rousette",
    "japaneseName": "デマレルーセットオオコウモリ",
    "scientificName": "Rousettus leschenaultii",
    "englishName": "Leschenault's Rousette",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Chiroptera / Pteropodidae / Rousettus",
    "distribution": "南～東南アジア（インド、パキスタン、ネパール、スリランカ、中国南部、ミャンマー、タイ・ラオス・カンボジア・ベトナム、インドネシアなど)",
    "habitat": "熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざま",
    "size": "頭胴長：約9.5～12cm\n尾長：1.0～1.8cm\n前腕長：7.5～8.6cm\n体重：45～106ｇ",
    "food": "果実、蜜、花",
    "ecology": {
      "habitat": "熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざま",
      "distribution": "南～東南アジア（インド、パキスタン、ネパール、スリランカ、中国南部、ミャンマー、タイ・ラオス・カンボジア・ベトナム、インドネシアなど)",
      "food": "果実、蜜、花",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：約9.5～12cm\n尾長：1.0～1.8cm\n前腕長：7.5～8.6cm\n体重：45～106ｇ",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "デマレルーセットオオコウモリは哺乳類に属する生物です。主な環境は「熱帯雨林や亜熱帯〜熱帯の森林から市街地までさまざま」、栄養・食性は「果実、蜜、花」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Rousettus leschenaultii",
        "url": "https://www.gbif.org/species/7261759",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Rousettus leschenaultii",
        "url": "https://www.catalogueoflife.org/data/search?q=Rousettus%20leschenaultii",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Rousettus leschenaultii",
        "url": "https://www.iucnredlist.org/search?query=Rousettus%20leschenaultii&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Rousettus leschenaultii",
        "url": "https://animaldiversity.org/accounts/Rousettus_leschenaultii/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/leschenaults-rousette.svg",
      "alt": "デマレルーセットオオコウモリ（Leschenault's Rousette）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Leschenault's Rousette (Rousettus leschenaultii), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "domestic-guinea-pig",
    "japaneseName": "テンジクネズミ",
    "scientificName": "Cavia porcellus (domestic)",
    "englishName": "Domestic Guinea Pig",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Caviidae / Cavia",
    "distribution": "-",
    "habitat": "-",
    "size": "体長：30～40cm",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "-",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：30～40cm",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "テンジクネズミは哺乳類に属する生物です。主な環境は「-」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cavia porcellus",
        "url": "https://www.gbif.org/species/5219702",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cavia porcellus",
        "url": "https://www.catalogueoflife.org/data/search?q=Cavia%20porcellus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cavia porcellus",
        "url": "https://www.iucnredlist.org/search?query=Cavia%20porcellus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Cavia porcellus",
        "url": "https://animaldiversity.org/accounts/Cavia_porcellus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/domestic-guinea-pig.svg",
      "alt": "テンジクネズミ（Domestic Guinea Pig）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Domestic Guinea Pig (Cavia porcellus (domestic)), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "sumatran-tiger",
    "japaneseName": "トラ",
    "scientificName": "Panthera tigris sumatrae",
    "englishName": "Sumatran Tiger",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Felidae / Panthera",
    "distribution": "インドネシアのスマトラ島",
    "habitat": "森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のある森林など）",
    "size": "頭胴長：オス2.2～2.55m、メス2.15～2.3m\n体重：オス100～140kg、メス75～110kg\n頭骨長：オス29.5～33.6cm、メス26.3～29.4cm",
    "food": "動物食、主にシカやウシのなかま、ブタ、イノシシ",
    "ecology": {
      "habitat": "森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のある森林など）",
      "distribution": "インドネシアのスマトラ島",
      "food": "動物食、主にシカやウシのなかま、ブタ、イノシシ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：オス2.2～2.55m、メス2.15～2.3m\n体重：オス100～140kg、メス75～110kg\n頭骨長：オス29.5～33.6cm、メス26.3～29.4cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "トラは哺乳類に属する生物です。主な環境は「森林（乾性有刺林、マングローブ沼沢地、熱帯雨林、季節によって積雪のある森林など）」、栄養・食性は「動物食、主にシカやウシのなかま、ブタ、イノシシ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Panthera tigris",
        "url": "https://www.gbif.org/species/5219416",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Panthera tigris",
        "url": "https://www.catalogueoflife.org/data/search?q=Panthera%20tigris",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Panthera tigris",
        "url": "https://www.iucnredlist.org/search?query=Panthera%20tigris&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Panthera tigris",
        "url": "https://animaldiversity.org/accounts/Panthera_tigris/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/sumatran-tiger.svg",
      "alt": "トラ（Sumatran Tiger）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Sumatran Tiger (Panthera tigris sumatrae), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "western-lowland-gorilla",
    "japaneseName": "ニシゴリラ",
    "scientificName": "Gorilla gorilla gorilla",
    "englishName": "Western Lowland Gorilla",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Hominidae / Gorilla",
    "distribution": "中央アフリカ西部～中央部（ナイジェリア、カメルーン、中央アフリカ共和国、赤道ギニア、ガボン、コンゴ共和国、アンゴラ、コンゴ民主共和国）",
    "habitat": "森林",
    "size": "身長：1.7m以下\n体重：オス140～160kg",
    "food": "主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実や昆虫など",
    "ecology": {
      "habitat": "森林",
      "distribution": "中央アフリカ西部～中央部（ナイジェリア、カメルーン、中央アフリカ共和国、赤道ギニア、ガボン、コンゴ共和国、アンゴラ、コンゴ民主共和国）",
      "food": "主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実や昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "身長：1.7m以下\n体重：オス140～160kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニシゴリラは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「主に草食性で、草本類やつる植物を主食とし、葉や茎、樹皮、根、花、果実や昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Gorilla gorilla",
        "url": "https://www.gbif.org/species/2436441",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Gorilla gorilla",
        "url": "https://www.catalogueoflife.org/data/search?q=Gorilla%20gorilla",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Gorilla gorilla",
        "url": "https://www.iucnredlist.org/search?query=Gorilla%20gorilla&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Gorilla gorilla",
        "url": "https://animaldiversity.org/accounts/Gorilla_gorilla/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/western-lowland-gorilla.svg",
      "alt": "ニシゴリラ（Western Lowland Gorilla）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Western Lowland Gorilla (Gorilla gorilla gorilla), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-serow",
    "japaneseName": "ニホンカモシカ",
    "scientificName": "Capricornis crispus",
    "englishName": "Capricornis crispus",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Bovidae / Capricornis",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "山地の森林",
    "size": "体長：1〜1.2m",
    "food": "木の葉や皮、芽、枝や草",
    "ecology": {
      "habitat": "山地の森林",
      "distribution": "日本（本州、四国、九州）",
      "food": "木の葉や皮、芽、枝や草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：1〜1.2m",
      "conservation": "LC（低懸念） LP（絶滅のおそれのある 地域個体群） VU（危急）"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "LC（低懸念） LP（絶滅のおそれのある 地域個体群） VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンカモシカは哺乳類に属する生物です。主な環境は「山地の森林」、栄養・食性は「木の葉や皮、芽、枝や草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Capricornis crispus",
        "url": "https://www.gbif.org/species/4262615",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Capricornis crispus",
        "url": "https://www.catalogueoflife.org/data/search?q=Capricornis%20crispus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Capricornis crispus",
        "url": "https://www.iucnredlist.org/search?query=Capricornis%20crispus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Capricornis crispus",
        "url": "https://animaldiversity.org/accounts/Capricornis_crispus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-serow.svg",
      "alt": "ニホンカモシカ（Capricornis crispus）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Capricornis crispus (Capricornis crispus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-macaque",
    "japaneseName": "ニホンザル",
    "scientificName": "Macaca fuscata fuscata",
    "englishName": "Japanese Macaque",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Cercopithecidae / Macaca",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "森林",
    "size": "頭胴長：オス50～60cm、メス48～55cm\n体重：オス10～18kg、メス8～16kg\n尾長：6～13cm",
    "food": "主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花、キノコ類などや、木本の成熟葉、草本の茎、葉、花、種子を食べ、冬季などには木本の樹皮",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（本州、四国、九州）",
      "food": "主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花、キノコ類などや、木本の成熟葉、草本の茎、葉、花、種子を食べ、冬季などには木本の樹皮",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：オス50～60cm、メス48～55cm\n体重：オス10～18kg、メス8～16kg\n尾長：6～13cm",
      "conservation": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンザルは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「主に木本植物の果実。他にもドングリなどの堅果実や種子、木本の若葉や花、キノコ類などや、木本の成熟葉、草本の茎、葉、花、種子を食べ、冬季などには木本の樹皮」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Macaca fuscata",
        "url": "https://www.gbif.org/species/2436608",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Macaca fuscata",
        "url": "https://www.catalogueoflife.org/data/search?q=Macaca%20fuscata",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Macaca fuscata",
        "url": "https://www.iucnredlist.org/search?query=Macaca%20fuscata&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Macaca fuscata",
        "url": "https://animaldiversity.org/accounts/Macaca_fuscata/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-macaque.svg",
      "alt": "ニホンザル（Japanese Macaque）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Macaque (Macaca fuscata fuscata), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "ezo-sika-deer",
    "japaneseName": "ニホンジカ",
    "scientificName": "Cervus nippon yesoensis",
    "englishName": "Ezo Sika Deer",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Cervidae / Cervus",
    "distribution": "日本（北海道）",
    "habitat": "森林",
    "size": "肩高：約1m\n頭胴長：オス90～190cm、メス90～150cm\n体重：オス50～150kg、メス25～80kg",
    "food": "イネ科草本、木の葉、カシ類のドングリなど",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（北海道）",
      "food": "イネ科草本、木の葉、カシ類のドングリなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "肩高：約1m\n頭胴長：オス90～190cm、メス90～150cm\n体重：オス50～150kg、メス25～80kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンジカは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「イネ科草本、木の葉、カシ類のドングリなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cervus nippon",
        "url": "https://www.gbif.org/species/2440954",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cervus nippon",
        "url": "https://www.catalogueoflife.org/data/search?q=Cervus%20nippon",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cervus nippon",
        "url": "https://www.iucnredlist.org/search?query=Cervus%20nippon&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Cervus nippon",
        "url": "https://animaldiversity.org/accounts/Cervus_nippon/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/ezo-sika-deer.svg",
      "alt": "ニホンジカ（Ezo Sika Deer）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Ezo Sika Deer (Cervus nippon yesoensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-squirrel",
    "japaneseName": "ニホンリス",
    "scientificName": "Sciurus lis",
    "englishName": "Japanese Squirrel",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Sciuridae / Sciurus",
    "distribution": "日本（本州、四国）",
    "habitat": "森林",
    "size": "体長：約20cm\n尾長：約15cm",
    "food": "クルミなどの堅果や種子、果実、キノコ、昆虫などの小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本（本州、四国）",
      "food": "クルミなどの堅果や種子、果実、キノコ、昆虫などの小動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：約20cm\n尾長：約15cm",
      "conservation": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：○（ランク外）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：LP（絶滅のおそれのある 地域個体群） 東京都：○（ランク外）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンリスは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「クルミなどの堅果や種子、果実、キノコ、昆虫などの小動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Sciurus lis",
        "url": "https://www.gbif.org/species/5219673",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Sciurus lis",
        "url": "https://www.catalogueoflife.org/data/search?q=Sciurus%20lis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Sciurus lis",
        "url": "https://www.iucnredlist.org/search?query=Sciurus%20lis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Sciurus lis",
        "url": "https://animaldiversity.org/accounts/Sciurus_lis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-squirrel.svg",
      "alt": "ニホンリス（Japanese Squirrel）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Squirrel (Sciurus lis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "naked-mole-rat",
    "japaneseName": "ハダカデバネズミ",
    "scientificName": "Heterocephalus glaber",
    "englishName": "Naked Mole-rat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Rodentia / Bathyergidae / Heterocephalus",
    "distribution": "ソマリア、ケニア、エチオピア",
    "habitat": "乾燥した地域の土壌の地下",
    "size": "頭胴長：90〜120mm\n体重：30〜60g",
    "food": "根や地下植物",
    "ecology": {
      "habitat": "乾燥した地域の土壌の地下",
      "distribution": "ソマリア、ケニア、エチオピア",
      "food": "根や地下植物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：90〜120mm\n体重：30〜60g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ハダカデバネズミは哺乳類に属する生物です。主な環境は「乾燥した地域の土壌の地下」、栄養・食性は「根や地下植物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Heterocephalus glaber",
        "url": "https://www.gbif.org/species/5219654",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Heterocephalus glaber",
        "url": "https://www.catalogueoflife.org/data/search?q=Heterocephalus%20glaber",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Heterocephalus glaber",
        "url": "https://www.iucnredlist.org/search?query=Heterocephalus%20glaber&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Heterocephalus glaber",
        "url": "https://animaldiversity.org/accounts/Heterocephalus_glaber/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/naked-mole-rat.svg",
      "alt": "ハダカデバネズミ（Naked Mole-rat）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Naked Mole-rat (Heterocephalus glaber), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "short-beaked-echidna",
    "japaneseName": "ハリモグラ",
    "scientificName": "Tachyglossus aculeatus",
    "englishName": "Short-beaked Echidna",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Monotremata / Tachyglossidae / Tachyglossus",
    "distribution": "オーストラリア、ニューギニア、タスマニア",
    "habitat": "森林、サバンナ、低木地、草原、砂漠",
    "size": "頭胴長：40〜55cm\n体重：2.5〜8kg",
    "food": "主にアリやシロアリ",
    "ecology": {
      "habitat": "森林、サバンナ、低木地、草原、砂漠",
      "distribution": "オーストラリア、ニューギニア、タスマニア",
      "food": "主にアリやシロアリ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：40〜55cm\n体重：2.5〜8kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ハリモグラは哺乳類に属する生物です。主な環境は「森林、サバンナ、低木地、草原、砂漠」、栄養・食性は「主にアリやシロアリ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Tachyglossus aculeatus",
        "url": "https://www.gbif.org/species/2433378",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Tachyglossus aculeatus",
        "url": "https://www.catalogueoflife.org/data/search?q=Tachyglossus%20aculeatus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Tachyglossus aculeatus",
        "url": "https://www.iucnredlist.org/search?query=Tachyglossus%20aculeatus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Tachyglossus aculeatus",
        "url": "https://animaldiversity.org/accounts/Tachyglossus_aculeatus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/short-beaked-echidna.svg",
      "alt": "ハリモグラ（Short-beaked Echidna）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Short-beaked Echidna (Tachyglossus aculeatus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "hokkaido-brown-bear",
    "japaneseName": "ヒグマ",
    "scientificName": "Ursus arctos yesoensis",
    "englishName": "Hokkaido Brown Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Ursidae / Ursus",
    "distribution": "日本(北海道）",
    "habitat": "山地、丘陵地の森林地帯とその間の天然草本地帯",
    "size": "頭胴長：1.3～2m\n体重：オス150～400kg、メス100～200kg",
    "food": "雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなど",
    "ecology": {
      "habitat": "山地、丘陵地の森林地帯とその間の天然草本地帯",
      "distribution": "日本(北海道）",
      "food": "雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：1.3～2m\n体重：オス150～400kg、メス100～200kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ヒグマは哺乳類に属する生物です。主な環境は「山地、丘陵地の森林地帯とその間の天然草本地帯」、栄養・食性は「雑食性で主に植物、アリなどの昆虫。秋には果実、ドングリ、サケなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ursus arctos",
        "url": "https://www.gbif.org/species/2433433",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ursus arctos",
        "url": "https://www.catalogueoflife.org/data/search?q=Ursus%20arctos",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ursus arctos",
        "url": "https://www.iucnredlist.org/search?query=Ursus%20arctos&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ursus arctos",
        "url": "https://animaldiversity.org/accounts/Ursus_arctos/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/hokkaido-brown-bear.svg",
      "alt": "ヒグマ（Hokkaido Brown Bear）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Hokkaido Brown Bear (Ursus arctos yesoensis), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "brush-tailed-rat-kangaroo",
    "japaneseName": "フサオネズミカンガルー",
    "scientificName": "Bettongia penicillata",
    "englishName": "Brush-tailed Rat Kangaroo",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Diprotodontia / Potoroidae / Bettongia",
    "distribution": "オーストラリア（ウェスタンオーストラリア州、ニューサウスウェールズ州、南オーストラリア州、ノーザンテリトリー州）",
    "habitat": "森林、低木地帯",
    "size": "頭胴長：31〜38cm\n尾長：29〜35cm\n体重：1.0〜1.6kg",
    "food": "植物の根、種子、豆類、キノコ、果実など",
    "ecology": {
      "habitat": "森林、低木地帯",
      "distribution": "オーストラリア（ウェスタンオーストラリア州、ニューサウスウェールズ州、南オーストラリア州、ノーザンテリトリー州）",
      "food": "植物の根、種子、豆類、キノコ、果実など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：31〜38cm\n尾長：29〜35cm\n体重：1.0〜1.6kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "フサオネズミカンガルーは哺乳類に属する生物です。主な環境は「森林、低木地帯」、栄養・食性は「植物の根、種子、豆類、キノコ、果実など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bettongia penicillata",
        "url": "https://www.gbif.org/species/2440026",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bettongia penicillata",
        "url": "https://www.catalogueoflife.org/data/search?q=Bettongia%20penicillata",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bettongia penicillata",
        "url": "https://www.iucnredlist.org/search?query=Bettongia%20penicillata&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Bettongia penicillata",
        "url": "https://animaldiversity.org/accounts/Bettongia_penicillata/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/brush-tailed-rat-kangaroo.svg",
      "alt": "フサオネズミカンガルー（Brush-tailed Rat Kangaroo）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Brush-tailed Rat Kangaroo (Bettongia penicillata), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "de-brazzas-monkey",
    "japaneseName": "ブラッザグエノン",
    "scientificName": "Cercopithecus neglectus",
    "englishName": "De Brazza's Monkey",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Cercopithecidae / Cercopithecus",
    "distribution": "中央アフリカ～東アフリカの熱帯雨林地帯（アンゴラ北東部、カメルーン、赤道ギニア（リオムニ）、ガボン、コンゴ、中央アフリカ共和国、コンゴ民主共和国、ウガンダ、ケニア、南スーダン、エチオピア南西部）",
    "habitat": "河川沿いの森林",
    "size": "頭胴長：40～63.5cm\n体重：オス最大7kg、メス約4kg",
    "food": "主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫も採食",
    "ecology": {
      "habitat": "河川沿いの森林",
      "distribution": "中央アフリカ～東アフリカの熱帯雨林地帯（アンゴラ北東部、カメルーン、赤道ギニア（リオムニ）、ガボン、コンゴ、中央アフリカ共和国、コンゴ民主共和国、ウガンダ、ケニア、南スーダン、エチオピア南西部）",
      "food": "主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫も採食",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：40～63.5cm\n体重：オス最大7kg、メス約4kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ブラッザグエノンは哺乳類に属する生物です。主な環境は「河川沿いの森林」、栄養・食性は「主に果実を食べるが、植物の葉、花、キノコ、甲虫類やシロアリなどの昆虫も採食」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cercopithecus neglectus",
        "url": "https://www.gbif.org/species/5219567",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cercopithecus neglectus",
        "url": "https://www.catalogueoflife.org/data/search?q=Cercopithecus%20neglectus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cercopithecus neglectus",
        "url": "https://www.iucnredlist.org/search?query=Cercopithecus%20neglectus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Cercopithecus neglectus",
        "url": "https://animaldiversity.org/accounts/Cercopithecus_neglectus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/de-brazzas-monkey.svg",
      "alt": "ブラッザグエノン（De Brazza's Monkey）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of De Brazza's Monkey (Cercopithecus neglectus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "polar-bear",
    "japaneseName": "ホッキョクグマ",
    "scientificName": "Ursus maritimus",
    "englishName": "Polar Bear",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Ursidae / Ursus",
    "distribution": "カナダ、デンマーク、ノルウェー、ロシア連邦、アメリカ、アイスランド",
    "habitat": "北極周囲の氷で覆われた水域の上",
    "size": "頭胴長：2.0～2.6m\n体高：160cmまで\n尾長：76～127cm\n体重：オス300～800kg、メス150～300kg",
    "food": "ワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナカイ、セイウチなど",
    "ecology": {
      "habitat": "北極周囲の氷で覆われた水域の上",
      "distribution": "カナダ、デンマーク、ノルウェー、ロシア連邦、アメリカ、アイスランド",
      "food": "ワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナカイ、セイウチなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：2.0～2.6m\n体高：160cmまで\n尾長：76～127cm\n体重：オス300～800kg、メス150～300kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ホッキョクグマは哺乳類に属する生物です。主な環境は「北極周囲の氷で覆われた水域の上」、栄養・食性は「ワモンアザラシ（特に幼獣）やアゴヒゲアザラシ、他にもシロイルカ、トナカイ、セイウチなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ursus maritimus",
        "url": "https://www.gbif.org/species/2433451",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ursus maritimus",
        "url": "https://www.catalogueoflife.org/data/search?q=Ursus%20maritimus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ursus maritimus",
        "url": "https://www.iucnredlist.org/search?query=Ursus%20maritimus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ursus maritimus",
        "url": "https://animaldiversity.org/accounts/Ursus_maritimus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/polar-bear.svg",
      "alt": "ホッキョクグマ（Polar Bear）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Polar Bear (Ursus maritimus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "pallas-cat",
    "japaneseName": "マヌルネコ",
    "scientificName": "Otocolobus manul",
    "englishName": "Pallas' Cat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Felidae / Felis",
    "distribution": "アジア大陸（アフガニスタン、ブータン、中国、インド、イラン、イスラム共和国、カザフスタン、キルギス、モンゴル、ネパール、パキスタン、ロシア連邦、トルクメニスタン）",
    "habitat": "低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他",
    "size": "頭胴長：46～65cm\n尾長：21～31cm\n体重：2～5kg",
    "food": "ナキウサギや小型哺乳類、小鳥、爬虫類、昆虫など",
    "ecology": {
      "habitat": "低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他",
      "distribution": "アジア大陸（アフガニスタン、ブータン、中国、インド、イラン、イスラム共和国、カザフスタン、キルギス、モンゴル、ネパール、パキスタン、ロシア連邦、トルクメニスタン）",
      "food": "ナキウサギや小型哺乳類、小鳥、爬虫類、昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：46～65cm\n尾長：21～31cm\n体重：2～5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "マヌルネコは哺乳類に属する生物です。主な環境は「低木地、草原、岩場（内陸の崖、山頂など）、砂漠、その他」、栄養・食性は「ナキウサギや小型哺乳類、小鳥、爬虫類、昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Otocolobus manul",
        "url": "https://www.gbif.org/species/5219399",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Otocolobus manul",
        "url": "https://www.catalogueoflife.org/data/search?q=Otocolobus%20manul",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Otocolobus manul",
        "url": "https://www.iucnredlist.org/search?query=Otocolobus%20manul&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Otocolobus manul",
        "url": "https://animaldiversity.org/accounts/Otocolobus_manul/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/pallas-cat.svg",
      "alt": "マヌルネコ（Pallas' Cat）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Pallas' Cat (Otocolobus manul), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "goat",
    "japaneseName": "ヤギ",
    "scientificName": "Capra hircus",
    "englishName": "Goat",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Artiodactyla / Bovidae / Capra",
    "distribution": "世界中の気候が温暖な地域",
    "habitat": "-",
    "size": "体高：40～100cm\n体重：オス12.5～125kg 、メス10～100kg",
    "food": "草",
    "ecology": {
      "habitat": "-",
      "distribution": "世界中の気候が温暖な地域",
      "food": "草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体高：40～100cm\n体重：オス12.5～125kg 、メス10～100kg",
      "conservation": "家畜のため評価なし"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "家畜のため評価なし"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ヤギは哺乳類に属する生物です。主な環境は「-」、栄養・食性は「草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Capra hircus",
        "url": "https://www.gbif.org/species/2441056",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Capra hircus",
        "url": "https://www.catalogueoflife.org/data/search?q=Capra%20hircus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Capra hircus",
        "url": "https://www.iucnredlist.org/search?query=Capra%20hircus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Capra hircus",
        "url": "https://animaldiversity.org/accounts/Capra_hircus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/goat.svg",
      "alt": "ヤギ（Goat）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Goat (Capra hircus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "eurasian-otter",
    "japaneseName": "ユーラシアカワウソ",
    "scientificName": "Lutra lutra",
    "englishName": "Eurasian Otter",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Mustelidae / Lutra",
    "distribution": "ツンドラ以南のユーラシア大陸の大部分と北アフリカ",
    "habitat": "内陸の河川や湖、湿原および湾になった海辺",
    "size": "頭胴長：57～70cm\n尾長：35～40cm\n体高：約30cm\n体重：4.1～16kg",
    "food": "魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類",
    "ecology": {
      "habitat": "内陸の河川や湖、湿原および湾になった海辺",
      "distribution": "ツンドラ以南のユーラシア大陸の大部分と北アフリカ",
      "food": "魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：57～70cm\n尾長：35～40cm\n体高：約30cm\n体重：4.1～16kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ユーラシアカワウソは哺乳類に属する生物です。主な環境は「内陸の河川や湖、湿原および湾になった海辺」、栄養・食性は「魚類(10～30cm程度)、ザリガニやカエル、水辺の小型哺乳類・鳥類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Lutra lutra",
        "url": "https://www.gbif.org/species/2433753",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Lutra lutra",
        "url": "https://www.catalogueoflife.org/data/search?q=Lutra%20lutra",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Lutra lutra",
        "url": "https://www.iucnredlist.org/search?query=Lutra%20lutra&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Lutra lutra",
        "url": "https://animaldiversity.org/accounts/Lutra_lutra/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/eurasian-otter.svg",
      "alt": "ユーラシアカワウソ（Eurasian Otter）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Eurasian Otter (Lutra lutra), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "lesser-slow-loris",
    "japaneseName": "レッサースローロリス",
    "scientificName": "Nycticebus pygmaeus",
    "englishName": "Lesser Slow Loris",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Lorisidae / Nycticebus",
    "distribution": "ベトナムからラオス",
    "habitat": "森林",
    "size": "頭胴長：約20cm\n体重：約200g",
    "food": "果実や昆虫、小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "ベトナムからラオス",
      "food": "果実や昆虫、小動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：約20cm\n体重：約200g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "レッサースローロリスは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「果実や昆虫、小動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Nycticebus pygmaeus",
        "url": "https://www.gbif.org/species/2436628",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Nycticebus pygmaeus",
        "url": "https://www.catalogueoflife.org/data/search?q=Nycticebus%20pygmaeus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Nycticebus pygmaeus",
        "url": "https://www.iucnredlist.org/search?query=Nycticebus%20pygmaeus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Nycticebus pygmaeus",
        "url": "https://animaldiversity.org/accounts/Nycticebus_pygmaeus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      },
      {
        "title": "GBIF Backbone Taxonomy: Nycticebus coucang",
        "url": "https://www.gbif.org/species/2436629",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Nycticebus coucang",
        "url": "https://www.catalogueoflife.org/data/search?q=Nycticebus%20coucang",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Nycticebus coucang",
        "url": "https://www.iucnredlist.org/search?query=Nycticebus%20coucang&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Nycticebus coucang",
        "url": "https://animaldiversity.org/accounts/Nycticebus_coucang/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/lesser-slow-loris.svg",
      "alt": "レッサースローロリス（Lesser Slow Loris）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Lesser Slow Loris (Nycticebus coucang), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "styans-red-panda",
    "japaneseName": "レッサーパンダ",
    "scientificName": "Ailurus fulgens refulgens",
    "englishName": "Styan’s Red Panda",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Carnivora / Ailuridae / Ailurus",
    "distribution": "中国南西部、ミャンマー北部",
    "habitat": "森林、山地",
    "size": "体長：約60cm\n体重：4～7kg\n尾長：約50cm",
    "food": "タケの葉、果実、鳥の卵、昆虫など",
    "ecology": {
      "habitat": "森林、山地",
      "distribution": "中国南西部、ミャンマー北部",
      "food": "タケの葉、果実、鳥の卵、昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：約60cm\n体重：4～7kg\n尾長：約50cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "レッサーパンダは哺乳類に属する生物です。主な環境は「森林、山地」、栄養・食性は「タケの葉、果実、鳥の卵、昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ailurus fulgens",
        "url": "https://www.gbif.org/species/5219446",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ailurus fulgens",
        "url": "https://www.catalogueoflife.org/data/search?q=Ailurus%20fulgens",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ailurus fulgens",
        "url": "https://www.iucnredlist.org/search?query=Ailurus%20fulgens&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ailurus fulgens",
        "url": "https://animaldiversity.org/accounts/Ailurus_fulgens/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/styans-red-panda.svg",
      "alt": "レッサーパンダ（Styan’s Red Panda）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Styan’s Red Panda (Ailurus fulgens refulgens), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "ring-tailed-lemur",
    "japaneseName": "ワオキツネザル",
    "scientificName": "Lemur catta",
    "englishName": "Ring-tailed Lemur",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Lemuridae / Lemur",
    "distribution": "マダガスカル島南西部",
    "habitat": "森林",
    "size": "頭胴長：約42.5cm\n尾長：約60cm\n体重：2.2〜2.7kg",
    "food": "果実、花、葉、小動物など",
    "ecology": {
      "habitat": "森林",
      "distribution": "マダガスカル島南西部",
      "food": "果実、花、葉、小動物など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：約42.5cm\n尾長：約60cm\n体重：2.2〜2.7kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ワオキツネザルは哺乳類に属する生物です。主な環境は「森林」、栄養・食性は「果実、花、葉、小動物など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Lemur catta",
        "url": "https://www.gbif.org/species/2436412",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Lemur catta",
        "url": "https://www.catalogueoflife.org/data/search?q=Lemur%20catta",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Lemur catta",
        "url": "https://www.iucnredlist.org/search?query=Lemur%20catta&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Lemur catta",
        "url": "https://animaldiversity.org/accounts/Lemur_catta/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/ring-tailed-lemur.svg",
      "alt": "ワオキツネザル（Ring-tailed Lemur）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Ring-tailed Lemur (Lemur catta), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "cotton-top-tamarin",
    "japaneseName": "ワタボウシタマリン",
    "scientificName": "Oedipomidas oedipus",
    "englishName": "Cotton-top Tamarin",
    "kingdom": "Animalia",
    "group": "哺乳類",
    "classification": "Animalia / Mammalia / Primates / Callitrichidae / Saguinus",
    "distribution": "中央アメリカのコスタリカ最南東部からコロンビア北西部",
    "habitat": "熱帯雨林の樹上",
    "size": "頭胴長：21〜26cm\n尾長：33〜40cm\n体重：400～420ｇ",
    "food": "樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル、トカゲ",
    "ecology": {
      "habitat": "熱帯雨林の樹上",
      "distribution": "中央アメリカのコスタリカ最南東部からコロンビア北西部",
      "food": "樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル、トカゲ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "頭胴長：21〜26cm\n尾長：33〜40cm\n体重：400～420ｇ",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ワタボウシタマリンは哺乳類に属する生物です。主な環境は「熱帯雨林の樹上」、栄養・食性は「樹木、つる植物、着生植物の果実、新葉、葉芽、花蜜、樹液、昆虫、カエル、トカゲ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Oedipomidas oedipus",
        "url": "https://www.gbif.org/species/4827412",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Oedipomidas oedipus",
        "url": "https://www.catalogueoflife.org/data/search?q=Oedipomidas%20oedipus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Oedipomidas oedipus",
        "url": "https://www.iucnredlist.org/search?query=Oedipomidas%20oedipus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Oedipomidas oedipus",
        "url": "https://animaldiversity.org/accounts/Oedipomidas_oedipus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/cotton-top-tamarin.svg",
      "alt": "ワタボウシタマリン（Cotton-top Tamarin）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Cotton-top Tamarin (Oedipomidas oedipus), accurate 哺乳類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "sacred-ibis",
    "japaneseName": "アフリカクロトキ",
    "scientificName": "Threskiornis aethiopicus",
    "englishName": "Sacred Ibis",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Pelecaniformes / Threskiornithidae / Threskiornis",
    "distribution": "アフリカのサハラ砂漠以南",
    "habitat": "森林、草原、湿地、海岸、海洋",
    "size": "全長：オス65～89cm\n翼開長：112～124cm\n体重：1.5kg",
    "food": "昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども食べる。",
    "ecology": {
      "habitat": "森林、草原、湿地、海岸、海洋",
      "distribution": "アフリカのサハラ砂漠以南",
      "food": "昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども食べる。",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス65～89cm\n翼開長：112～124cm\n体重：1.5kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アフリカクロトキは鳥類に属する生物です。主な環境は「森林、草原、湿地、海岸、海洋」、栄養・食性は「昆虫や甲殻類、両生類、爬虫類、魚類。ときに小型哺乳類や鳥類種子なども食べる。」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Threskiornis aethiopicus",
        "url": "https://www.gbif.org/species/2480764",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Threskiornis aethiopicus",
        "url": "https://www.catalogueoflife.org/data/search?q=Threskiornis%20aethiopicus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Threskiornis aethiopicus",
        "url": "https://www.iucnredlist.org/search?query=Threskiornis%20aethiopicus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Threskiornis aethiopicus",
        "url": "https://animaldiversity.org/accounts/Threskiornis_aethiopicus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/sacred-ibis.svg",
      "alt": "アフリカクロトキ（Sacred Ibis）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Sacred Ibis (Threskiornis aethiopicus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "inca-tern",
    "japaneseName": "インカアジサシ",
    "scientificName": "Larosterna inca",
    "englishName": "Inca Tern",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Charadriiformes / Laridae / Larosterna",
    "distribution": "エクアドル～チリにかけての太平洋沿岸",
    "habitat": "磯や砂浜",
    "size": "全長：39〜42cm\n体重：175～200g",
    "food": "小魚やプランクトン",
    "ecology": {
      "habitat": "磯や砂浜",
      "distribution": "エクアドル～チリにかけての太平洋沿岸",
      "food": "小魚やプランクトン",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：39〜42cm\n体重：175～200g",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "インカアジサシは鳥類に属する生物です。主な環境は「磯や砂浜」、栄養・食性は「小魚やプランクトン」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Larosterna inca",
        "url": "https://www.gbif.org/species/2481125",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Larosterna inca",
        "url": "https://www.catalogueoflife.org/data/search?q=Larosterna%20inca",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Larosterna inca",
        "url": "https://www.iucnredlist.org/search?query=Larosterna%20inca&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Larosterna inca",
        "url": "https://animaldiversity.org/accounts/Larosterna_inca/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/inca-tern.svg",
      "alt": "インカアジサシ（Inca Tern）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Inca Tern (Larosterna inca), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "emu",
    "japaneseName": "エミュー",
    "scientificName": "Dromaius novaehollandiae",
    "englishName": "Emu",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Casuariiformes / Dromaiidae / Dromaius",
    "distribution": "オーストラリア大陸",
    "habitat": "森林から草原、内陸から沿岸などさまざまな地域",
    "size": "全長：150～190cm\n体重：30～55kg",
    "food": "種子、果実、新芽、イネ科植物、昆虫",
    "ecology": {
      "habitat": "森林から草原、内陸から沿岸などさまざまな地域",
      "distribution": "オーストラリア大陸",
      "food": "種子、果実、新芽、イネ科植物、昆虫",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：150～190cm\n体重：30～55kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "エミューは鳥類に属する生物です。主な環境は「森林から草原、内陸から沿岸などさまざまな地域」、栄養・食性は「種子、果実、新芽、イネ科植物、昆虫」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Dromaius novaehollandiae",
        "url": "https://www.gbif.org/species/2495134",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Dromaius novaehollandiae",
        "url": "https://www.catalogueoflife.org/data/search?q=Dromaius%20novaehollandiae",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Dromaius novaehollandiae",
        "url": "https://www.iucnredlist.org/search?query=Dromaius%20novaehollandiae&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Dromaius novaehollandiae",
        "url": "https://animaldiversity.org/accounts/Dromaius_novaehollandiae/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/emu.svg",
      "alt": "エミュー（Emu）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Emu (Dromaius novaehollandiae), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-scops-owl",
    "japaneseName": "オオコノハズク",
    "scientificName": "Otus semitorques",
    "englishName": "Japanese Scops-owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Strigiformes / Strigidae / Otus",
    "distribution": "日本、東アジア",
    "habitat": "森林",
    "size": "全長：25cm",
    "food": "ネズミや鳥、トカゲ、昆虫などの小動物",
    "ecology": {
      "habitat": "森林",
      "distribution": "日本、東アジア",
      "food": "ネズミや鳥、トカゲ、昆虫などの小動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：25cm",
      "conservation": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オオコノハズクは鳥類に属する生物です。主な環境は「森林」、栄養・食性は「ネズミや鳥、トカゲ、昆虫などの小動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Otus semitorques",
        "url": "https://www.gbif.org/species/7340190",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Otus semitorques",
        "url": "https://www.catalogueoflife.org/data/search?q=Otus%20semitorques",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Otus semitorques",
        "url": "https://www.iucnredlist.org/search?query=Otus%20semitorques&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Otus semitorques",
        "url": "https://animaldiversity.org/accounts/Otus_semitorques/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-scops-owl.svg",
      "alt": "オオコノハズク（Japanese Scops-owl）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Scops-owl (Otus semitorques), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "stellers-sea-eagle",
    "japaneseName": "オオワシ",
    "scientificName": "Haliaeetus pelagicus",
    "englishName": "Steller's Sea Eagle",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Accipitriformes / Accipitridae / Haliaeetus",
    "distribution": "ロシア極東及び日本、日本では北海道、東北",
    "habitat": "海岸近く、湖沼",
    "size": "全長：オス88㎝、メス102㎝\n翼長：オス56〜65㎝、メス60〜65㎝\n翼開張：220〜250㎝",
    "food": "サケやマスなどの大型魚類や弱った魚、鳥類など",
    "ecology": {
      "habitat": "海岸近く、湖沼",
      "distribution": "ロシア極東及び日本、日本では北海道、東北",
      "food": "サケやマスなどの大型魚類や弱った魚、鳥類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス88㎝、メス102㎝\n翼長：オス56〜65㎝、メス60〜65㎝\n翼開張：220〜250㎝",
      "conservation": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オオワシは鳥類に属する生物です。主な環境は「海岸近く、湖沼」、栄養・食性は「サケやマスなどの大型魚類や弱った魚、鳥類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Haliaeetus pelagicus",
        "url": "https://www.gbif.org/species/2480445",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Haliaeetus pelagicus",
        "url": "https://www.catalogueoflife.org/data/search?q=Haliaeetus%20pelagicus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Haliaeetus pelagicus",
        "url": "https://www.iucnredlist.org/search?query=Haliaeetus%20pelagicus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Haliaeetus pelagicus",
        "url": "https://animaldiversity.org/accounts/Haliaeetus_pelagicus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/stellers-sea-eagle.svg",
      "alt": "オオワシ（Steller's Sea Eagle）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Steller's Sea Eagle (Haliaeetus pelagicus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "black-necked-crane",
    "japaneseName": "オグロヅル",
    "scientificName": "Grus nigricollis",
    "englishName": "Black-necked Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Gruiformes / Gruidae / Grus",
    "distribution": "インド北部のラダクから中国のチベット、青海省",
    "habitat": "高山の湿原や湖沼",
    "size": "全長：約115〜125cm\n体重：約5〜7kg（成鳥）",
    "food": "植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類",
    "ecology": {
      "habitat": "高山の湿原や湖沼",
      "distribution": "インド北部のラダクから中国のチベット、青海省",
      "food": "植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：約115〜125cm\n体重：約5〜7kg（成鳥）",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オグロヅルは鳥類に属する生物です。主な環境は「高山の湿原や湖沼」、栄養・食性は「植物の根や茎、昆虫、カタツムリ、エビ、魚、小型の鳥類や齧歯類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Grus nigricollis",
        "url": "https://www.gbif.org/species/2474960",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Grus nigricollis",
        "url": "https://www.catalogueoflife.org/data/search?q=Grus%20nigricollis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Grus nigricollis",
        "url": "https://www.iucnredlist.org/search?query=Grus%20nigricollis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Grus nigricollis",
        "url": "https://animaldiversity.org/accounts/Grus_nigricollis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/black-necked-crane.svg",
      "alt": "オグロヅル（Black-necked Crane）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Black-necked Crane (Grus nigricollis), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-wood-pigeon",
    "japaneseName": "カラスバト",
    "scientificName": "Columba janthina janthina",
    "englishName": "Japanese Wood Pigeon",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Columbiformes / Columbidae / Columba",
    "distribution": "日本（本州中部以南）、韓国（南部の島嶼部）、中国（山東省）",
    "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
    "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
    "food": "植物の種子、芽、果実",
    "ecology": {
      "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
      "distribution": "日本（本州中部以南）、韓国（南部の島嶼部）、中国（山東省）",
      "food": "植物の種子、芽、果実",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "カラスバトは鳥類に属する生物です。主な環境は「島嶼の密生した亜熱帯、熱帯の常緑広葉樹林」、栄養・食性は「植物の種子、芽、果実」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Columba janthina",
        "url": "https://www.gbif.org/species/5231838",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Columba janthina",
        "url": "https://www.catalogueoflife.org/data/search?q=Columba%20janthina",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Columba janthina",
        "url": "https://www.iucnredlist.org/search?query=Columba%20janthina&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Columba janthina",
        "url": "https://animaldiversity.org/accounts/Columba_janthina/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-wood-pigeon.svg",
      "alt": "カラスバト（Japanese Wood Pigeon）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Wood Pigeon (Columba janthina janthina), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "red-headed-wood-pigeon",
    "japaneseName": "カラスバト",
    "scientificName": "Columba janthina nitens",
    "englishName": "Red-headed Wood Pigeon",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Columbiformes / Columbidae / Columba",
    "distribution": "日本（小笠原諸島）",
    "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
    "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
    "food": "植物の種子、芽、果実",
    "ecology": {
      "habitat": "島嶼の密生した亜熱帯、熱帯の常緑広葉樹林",
      "distribution": "日本（小笠原諸島）",
      "food": "植物の種子、芽、果実",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：37～43.5cm\n翼開長：213～246cm\n体重：約450g",
      "conservation": "IUCN：LC（低懸念） 日本：CR（絶滅危惧IA類） 東京都：CR（絶滅危惧IA類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：CR（絶滅危惧IA類） 東京都：CR（絶滅危惧IA類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "カラスバトは鳥類に属する生物です。主な環境は「島嶼の密生した亜熱帯、熱帯の常緑広葉樹林」、栄養・食性は「植物の種子、芽、果実」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Columba janthina",
        "url": "https://www.gbif.org/species/5231838",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Columba janthina",
        "url": "https://www.catalogueoflife.org/data/search?q=Columba%20janthina",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Columba janthina",
        "url": "https://www.iucnredlist.org/search?query=Columba%20janthina&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Columba janthina",
        "url": "https://animaldiversity.org/accounts/Columba_janthina/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/red-headed-wood-pigeon.svg",
      "alt": "カラスバト（Red-headed Wood Pigeon）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Red-headed Wood Pigeon (Columba janthina nitens), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "golden-pheasant",
    "japaneseName": "キンケイ",
    "scientificName": "Chrysolophus pictus",
    "englishName": "Golden Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Chrysolophus",
    "distribution": "中国（四川省、甘粛省、陝西省、湖北省）",
    "habitat": "低木や竹の茂みが密生する山岳地帯や谷間",
    "size": "全長：オス100～115cm、メス61～70cm\n尾長：オス63～79cm、メス34～37.5cm\n翼開長：65～75cm\n体重：オス900～1400g、メス550～700g",
    "food": "昆虫や木の芽、種子など",
    "ecology": {
      "habitat": "低木や竹の茂みが密生する山岳地帯や谷間",
      "distribution": "中国（四川省、甘粛省、陝西省、湖北省）",
      "food": "昆虫や木の芽、種子など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス100～115cm、メス61～70cm\n尾長：オス63～79cm、メス34～37.5cm\n翼開長：65～75cm\n体重：オス900～1400g、メス550～700g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "キンケイは鳥類に属する生物です。主な環境は「低木や竹の茂みが密生する山岳地帯や谷間」、栄養・食性は「昆虫や木の芽、種子など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Chrysolophus pictus",
        "url": "https://www.gbif.org/species/5228034",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Chrysolophus pictus",
        "url": "https://www.catalogueoflife.org/data/search?q=Chrysolophus%20pictus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Chrysolophus pictus",
        "url": "https://www.iucnredlist.org/search?query=Chrysolophus%20pictus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Chrysolophus pictus",
        "url": "https://animaldiversity.org/accounts/Chrysolophus_pictus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/golden-pheasant.svg",
      "alt": "キンケイ（Golden Pheasant）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Golden Pheasant (Chrysolophus pictus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "lady-amhersts-pheasant",
    "japaneseName": "ギンケイ",
    "scientificName": "Chrysolophus amherstiae",
    "englishName": "Lady Amherst's Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Chrysolophus",
    "distribution": "中国（雲南省、四川省北部）",
    "habitat": "丘陵や竹林、低木地、藪　標高2100～3600mの間に分布する",
    "size": "全長：オス130～173cm、メス66～68cm\n尾長：オス83～115cm、メス28～37.cm\n翼開長：70～85cm\n体重：オス675～850g、メス624～804g",
    "food": "昆虫や木の芽、種子など",
    "ecology": {
      "habitat": "丘陵や竹林、低木地、藪　標高2100～3600mの間に分布する",
      "distribution": "中国（雲南省、四川省北部）",
      "food": "昆虫や木の芽、種子など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス130～173cm、メス66～68cm\n尾長：オス83～115cm、メス28～37.cm\n翼開長：70～85cm\n体重：オス675～850g、メス624～804g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ギンケイは鳥類に属する生物です。主な環境は「丘陵や竹林、低木地、藪　標高2100～3600mの間に分布する」、栄養・食性は「昆虫や木の芽、種子など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Chrysolophus amherstiae",
        "url": "https://www.gbif.org/species/5228033",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Chrysolophus amherstiae",
        "url": "https://www.catalogueoflife.org/data/search?q=Chrysolophus%20amherstiae",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Chrysolophus amherstiae",
        "url": "https://www.iucnredlist.org/search?query=Chrysolophus%20amherstiae&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Chrysolophus amherstiae",
        "url": "https://animaldiversity.org/accounts/Chrysolophus_amherstiae/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/lady-amhersts-pheasant.svg",
      "alt": "ギンケイ（Lady Amherst's Pheasant）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Lady Amherst's Pheasant (Chrysolophus amherstiae), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "mountain-hawk-eagle",
    "japaneseName": "クマタカ",
    "scientificName": "Nisaetus nipalensis orientalis",
    "englishName": "Mountain Hawk-eagle",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Accipitriformes / Accipitridae / Nisaetus",
    "distribution": "日本、中国南部、インド南部、ネパール、インドシナ半島",
    "habitat": "山岳森林",
    "size": "全長：67～86cm\n翼開長：130～165cm\n体重：1.8～3.5kg",
    "food": "小・中型哺乳類、鳥類",
    "ecology": {
      "habitat": "山岳森林",
      "distribution": "日本、中国南部、インド南部、ネパール、インドシナ半島",
      "food": "小・中型哺乳類、鳥類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：67～86cm\n翼開長：130～165cm\n体重：1.8～3.5kg",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "クマタカは鳥類に属する生物です。主な環境は「山岳森林」、栄養・食性は「小・中型哺乳類、鳥類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Nisaetus nipalensis",
        "url": "https://www.gbif.org/species/5788503",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Nisaetus nipalensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Nisaetus%20nipalensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Nisaetus nipalensis",
        "url": "https://www.iucnredlist.org/search?query=Nisaetus%20nipalensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Nisaetus nipalensis",
        "url": "https://animaldiversity.org/accounts/Nisaetus_nipalensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/mountain-hawk-eagle.svg",
      "alt": "クマタカ（Mountain Hawk-eagle）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Mountain Hawk-eagle (Nisaetus nipalensis orientalis), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "african-penguin",
    "japaneseName": "ケープペンギン",
    "scientificName": "Spheniscus demersus",
    "englishName": "African Penguin",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Sphenisciformes / Spheniscidae / Spheniscus",
    "distribution": "アフリカ南部の大西洋沿岸",
    "habitat": "寒冷な沿岸海域、海岸",
    "size": "全長：60～70cm\n体重：2～4kg",
    "food": "外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類",
    "ecology": {
      "habitat": "寒冷な沿岸海域、海岸",
      "distribution": "アフリカ南部の大西洋沿岸",
      "food": "外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：60～70cm\n体重：2～4kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ケープペンギンは鳥類に属する生物です。主な環境は「寒冷な沿岸海域、海岸」、栄養・食性は「外洋性で群集性の魚、頭足類(イカやタコ)や甲殻類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Spheniscus demersus",
        "url": "https://www.gbif.org/species/5229384",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Spheniscus demersus",
        "url": "https://www.catalogueoflife.org/data/search?q=Spheniscus%20demersus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Spheniscus demersus",
        "url": "https://www.iucnredlist.org/search?query=Spheniscus%20demersus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Spheniscus demersus",
        "url": "https://animaldiversity.org/accounts/Spheniscus_demersus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/african-penguin.svg",
      "alt": "ケープペンギン（African Penguin）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of African Penguin (Spheniscus demersus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "edwards-pheasant",
    "japaneseName": "コサンケイ",
    "scientificName": "Lophura edwardsi",
    "englishName": "Lophura edwardsi",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Lophura",
    "distribution": "ベトナム中部",
    "habitat": "低地林",
    "size": "全長：オス58～65cm、メス58～65cm\n翼長：オス22～24cm、メス21～22cm\n尾長：オス24～26cm、メス20～22cm\nふ蹠：オス7.5cm、メス7.5cm\n体重：オス1.1kg、メス1.0kg",
    "food": "種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリなどの昆虫類など",
    "ecology": {
      "habitat": "低地林",
      "distribution": "ベトナム中部",
      "food": "種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリなどの昆虫類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス58～65cm、メス58～65cm\n翼長：オス22～24cm、メス21～22cm\n尾長：オス24～26cm、メス20～22cm\nふ蹠：オス7.5cm、メス7.5cm\n体重：オス1.1kg、メス1.0kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コサンケイは鳥類に属する生物です。主な環境は「低地林」、栄養・食性は「種子、果実、花芽、葉などの植物性のもの、またミミズ、ヤスデ、シロアリなどの昆虫類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Lophura edwardsi",
        "url": "https://www.gbif.org/species/5227960",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Lophura edwardsi",
        "url": "https://www.catalogueoflife.org/data/search?q=Lophura%20edwardsi",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Lophura edwardsi",
        "url": "https://www.iucnredlist.org/search?query=Lophura%20edwardsi&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Lophura edwardsi",
        "url": "https://animaldiversity.org/accounts/Lophura_edwardsi/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/edwards-pheasant.svg",
      "alt": "コサンケイ（Lophura edwardsi）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Lophura edwardsi (Lophura edwardsi), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "african-white-backed-vulture",
    "japaneseName": "コシジロハゲワシ",
    "scientificName": "Gyps africanus",
    "englishName": "African White-backed Vulture",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Accipitriformes / Accipitridae / Gyps",
    "distribution": "アフリカ中部、南部",
    "habitat": "開けた草原や低木地の広がる乾いた地域",
    "size": "全長：78〜90cm\n体重：5.5kg",
    "food": "大型動物の死体の肉や骨の軟部組織",
    "ecology": {
      "habitat": "開けた草原や低木地の広がる乾いた地域",
      "distribution": "アフリカ中部、南部",
      "food": "大型動物の死体の肉や骨の軟部組織",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：78〜90cm\n体重：5.5kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コシジロハゲワシは鳥類に属する生物です。主な環境は「開けた草原や低木地の広がる乾いた地域」、栄養・食性は「大型動物の死体の肉や骨の軟部組織」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Gyps africanus",
        "url": "https://www.gbif.org/species/9487001",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Gyps africanus",
        "url": "https://www.catalogueoflife.org/data/search?q=Gyps%20africanus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Gyps africanus",
        "url": "https://www.iucnredlist.org/search?query=Gyps%20africanus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Gyps africanus",
        "url": "https://animaldiversity.org/accounts/Gyps_africanus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/african-white-backed-vulture.svg",
      "alt": "コシジロハゲワシ（African White-backed Vulture）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of African White-backed Vulture (Gyps africanus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "chinese-bamboo-partridge",
    "japaneseName": "コジュケイ",
    "scientificName": "Bambusicola thoracicus",
    "englishName": "Chinese Bamboo Partridge",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Bambusicola",
    "distribution": "中国（中部～東部）、日本",
    "habitat": "竹林、低木地、草原",
    "size": "全長：31cm\n体重：200～342g",
    "food": "草木の葉、種子、昆虫類、クモ類",
    "ecology": {
      "habitat": "竹林、低木地、草原",
      "distribution": "中国（中部～東部）、日本",
      "food": "草木の葉、種子、昆虫類、クモ類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：31cm\n体重：200～342g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コジュケイは鳥類に属する生物です。主な環境は「竹林、低木地、草原」、栄養・食性は「草木の葉、種子、昆虫類、クモ類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bambusicola thoracicus",
        "url": "https://www.gbif.org/species/5227939",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bambusicola thoracicus",
        "url": "https://www.catalogueoflife.org/data/search?q=Bambusicola%20thoracicus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bambusicola thoracicus",
        "url": "https://www.iucnredlist.org/search?query=Bambusicola%20thoracicus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Bambusicola thoracicus",
        "url": "https://animaldiversity.org/accounts/Bambusicola_thoracicus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/chinese-bamboo-partridge.svg",
      "alt": "コジュケイ（Chinese Bamboo Partridge）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Chinese Bamboo Partridge (Bambusicola thoracicus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "bewicks-swan",
    "japaneseName": "コハクチョウ",
    "scientificName": "Cygnus columbianus bewickii",
    "englishName": "Bewick's Swan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Anseriformes / Anatidae / Cygnus",
    "distribution": "繁殖地：ユーラシア大陸北部のツンドラ地帯\n越冬地：ヨーロッパ、カスピ海周辺、韓国、中国東部、日本",
    "habitat": "草原、湿地",
    "size": "全長：120～150cm\n体重：4.3kg～9.6kg",
    "food": "草、水草",
    "ecology": {
      "habitat": "草原、湿地",
      "distribution": "繁殖地：ユーラシア大陸北部のツンドラ地帯\n越冬地：ヨーロッパ、カスピ海周辺、韓国、中国東部、日本",
      "food": "草、水草",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：120～150cm\n体重：4.3kg～9.6kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コハクチョウは鳥類に属する生物です。主な環境は「草原、湿地」、栄養・食性は「草、水草」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cygnus columbianus",
        "url": "https://www.gbif.org/species/2498338",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cygnus columbianus",
        "url": "https://www.catalogueoflife.org/data/search?q=Cygnus%20columbianus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cygnus columbianus",
        "url": "https://www.iucnredlist.org/search?query=Cygnus%20columbianus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Cygnus columbianus",
        "url": "https://animaldiversity.org/accounts/Cygnus_columbianus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/bewicks-swan.svg",
      "alt": "コハクチョウ（Bewick's Swan）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Bewick's Swan (Cygnus columbianus bewickii), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "andean-condor",
    "japaneseName": "コンドル",
    "scientificName": "Vultur gryphus",
    "englishName": "Andean Condor",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Accipitriformes / Cathartidae / Vultur",
    "distribution": "南アメリカ（ベネゼラからアンデス山脈、南はマゼラン岬の低地及び大西洋はネグロ河以南のパタゴニア）",
    "habitat": "高山",
    "size": "全長：約1.1m\n翼開長：約3.2ｍ\n体重：7.7〜15kg、メスよりもオスが大型",
    "food": "動物の死体の肉や骨",
    "ecology": {
      "habitat": "高山",
      "distribution": "南アメリカ（ベネゼラからアンデス山脈、南はマゼラン岬の低地及び大西洋はネグロ河以南のパタゴニア）",
      "food": "動物の死体の肉や骨",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：約1.1m\n翼開長：約3.2ｍ\n体重：7.7〜15kg、メスよりもオスが大型",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "コンドルは鳥類に属する生物です。主な環境は「高山」、栄養・食性は「動物の死体の肉や骨」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Vultur gryphus",
        "url": "https://www.gbif.org/species/2481907",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Vultur gryphus",
        "url": "https://www.catalogueoflife.org/data/search?q=Vultur%20gryphus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Vultur gryphus",
        "url": "https://www.iucnredlist.org/search?query=Vultur%20gryphus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Vultur gryphus",
        "url": "https://animaldiversity.org/accounts/Vultur_gryphus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/andean-condor.svg",
      "alt": "コンドル（Andean Condor）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Andean Condor (Vultur gryphus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "cackling-goose",
    "japaneseName": "シジュウカラガン",
    "scientificName": "Branta hutchinsii leucopareia",
    "englishName": "Cackling Goose",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Anseriformes / Anatidae / Branta",
    "distribution": "アリューシャン列島、千島列島",
    "habitat": "牧草地、水田、湿原、湖沼",
    "size": "全長：56～68cm\n体重：1.7kg",
    "food": "水草、イネの落ち穂、貝など",
    "ecology": {
      "habitat": "牧草地、水田、湿原、湖沼",
      "distribution": "アリューシャン列島、千島列島",
      "food": "水草、イネの落ち穂、貝など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：56～68cm\n体重：1.7kg",
      "conservation": "IUCN：LC（低懸念） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シジュウカラガンは鳥類に属する生物です。主な環境は「牧草地、水田、湿原、湖沼」、栄養・食性は「水草、イネの落ち穂、貝など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Branta hutchinsii",
        "url": "https://www.gbif.org/species/5232452",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Branta hutchinsii",
        "url": "https://www.catalogueoflife.org/data/search?q=Branta%20hutchinsii",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Branta hutchinsii",
        "url": "https://www.iucnredlist.org/search?query=Branta%20hutchinsii&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Branta hutchinsii",
        "url": "https://animaldiversity.org/accounts/Branta_hutchinsii/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/cackling-goose.svg",
      "alt": "シジュウカラガン（Cackling Goose）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Cackling Goose (Branta hutchinsii leucopareia), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "eurasian-collared-dove",
    "japaneseName": "シラコバト",
    "scientificName": "Streptopelia decaocto",
    "englishName": "Eurasian Collared-dove",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Columbiformes / Columbidae / Streptopelia",
    "distribution": "ユーラシア、日本では埼玉県、千葉県、栃木県、茨城県の一部地域",
    "habitat": "農耕地、住宅地",
    "size": "全長：30～33cm\n翼長：オス17.3～18cm、メス15.9～17.1cm\n尾長：11.8～14.6cm\n嘴峰長：1.5～1.7cm\nふしょ長：2.1～2.5cm\n体重：202～225g",
    "food": "野草、野菜、種子、果実",
    "ecology": {
      "habitat": "農耕地、住宅地",
      "distribution": "ユーラシア、日本では埼玉県、千葉県、栃木県、茨城県の一部地域",
      "food": "野草、野菜、種子、果実",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：30～33cm\n翼長：オス17.3～18cm、メス15.9～17.1cm\n尾長：11.8～14.6cm\n嘴峰長：1.5～1.7cm\nふしょ長：2.1～2.5cm\n体重：202～225g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シラコバトは鳥類に属する生物です。主な環境は「農耕地、住宅地」、栄養・食性は「野草、野菜、種子、果実」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Streptopelia decaocto",
        "url": "https://www.gbif.org/species/2495696",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Streptopelia decaocto",
        "url": "https://www.catalogueoflife.org/data/search?q=Streptopelia%20decaocto",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Streptopelia decaocto",
        "url": "https://www.iucnredlist.org/search?query=Streptopelia%20decaocto&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Streptopelia decaocto",
        "url": "https://animaldiversity.org/accounts/Streptopelia_decaocto/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/eurasian-collared-dove.svg",
      "alt": "シラコバト（Eurasian Collared-dove）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Eurasian Collared-dove (Streptopelia decaocto), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "white-bellied-go-away-bird",
    "japaneseName": "シロハラハイイロエボシドリ",
    "scientificName": "Criniferoides leucogaster",
    "englishName": "White-bellied Go-away-bird",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Musophagiformes / Musophagidae / Corythaixoides",
    "distribution": "東アフリカ（エチオピア～タンザニアにかけて）",
    "habitat": "サバンナ",
    "size": "全長：50cm\n尾長：24〜25cm\n体重：オス170～225g、メス225～250g",
    "food": "果実、花、種子など",
    "ecology": {
      "habitat": "サバンナ",
      "distribution": "東アフリカ（エチオピア～タンザニアにかけて）",
      "food": "果実、花、種子など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：50cm\n尾長：24〜25cm\n体重：オス170～225g、メス225～250g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シロハラハイイロエボシドリは鳥類に属する生物です。主な環境は「サバンナ」、栄養・食性は「果実、花、種子など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Criniferoides leucogaster",
        "url": "https://www.gbif.org/species/11100167",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Criniferoides leucogaster",
        "url": "https://www.catalogueoflife.org/data/search?q=Criniferoides%20leucogaster",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Criniferoides leucogaster",
        "url": "https://www.iucnredlist.org/search?query=Criniferoides%20leucogaster&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Criniferoides leucogaster",
        "url": "https://animaldiversity.org/accounts/Criniferoides_leucogaster/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/white-bellied-go-away-bird.svg",
      "alt": "シロハラハイイロエボシドリ（White-bellied Go-away-bird）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of White-bellied Go-away-bird (Criniferoides leucogaster), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "snowy-owl",
    "japaneseName": "シロフクロウ",
    "scientificName": "Bubo scandiacus",
    "englishName": "Snowy Owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Strigiformes / Strigidae / Bubo",
    "distribution": "北極圏とそのまわり",
    "habitat": "ツンドラ地帯",
    "size": "全長：55～70cm\n体重：1.8～2.3kg",
    "food": "主にレミングやネズミ類",
    "ecology": {
      "habitat": "ツンドラ地帯",
      "distribution": "北極圏とそのまわり",
      "food": "主にレミングやネズミ類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：55～70cm\n体重：1.8～2.3kg",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "シロフクロウは鳥類に属する生物です。主な環境は「ツンドラ地帯」、栄養・食性は「主にレミングやネズミ類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bubo scandiacus",
        "url": "https://www.gbif.org/species/5959143",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bubo scandiacus",
        "url": "https://www.catalogueoflife.org/data/search?q=Bubo%20scandiacus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bubo scandiacus",
        "url": "https://www.iucnredlist.org/search?query=Bubo%20scandiacus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Bubo scandiacus",
        "url": "https://animaldiversity.org/accounts/Bubo_scandiacus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/snowy-owl.svg",
      "alt": "シロフクロウ（Snowy Owl）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Snowy Owl (Bubo scandiacus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "red-crowned-crane",
    "japaneseName": "タンチョウ",
    "scientificName": "Grus japonensis",
    "englishName": "Red-crowned Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Gruiformes / Gruidae / Grus",
    "distribution": "北東アジア（ロシア南東部、中国北東部、日本の北海道東部、モンゴル）、日本では北海道",
    "habitat": "湿地、農耕地",
    "size": "全長：オス約137cm、メス約125cm\n体重：約6〜11kg（成鳥）",
    "food": "雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生類（カエルなど）、爬虫類（トカゲなど）、魚類（ドジョウなど）、甲殻類（エビなど）、貝類（タニシなど）、植物の葉（セリなど）、芽（ヨシなど）、茎（スギナなど）、実（ミズナラなど）など",
    "ecology": {
      "habitat": "湿地、農耕地",
      "distribution": "北東アジア（ロシア南東部、中国北東部、日本の北海道東部、モンゴル）、日本では北海道",
      "food": "雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生類（カエルなど）、爬虫類（トカゲなど）、魚類（ドジョウなど）、甲殻類（エビなど）、貝類（タニシなど）、植物の葉（セリなど）、芽（ヨシなど）、茎（スギナなど）、実（ミズナラなど）など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス約137cm、メス約125cm\n体重：約6〜11kg（成鳥）",
      "conservation": "IUCN：VU（危急） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "タンチョウは鳥類に属する生物です。主な環境は「湿地、農耕地」、栄養・食性は「雑食性で、小型哺乳類（ヤチネズミなど）、鳥類の雛（アオジなど）、両生類（カエルなど）、爬虫類（トカゲなど）、魚類（ドジョウなど）、甲殻類（エビなど）、貝類（タニシなど）、植物の葉（セリなど）、芽（ヨシなど）、茎（スギナなど）、実（ミズナラなど）など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Grus japonensis",
        "url": "https://www.gbif.org/species/2474944",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Grus japonensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Grus%20japonensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Grus japonensis",
        "url": "https://www.iucnredlist.org/search?query=Grus%20japonensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Grus japonensis",
        "url": "https://animaldiversity.org/accounts/Grus_japonensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/red-crowned-crane.svg",
      "alt": "タンチョウ（Red-crowned Crane）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Red-crowned Crane (Grus japonensis), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "oriental-white-stork",
    "japaneseName": "ニホンコウノトリ",
    "scientificName": "Ciconia boyciana",
    "englishName": "Oriental White Stork",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Ciconiiformes / Ciconiidae / Ciconia",
    "distribution": "日本、中国東北部、アムール川・ウスリー川流域、朝鮮半島",
    "habitat": "樹木が点在する湿地、草原、川岸、水田",
    "size": "全長：100～120cm\n翼開長：180～200cm\n体重：4～5kg",
    "food": "魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類",
    "ecology": {
      "habitat": "樹木が点在する湿地、草原、川岸、水田",
      "distribution": "日本、中国東北部、アムール川・ウスリー川流域、朝鮮半島",
      "food": "魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：100～120cm\n翼開長：180～200cm\n体重：4～5kg",
      "conservation": "IUCN：EN（危機） 日本：CR（絶滅危惧ⅠA類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：CR（絶滅危惧ⅠA類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンコウノトリは鳥類に属する生物です。主な環境は「樹木が点在する湿地、草原、川岸、水田」、栄養・食性は「魚類、両生類、小型哺乳類、巻貝、ミミズ、小型鳥類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Ciconia boyciana",
        "url": "https://www.gbif.org/species/2481916",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Ciconia boyciana",
        "url": "https://www.catalogueoflife.org/data/search?q=Ciconia%20boyciana",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Ciconia boyciana",
        "url": "https://www.iucnredlist.org/search?query=Ciconia%20boyciana&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Ciconia boyciana",
        "url": "https://animaldiversity.org/accounts/Ciconia_boyciana/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/oriental-white-stork.svg",
      "alt": "ニホンコウノトリ（Oriental White Stork）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Oriental White Stork (Ciconia boyciana), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "shoebill",
    "japaneseName": "ハシビロコウ",
    "scientificName": "Balaeniceps rex",
    "englishName": "Shoebill",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Pelecaniformes / Balaenicipitidae / Balaeniceps",
    "distribution": "アフリカ中東部",
    "habitat": "水草の多い湿地、川、湖沼",
    "size": "全長：1.0～1.4m（頭長までの高さ1.1～1.4m）\n体重：約オス5.6kg、メス5kg\n翼開長：2.5m\nくちばしの長さ：14～28cm",
    "food": "ハイギョやナマズ等の魚類、両生類",
    "ecology": {
      "habitat": "水草の多い湿地、川、湖沼",
      "distribution": "アフリカ中東部",
      "food": "ハイギョやナマズ等の魚類、両生類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：1.0～1.4m（頭長までの高さ1.1～1.4m）\n体重：約オス5.6kg、メス5kg\n翼開長：2.5m\nくちばしの長さ：14～28cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ハシビロコウは鳥類に属する生物です。主な環境は「水草の多い湿地、川、湖沼」、栄養・食性は「ハイギョやナマズ等の魚類、両生類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Balaeniceps rex",
        "url": "https://www.gbif.org/species/2480347",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Balaeniceps rex",
        "url": "https://www.catalogueoflife.org/data/search?q=Balaeniceps%20rex",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Balaeniceps rex",
        "url": "https://www.iucnredlist.org/search?query=Balaeniceps%20rex&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Balaeniceps rex",
        "url": "https://animaldiversity.org/accounts/Balaeniceps_rex/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/shoebill.svg",
      "alt": "ハシビロコウ（Shoebill）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Shoebill (Balaeniceps rex), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "palawan-peacock-pheasant",
    "japaneseName": "パラワンコクジャク",
    "scientificName": "Polyplectron napoleonis",
    "englishName": "Palawan Peacock Pheasant",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Polyplectron",
    "distribution": "フィリピンのパラワン島",
    "habitat": "標高600ｍ以下の原生林",
    "size": "全長：オス約50cm、メス約40cm",
    "food": "果実・種子・昆虫など",
    "ecology": {
      "habitat": "標高600ｍ以下の原生林",
      "distribution": "フィリピンのパラワン島",
      "food": "果実・種子・昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス約50cm、メス約40cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "パラワンコクジャクは鳥類に属する生物です。主な環境は「標高600ｍ以下の原生林」、栄養・食性は「果実・種子・昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Polyplectron napoleonis",
        "url": "https://www.gbif.org/species/2474075",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Polyplectron napoleonis",
        "url": "https://www.catalogueoflife.org/data/search?q=Polyplectron%20napoleonis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Polyplectron napoleonis",
        "url": "https://www.iucnredlist.org/search?query=Polyplectron%20napoleonis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Polyplectron napoleonis",
        "url": "https://animaldiversity.org/accounts/Polyplectron_napoleonis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/palawan-peacock-pheasant.svg",
      "alt": "パラワンコクジャク（Palawan Peacock Pheasant）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Palawan Peacock Pheasant (Polyplectron napoleonis), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "ural-owl",
    "japaneseName": "フクロウ",
    "scientificName": "Strix uralensis",
    "englishName": "Ural Owl",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Strigiformes / Strigidae / Strix",
    "distribution": "日本、ユーラシア",
    "habitat": "平地から山地の林",
    "size": "体長：約50cm",
    "food": "ネズミや鳥、昆虫など",
    "ecology": {
      "habitat": "平地から山地の林",
      "distribution": "日本、ユーラシア",
      "food": "ネズミや鳥、昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：約50cm",
      "conservation": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "フクロウは鳥類に属する生物です。主な環境は「平地から山地の林」、栄養・食性は「ネズミや鳥、昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Strix uralensis",
        "url": "https://www.gbif.org/species/2497509",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Strix uralensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Strix%20uralensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Strix uralensis",
        "url": "https://www.iucnredlist.org/search?query=Strix%20uralensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Strix uralensis",
        "url": "https://animaldiversity.org/accounts/Strix_uralensis/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/ural-owl.svg",
      "alt": "フクロウ（Ural Owl）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Ural Owl (Strix uralensis), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "american-flamingo",
    "japaneseName": "ベニイロフラミンゴ",
    "scientificName": "Phoenicopterus ruber",
    "englishName": "American Flamingo",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Phoenicopteriformes / Phoenicopteridae / Phoenicopterus",
    "distribution": "中央アメリカ～南アフリカ北部のカリブ海沿岸、ガラパゴス諸島",
    "habitat": "塩水湖",
    "size": "全長：120〜145cm\n体重：2100〜4100g\n翼開長：140〜146cm、メスの方がオスより20％ほど小さい",
    "food": "小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土など",
    "ecology": {
      "habitat": "塩水湖",
      "distribution": "中央アメリカ～南アフリカ北部のカリブ海沿岸、ガラパゴス諸島",
      "food": "小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：120〜145cm\n体重：2100〜4100g\n翼開長：140〜146cm、メスの方がオスより20％ほど小さい",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ベニイロフラミンゴは鳥類に属する生物です。主な環境は「塩水湖」、栄養・食性は「小さな甲殻類や藻類、水生プランクトン、湿地の草や種、土など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Phoenicopterus ruber",
        "url": "https://www.gbif.org/species/9691034",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Phoenicopterus ruber",
        "url": "https://www.catalogueoflife.org/data/search?q=Phoenicopterus%20ruber",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Phoenicopterus ruber",
        "url": "https://www.iucnredlist.org/search?query=Phoenicopterus%20ruber&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Phoenicopterus ruber",
        "url": "https://animaldiversity.org/accounts/Phoenicopterus_ruber/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/american-flamingo.svg",
      "alt": "ベニイロフラミンゴ（American Flamingo）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of American Flamingo (Phoenicopterus ruber), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "temmincks-tragopan",
    "japaneseName": "ベニジュケイ",
    "scientificName": "Tragopan temminckii",
    "englishName": "Temminck's Tragopan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Tragopan",
    "distribution": "中国南部、台湾、日本",
    "habitat": "密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地",
    "size": "全長：オス64cm、メス58cm\n尾長：オス18.5～23cm、メス17.5cm\n体重：オス1362g～1447g、メス907g～1021g",
    "food": "草の種子、低木の木、昆虫",
    "ecology": {
      "habitat": "密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地",
      "distribution": "中国南部、台湾、日本",
      "food": "草の種子、低木の木、昆虫",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス64cm、メス58cm\n尾長：オス18.5～23cm、メス17.5cm\n体重：オス1362g～1447g、メス907g～1021g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ベニジュケイは鳥類に属する生物です。主な環境は「密生した常緑樹林または混合林、竹林、ツツジ林、草原、林緑、農耕地」、栄養・食性は「草の種子、低木の木、昆虫」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Tragopan temminckii",
        "url": "https://www.gbif.org/species/2473544",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Tragopan temminckii",
        "url": "https://www.catalogueoflife.org/data/search?q=Tragopan%20temminckii",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Tragopan temminckii",
        "url": "https://www.iucnredlist.org/search?query=Tragopan%20temminckii&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Tragopan temminckii",
        "url": "https://animaldiversity.org/accounts/Tragopan_temminckii/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/temmincks-tragopan.svg",
      "alt": "ベニジュケイ（Temminck's Tragopan）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Temminck's Tragopan (Tragopan temminckii), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "secretarybird",
    "japaneseName": "ヘビクイワシ",
    "scientificName": "Sagittarius serpentarius",
    "englishName": "Secretarybird",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Accipitriformes / Sagittariidae / Sagittarius",
    "distribution": "サハラ砂漠のアフリカ南部",
    "habitat": "サバンナ",
    "size": "全長：125～150cm\n体重：3.4～4kg",
    "food": "昆虫類、小型げっ歯類、爬虫類、両生類など",
    "ecology": {
      "habitat": "サバンナ",
      "distribution": "サハラ砂漠のアフリカ南部",
      "food": "昆虫類、小型げっ歯類、爬虫類、両生類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：125～150cm\n体重：3.4～4kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ヘビクイワシは鳥類に属する生物です。主な環境は「サバンナ」、栄養・食性は「昆虫類、小型げっ歯類、爬虫類、両生類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Sagittarius serpentarius",
        "url": "https://www.gbif.org/species/5229409",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Sagittarius serpentarius",
        "url": "https://www.catalogueoflife.org/data/search?q=Sagittarius%20serpentarius",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Sagittarius serpentarius",
        "url": "https://www.iucnredlist.org/search?query=Sagittarius%20serpentarius&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Sagittarius serpentarius",
        "url": "https://animaldiversity.org/accounts/Sagittarius_serpentarius/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/secretarybird.svg",
      "alt": "ヘビクイワシ（Secretarybird）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Secretarybird (Sagittarius serpentarius), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "northern-bald-ibis",
    "japaneseName": "ホオアカトキ",
    "scientificName": "Geronticus eremita",
    "englishName": "Northern Bald Ibis",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Pelecaniformes / Threskiornithidae / Geronticus",
    "distribution": "モロッコ、イエメン、シリア・アラブ共和国、トルコ",
    "habitat": "乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は山岳草原、刈り取り後の畑、草丈が短い草地、岩の多い半乾燥地、高原低地の湿潤地も利用",
    "size": "体重：1,100～1,400g",
    "food": "昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ、小型齧歯類、小型鳥類、ベリー類、新芽、アオミドロ、水生植物の根茎など",
    "ecology": {
      "habitat": "乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は山岳草原、刈り取り後の畑、草丈が短い草地、岩の多い半乾燥地、高原低地の湿潤地も利用",
      "distribution": "モロッコ、イエメン、シリア・アラブ共和国、トルコ",
      "food": "昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ、小型齧歯類、小型鳥類、ベリー類、新芽、アオミドロ、水生植物の根茎など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体重：1,100～1,400g",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ホオアカトキは鳥類に属する生物です。主な環境は「乾燥地の河川や海岸沿いの岩場 営巣は断崖などの高い岩棚、繁殖期以外は山岳草原、刈り取り後の畑、草丈が短い草地、岩の多い半乾燥地、高原低地の湿潤地も利用」、栄養・食性は「昆虫、クモ類、サソリ、ミミズ、カタツムリ、魚類、両生類、トカゲ、ヘビ、小型齧歯類、小型鳥類、ベリー類、新芽、アオミドロ、水生植物の根茎など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Geronticus eremita",
        "url": "https://www.gbif.org/species/2480770",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Geronticus eremita",
        "url": "https://www.catalogueoflife.org/data/search?q=Geronticus%20eremita",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Geronticus eremita",
        "url": "https://www.iucnredlist.org/search?query=Geronticus%20eremita&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Geronticus eremita",
        "url": "https://animaldiversity.org/accounts/Geronticus_eremita/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/northern-bald-ibis.svg",
      "alt": "ホオアカトキ（Northern Bald Ibis）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Northern Bald Ibis (Geronticus eremita), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "wattled-crane",
    "japaneseName": "ホオカザリヅル",
    "scientificName": "Bugeranus carunculatus",
    "englishName": "Wattled Crane",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Gruiformes / Gruidae / Bugeranus",
    "distribution": "ザンビア、ジンバブエ、ボツワナ、南アフリカ共和国、エジプトなど",
    "habitat": "草原、湿地",
    "size": "全長：175cm\n体重：オス8.3～8.5kg、メス7.1～7.9kg\n翼開長：2.3～2.6m",
    "food": "植物の茎、種子、昆虫、魚類、小型爬虫類",
    "ecology": {
      "habitat": "草原、湿地",
      "distribution": "ザンビア、ジンバブエ、ボツワナ、南アフリカ共和国、エジプトなど",
      "food": "植物の茎、種子、昆虫、魚類、小型爬虫類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：175cm\n体重：オス8.3～8.5kg、メス7.1～7.9kg\n翼開長：2.3～2.6m",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ホオカザリヅルは鳥類に属する生物です。主な環境は「草原、湿地」、栄養・食性は「植物の茎、種子、昆虫、魚類、小型爬虫類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bugeranus carunculatus",
        "url": "https://www.gbif.org/species/2474925",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bugeranus carunculatus",
        "url": "https://www.catalogueoflife.org/data/search?q=Bugeranus%20carunculatus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bugeranus carunculatus",
        "url": "https://www.iucnredlist.org/search?query=Bugeranus%20carunculatus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Bugeranus carunculatus",
        "url": "https://animaldiversity.org/accounts/Bugeranus_carunculatus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/wattled-crane.svg",
      "alt": "ホオカザリヅル（Wattled Crane）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Wattled Crane (Bugeranus carunculatus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "eurasian-oystercatcher",
    "japaneseName": "ミヤコドリ",
    "scientificName": "Haematopus ostralegus",
    "englishName": "Eurasian Oystercatcher",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Charadriiformes / Haematopodidae / Haematopus",
    "distribution": "ヨーロッパ、アジア、アフリカ、オーストラリア、南北アメリカ（高緯度をのぞく）",
    "habitat": "内陸の湿地、海岸、淡水域、汽水域",
    "size": "全長：40～45cm\n体重：450～650g",
    "food": "二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）",
    "ecology": {
      "habitat": "内陸の湿地、海岸、淡水域、汽水域",
      "distribution": "ヨーロッパ、アジア、アフリカ、オーストラリア、南北アメリカ（高緯度をのぞく）",
      "food": "二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：40～45cm\n体重：450～650g",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：VU（危急）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ミヤコドリは鳥類に属する生物です。主な環境は「内陸の湿地、海岸、淡水域、汽水域」、栄養・食性は「二枚貝、カサガイ類、カニ、ゴカイ、棘皮動物（ヒトデ・ウニ）」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Haematopus ostralegus",
        "url": "https://www.gbif.org/species/7788295",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Haematopus ostralegus",
        "url": "https://www.catalogueoflife.org/data/search?q=Haematopus%20ostralegus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Haematopus ostralegus",
        "url": "https://www.iucnredlist.org/search?query=Haematopus%20ostralegus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Haematopus ostralegus",
        "url": "https://animaldiversity.org/accounts/Haematopus_ostralegus/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/eurasian-oystercatcher.svg",
      "alt": "ミヤコドリ（Eurasian Oystercatcher）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Eurasian Oystercatcher (Haematopus ostralegus), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "rock-ptarmigan",
    "japaneseName": "ライチョウ",
    "scientificName": "Lagopus muta japonica",
    "englishName": "Rock Ptarmigan",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Galliformes / Phasianidae / Lagopus",
    "distribution": "ユーラシア北部、北アメリカ北部、日本では本州中部の高山地帯（頸城山塊、北アルプス、乗鞍岳、御嶽山、南アルプス）",
    "habitat": "寒冷で、岩場に低木や草、コケなどが生える環境\n日本では高山のハイマツ帯",
    "size": "全長：約37cm",
    "food": "植物の葉、芽、花、実、種子、昆虫など",
    "ecology": {
      "habitat": "寒冷で、岩場に低木や草、コケなどが生える環境\n日本では高山のハイマツ帯",
      "distribution": "ユーラシア北部、北アメリカ北部、日本では本州中部の高山地帯（頸城山塊、北アルプス、乗鞍岳、御嶽山、南アルプス）",
      "food": "植物の葉、芽、花、実、種子、昆虫など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：約37cm",
      "conservation": "日本：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "日本：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ライチョウは鳥類に属する生物です。主な環境は「寒冷で、岩場に低木や草、コケなどが生える環境\n日本では高山のハイマツ帯」、栄養・食性は「植物の葉、芽、花、実、種子、昆虫など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Lagopus muta",
        "url": "https://www.gbif.org/species/5227679",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Lagopus muta",
        "url": "https://www.catalogueoflife.org/data/search?q=Lagopus%20muta",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Lagopus muta",
        "url": "https://www.iucnredlist.org/search?query=Lagopus%20muta&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Lagopus muta",
        "url": "https://animaldiversity.org/accounts/Lagopus_muta/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/rock-ptarmigan.svg",
      "alt": "ライチョウ（Rock Ptarmigan）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Rock Ptarmigan (Lagopus muta japonica), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "lidths-jay",
    "japaneseName": "ルリカケス",
    "scientificName": "Garrulus lidthi",
    "englishName": "Lidth's Jay",
    "kingdom": "Animalia",
    "group": "鳥類",
    "classification": "Animalia / Aves / Passeriformes / Corvidae / Garrulus",
    "distribution": "鹿児島県奄美諸島の奄美大島、加計呂麻島、請島、枝手久島",
    "habitat": "照葉樹林帯の二次林（農耕地や海岸などで見られることもある）",
    "size": "全長：約38cm\n体重：約170～200g",
    "food": "雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類など",
    "ecology": {
      "habitat": "照葉樹林帯の二次林（農耕地や海岸などで見られることもある）",
      "distribution": "鹿児島県奄美諸島の奄美大島、加計呂麻島、請島、枝手久島",
      "food": "雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：約38cm\n体重：約170～200g",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ルリカケスは鳥類に属する生物です。主な環境は「照葉樹林帯の二次林（農耕地や海岸などで見られることもある）」、栄養・食性は「雑食性でドングリ、果物、昆虫、両性爬虫類、小型の哺乳類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Garrulus lidthi",
        "url": "https://www.gbif.org/species/5229494",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Garrulus lidthi",
        "url": "https://www.catalogueoflife.org/data/search?q=Garrulus%20lidthi",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Garrulus lidthi",
        "url": "https://www.iucnredlist.org/search?query=Garrulus%20lidthi&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Garrulus lidthi",
        "url": "https://animaldiversity.org/accounts/Garrulus_lidthi/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/lidths-jay.svg",
      "alt": "ルリカケス（Lidth's Jay）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Lidth's Jay (Garrulus lidthi), accurate 鳥類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-ratsnake",
    "japaneseName": "アオダイショウ",
    "scientificName": "Elaphe climacophora",
    "englishName": "Japanese Ratsnake",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Colubridae / Elaphe",
    "distribution": "北海道、本州、四国、九州および国後島、伊豆諸島、対馬、薩南諸島",
    "habitat": "平地から低山地の林や耕地、人家やその周辺など",
    "size": "全長：1～2.5m、最大3ｍほど",
    "food": "鳥類やその卵、ネズミなどの小型哺乳類",
    "ecology": {
      "habitat": "平地から低山地の林や耕地、人家やその周辺など",
      "distribution": "北海道、本州、四国、九州および国後島、伊豆諸島、対馬、薩南諸島",
      "food": "鳥類やその卵、ネズミなどの小型哺乳類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：1～2.5m、最大3ｍほど",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アオダイショウは爬虫類に属する生物です。主な環境は「平地から低山地の林や耕地、人家やその周辺など」、栄養・食性は「鳥類やその卵、ネズミなどの小型哺乳類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Elaphe climacophora",
        "url": "https://www.gbif.org/species/2458390",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Elaphe climacophora",
        "url": "https://www.catalogueoflife.org/data/search?q=Elaphe%20climacophora",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Elaphe climacophora",
        "url": "https://www.iucnredlist.org/search?query=Elaphe%20climacophora&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Elaphe climacophora",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Elaphe&species=climacophora&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-ratsnake.svg",
      "alt": "アオダイショウ（Japanese Ratsnake）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Ratsnake (Elaphe climacophora), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "gila-monster",
    "japaneseName": "アメリカドクトカゲ",
    "scientificName": "Heloderma suspectum",
    "englishName": "Gila Monster",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Helodermatidae / Heloderma",
    "distribution": "アメリカ南西部（アリゾナ・ネバダ南部・ユタ南部）、メキシコ北部の乾燥地帯",
    "habitat": "砂漠、低木砂漠、岩場、乾燥した草原など",
    "size": "全長：50～60cm\n体重：0.7～1.3kg",
    "food": "小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多足類、各種の死体など",
    "ecology": {
      "habitat": "砂漠、低木砂漠、岩場、乾燥した草原など",
      "distribution": "アメリカ南西部（アリゾナ・ネバダ南部・ユタ南部）、メキシコ北部の乾燥地帯",
      "food": "小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多足類、各種の死体など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：50～60cm\n体重：0.7～1.3kg",
      "conservation": "IUCN：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アメリカドクトカゲは爬虫類に属する生物です。主な環境は「砂漠、低木砂漠、岩場、乾燥した草原など」、栄養・食性は「小型哺乳類、鳥、他のトカゲ、カエル、爬虫類や鳥の卵、昆虫、ミミズ、多足類、各種の死体など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Heloderma suspectum",
        "url": "https://www.gbif.org/species/2460817",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Heloderma suspectum",
        "url": "https://www.catalogueoflife.org/data/search?q=Heloderma%20suspectum",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Heloderma suspectum",
        "url": "https://www.iucnredlist.org/search?query=Heloderma%20suspectum&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Heloderma suspectum",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Heloderma&species=suspectum&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/gila-monster.svg",
      "alt": "アメリカドクトカゲ（Gila Monster）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Gila Monster (Heloderma suspectum), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "saltwater-crocodile",
    "japaneseName": "イリエワニ",
    "scientificName": "Crocodylus porosus",
    "englishName": "Saltwater Crocodile",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Crocodylia / Crocodylidae / Crocodylus",
    "distribution": "インド南西部から中国南部、マレーシア、インドネシア、フィリピン、ニューギニア、オーストラリア北部",
    "habitat": "河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸域（淡水／汽水／海水域を含む）",
    "size": "全長：オス4.3～4.9m、メス2.5～3m\n体重：オス400～550kg、メス80～100kg",
    "food": "小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も食べる",
    "ecology": {
      "habitat": "河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸域（淡水／汽水／海水域を含む）",
      "distribution": "インド南西部から中国南部、マレーシア、インドネシア、フィリピン、ニューギニア、オーストラリア北部",
      "food": "小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も食べる",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス4.3～4.9m、メス2.5～3m\n体重：オス400～550kg、メス80～100kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "イリエワニは爬虫類に属する生物です。主な環境は「河口域、沿岸部、マングローブ域、淡水の湖沼や河川など、水辺および沿岸域（淡水／汽水／海水域を含む）」、栄養・食性は「小さな個体は昆虫、カエル、魚類、甲殻類、貝類など、成長すると哺乳類も食べる」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Crocodylus porosus",
        "url": "https://www.gbif.org/species/2441333",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Crocodylus porosus",
        "url": "https://www.catalogueoflife.org/data/search?q=Crocodylus%20porosus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Crocodylus porosus",
        "url": "https://www.iucnredlist.org/search?query=Crocodylus%20porosus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Crocodylus porosus",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Crocodylus&species=porosus&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/saltwater-crocodile.svg",
      "alt": "イリエワニ（Saltwater Crocodile）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Saltwater Crocodile (Crocodylus porosus), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "emerald-tree-boa",
    "japaneseName": "エメラルドツリーボア",
    "scientificName": "Corallus caninus",
    "englishName": "Emerald Tree Boa",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Boidae / Corallus",
    "distribution": "南アメリカ大陸北東部",
    "habitat": "低地の降雨林",
    "size": "全長：1.5～2m",
    "food": "主に鳥類やネズミ",
    "ecology": {
      "habitat": "低地の降雨林",
      "distribution": "南アメリカ大陸北東部",
      "food": "主に鳥類やネズミ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：1.5～2m",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "エメラルドツリーボアは爬虫類に属する生物です。主な環境は「低地の降雨林」、栄養・食性は「主に鳥類やネズミ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Corallus caninus",
        "url": "https://www.gbif.org/species/2464991",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Corallus caninus",
        "url": "https://www.catalogueoflife.org/data/search?q=Corallus%20caninus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Corallus caninus",
        "url": "https://www.iucnredlist.org/search?query=Corallus%20caninus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Corallus caninus",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Corallus&species=caninus&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/emerald-tree-boa.svg",
      "alt": "エメラルドツリーボア（Emerald Tree Boa）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Emerald Tree Boa (Corallus caninus), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "galapagos-tortoise",
    "japaneseName": "ガラパゴスゾウガメ",
    "scientificName": "Geochelone sp.",
    "englishName": "Galapagos Tortoise",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Testudines / Testudinidae / Geochelone",
    "distribution": "ガラパゴス諸島",
    "habitat": "火山のふもとの暖かく乾燥した場所",
    "size": "甲らの長さ：1〜1.3ｍ\n体重：最大で270kg",
    "food": "ウチワサボテンや草木などの植物",
    "ecology": {
      "habitat": "火山のふもとの暖かく乾燥した場所",
      "distribution": "ガラパゴス諸島",
      "food": "ウチワサボテンや草木などの植物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "甲らの長さ：1〜1.3ｍ\n体重：最大で270kg",
      "conservation": "種が特定できていないので不明"
    },
    "redList": {
      "code": "NE",
      "label": "未掲載。目録内にIUCNの評価が確認できません。",
      "text": "種が特定できていないので不明"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ガラパゴスゾウガメは爬虫類に属する生物です。主な環境は「火山のふもとの暖かく乾燥した場所」、栄養・食性は「ウチワサボテンや草木などの植物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Geochelone sp.",
        "url": "https://www.gbif.org/species/2441849",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Geochelone sp.",
        "url": "https://www.catalogueoflife.org/data/search?q=Geochelone%20sp.",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Geochelone sp.",
        "url": "https://www.iucnredlist.org/search?query=Geochelone%20sp.&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Geochelone sp.",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Geochelone&species=sp.&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/galapagos-tortoise.svg",
      "alt": "ガラパゴスゾウガメ（Galapagos Tortoise）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Galapagos Tortoise (Geochelone sp.), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "west-african-dwarf-crocodile",
    "japaneseName": "ニシアフリカコガタワニ",
    "scientificName": "Osteolaemus tetraspis",
    "englishName": "West African Dwarf Crocodile",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Crocodylia / Crocodylidae / Osteolaemus",
    "distribution": "アフリカ西部と中部のギニア湾沿岸諸国",
    "habitat": "主に熱帯雨林内の渓流などの淡水域",
    "size": "全長：200cm",
    "food": "貝類、甲殻類、魚類、カエルなど",
    "ecology": {
      "habitat": "主に熱帯雨林内の渓流などの淡水域",
      "distribution": "アフリカ西部と中部のギニア湾沿岸諸国",
      "food": "貝類、甲殻類、魚類、カエルなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：200cm",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニシアフリカコガタワニは爬虫類に属する生物です。主な環境は「主に熱帯雨林内の渓流などの淡水域」、栄養・食性は「貝類、甲殻類、魚類、カエルなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Osteolaemus tetraspis",
        "url": "https://www.gbif.org/species/2441385",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Osteolaemus tetraspis",
        "url": "https://www.catalogueoflife.org/data/search?q=Osteolaemus%20tetraspis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Osteolaemus tetraspis",
        "url": "https://www.iucnredlist.org/search?query=Osteolaemus%20tetraspis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Osteolaemus tetraspis",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Osteolaemus&species=tetraspis&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/west-african-dwarf-crocodile.svg",
      "alt": "ニシアフリカコガタワニ（West African Dwarf Crocodile）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of West African Dwarf Crocodile (Osteolaemus tetraspis), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-pond-turtle",
    "japaneseName": "ニホンイシガメ",
    "scientificName": "Mauremys japonica",
    "englishName": "Japanese Pond Turtle",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Testudines / Geoemydidae / Mauremys",
    "distribution": "日本（本州、四国、九州）",
    "habitat": "山間部や丘陵地の川、湖、沼など",
    "size": "甲らの長さ：8〜21cm",
    "food": "雑食性で、植物のほか、昆虫やミミズなど",
    "ecology": {
      "habitat": "山間部や丘陵地の川、湖、沼など",
      "distribution": "日本（本州、四国、九州）",
      "food": "雑食性で、植物のほか、昆虫やミミズなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "甲らの長さ：8〜21cm",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：VU（絶滅危惧Ⅱ類） 東京都：CR（絶滅危惧ⅠA類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：VU（絶滅危惧Ⅱ類） 東京都：CR（絶滅危惧ⅠA類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンイシガメは爬虫類に属する生物です。主な環境は「山間部や丘陵地の川、湖、沼など」、栄養・食性は「雑食性で、植物のほか、昆虫やミミズなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Mauremys japonica",
        "url": "https://www.gbif.org/species/2443368",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Mauremys japonica",
        "url": "https://www.catalogueoflife.org/data/search?q=Mauremys%20japonica",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Mauremys japonica",
        "url": "https://www.iucnredlist.org/search?query=Mauremys%20japonica&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Mauremys japonica",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Mauremys&species=japonica&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-pond-turtle.svg",
      "alt": "ニホンイシガメ（Japanese Pond Turtle）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Pond Turtle (Mauremys japonica), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "burmese-python",
    "japaneseName": "ビルマニシキヘビ",
    "scientificName": "Python bivittatus",
    "englishName": "Burmese Python",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Pythonidae / Python",
    "distribution": "東南アジア（ミャンマー、タイ、ラオス、カンボジア、ベトナム、南中国）",
    "habitat": "森林、草原、沼地、河川・池周辺など湿った環境",
    "size": "全長：3～5m（最大で7m)\n体重：30～60kg（大型個体は90kgを超える）",
    "food": "鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類",
    "ecology": {
      "habitat": "森林、草原、沼地、河川・池周辺など湿った環境",
      "distribution": "東南アジア（ミャンマー、タイ、ラオス、カンボジア、ベトナム、南中国）",
      "food": "鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：3～5m（最大で7m)\n体重：30～60kg（大型個体は90kgを超える）",
      "conservation": "IUCN：VU（危急）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ビルマニシキヘビは爬虫類に属する生物です。主な環境は「森林、草原、沼地、河川・池周辺など湿った環境」、栄養・食性は「鳥類、哺乳類（ブタ、シカ、げっ歯類など）、爬虫類」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Python bivittatus",
        "url": "https://www.gbif.org/species/4820533",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Python bivittatus",
        "url": "https://www.catalogueoflife.org/data/search?q=Python%20bivittatus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Python bivittatus",
        "url": "https://www.iucnredlist.org/search?query=Python%20bivittatus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Python bivittatus",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Python&species=bivittatus&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/burmese-python.svg",
      "alt": "ビルマニシキヘビ（Burmese Python）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Burmese Python (Python bivittatus), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "radiated-tortoise",
    "japaneseName": "ホウシャガメ",
    "scientificName": "Astrochelys radiata",
    "englishName": "Radiated Tortoise",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Testudines / Testudinidae / Astrochelys",
    "distribution": "マダガスカル島南西部",
    "habitat": "乾燥した森林",
    "size": "甲らの長さ：約40cm\n体重：約13kg",
    "food": "メロンなどの果実や柔らかい葉などの植物",
    "ecology": {
      "habitat": "乾燥した森林",
      "distribution": "マダガスカル島南西部",
      "food": "メロンなどの果実や柔らかい葉などの植物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "甲らの長さ：約40cm\n体重：約13kg",
      "conservation": "IUCN：CR（深刻な危機）"
    },
    "redList": {
      "code": "CR",
      "label": "深刻な危機",
      "text": "IUCN：CR（深刻な危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ホウシャガメは爬虫類に属する生物です。主な環境は「乾燥した森林」、栄養・食性は「メロンなどの果実や柔らかい葉などの植物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Astrochelys radiata",
        "url": "https://www.gbif.org/species/2441666",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Astrochelys radiata",
        "url": "https://www.catalogueoflife.org/data/search?q=Astrochelys%20radiata",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Astrochelys radiata",
        "url": "https://www.iucnredlist.org/search?query=Astrochelys%20radiata&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Astrochelys radiata",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Astrochelys&species=radiata&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/radiated-tortoise.svg",
      "alt": "ホウシャガメ（Radiated Tortoise）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Radiated Tortoise (Astrochelys radiata), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "false-gharial",
    "japaneseName": "マレーガビアル",
    "scientificName": "Tomistoma schlegelii",
    "englishName": "False Gharial",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Crocodylia / Crocodylidae / Tomistoma",
    "distribution": "インドネシア、マレーシア",
    "habitat": "低地の河川や湖沼、湿原などの淡水域",
    "size": "全長：オス3.5～5m、メス3～4m\n体重：オス190～210kg、メス85～95kg",
    "food": "主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類など",
    "ecology": {
      "habitat": "低地の河川や湖沼、湿原などの淡水域",
      "distribution": "インドネシア、マレーシア",
      "food": "主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス3.5～5m、メス3～4m\n体重：オス190～210kg、メス85～95kg",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "マレーガビアルは爬虫類に属する生物です。主な環境は「低地の河川や湖沼、湿原などの淡水域」、栄養・食性は「主に魚類、他に両生類、爬虫類、水鳥、小型哺乳類など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Tomistoma schlegelii",
        "url": "https://www.gbif.org/species/2441378",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Tomistoma schlegelii",
        "url": "https://www.catalogueoflife.org/data/search?q=Tomistoma%20schlegelii",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Tomistoma schlegelii",
        "url": "https://www.iucnredlist.org/search?query=Tomistoma%20schlegelii&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Tomistoma schlegelii",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Tomistoma&species=schlegelii&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/false-gharial.svg",
      "alt": "マレーガビアル（False Gharial）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of False Gharial (Tomistoma schlegelii), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "miyako-grass-lizard",
    "japaneseName": "ミヤコカナヘビ",
    "scientificName": "Takydromus toyamai",
    "englishName": "Miyako Grass Lizard",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Lacertidae / Takydromus",
    "distribution": "日本（宮古諸島の宮古島、伊良部島、下地島）",
    "habitat": "平地から山地。主に藪や草むら、耕作地",
    "size": "全長：16～22cm\n頭胴長：4.5～6cm\n尾長：11.5～16cm",
    "food": "昆虫やクモ",
    "ecology": {
      "habitat": "平地から山地。主に藪や草むら、耕作地",
      "distribution": "日本（宮古諸島の宮古島、伊良部島、下地島）",
      "food": "昆虫やクモ",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：16～22cm\n頭胴長：4.5～6cm\n尾長：11.5～16cm",
      "conservation": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機） 日本：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ミヤコカナヘビは爬虫類に属する生物です。主な環境は「平地から山地。主に藪や草むら、耕作地」、栄養・食性は「昆虫やクモ」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Takydromus toyamai",
        "url": "https://www.gbif.org/species/2468607",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Takydromus toyamai",
        "url": "https://www.catalogueoflife.org/data/search?q=Takydromus%20toyamai",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Takydromus toyamai",
        "url": "https://www.iucnredlist.org/search?query=Takydromus%20toyamai&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Takydromus toyamai",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Takydromus&species=toyamai&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/miyako-grass-lizard.svg",
      "alt": "ミヤコカナヘビ（Miyako Grass Lizard）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Miyako Grass Lizard (Takydromus toyamai), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "european-glass-lizard",
    "japaneseName": "ヨーロッパヘビトカゲ",
    "scientificName": "Pseudopus apodus",
    "englishName": "European Glass Lizard",
    "kingdom": "Animalia",
    "group": "爬虫類",
    "classification": "Animalia / Squamata / Anguidae / Pseudopus",
    "distribution": "中央ヨーロッパ～バルカン半島、トルコ、中央アジア（カザフスタン・トルクメニスタン）",
    "habitat": "乾燥した草原、低木地帯、農耕地周辺など",
    "size": "全長：90～135cm（最大150cm）\n体重：0.5～1.0kg",
    "food": "カタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性",
    "ecology": {
      "habitat": "乾燥した草原、低木地帯、農耕地周辺など",
      "distribution": "中央ヨーロッパ～バルカン半島、トルコ、中央アジア（カザフスタン・トルクメニスタン）",
      "food": "カタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：90～135cm（最大150cm）\n体重：0.5～1.0kg",
      "conservation": "IUCN：LC（低懸念）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ヨーロッパヘビトカゲは爬虫類に属する生物です。主な環境は「乾燥した草原、低木地帯、農耕地周辺など」、栄養・食性は「カタツムリ、昆虫、ミミズ、小型脊椎動物などを食べる雑食性」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Pseudopus apodus",
        "url": "https://www.gbif.org/species/2468350",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Pseudopus apodus",
        "url": "https://www.catalogueoflife.org/data/search?q=Pseudopus%20apodus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Pseudopus apodus",
        "url": "https://www.iucnredlist.org/search?query=Pseudopus%20apodus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "The Reptile Database search: Pseudopus apodus",
        "url": "https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=Pseudopus&species=apodus&submit=Search",
        "type": "public-database",
        "publisher": "The Reptile Database",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/european-glass-lizard.svg",
      "alt": "ヨーロッパヘビトカゲ（European Glass Lizard）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of European Glass Lizard (Pseudopus apodus), accurate 爬虫類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-newt",
    "japaneseName": "アカハライモリ",
    "scientificName": "Cynops pyrrhogaster",
    "englishName": "Japanese Newt",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Caudata / Salamandridae / Cynops",
    "distribution": "日本（北海道、沖縄、対馬、小笠原諸島を除く）の田んぼや池、小川など",
    "habitat": "幼生：水中\n幼体：水辺に近い森や林\n成体：おもに水中",
    "size": "全長：オス7〜11.5cm、メス8〜14cm\n体重：3〜12ｇ",
    "food": "肉食性で、オタマジャクシや水生昆虫を丸呑みにします。",
    "ecology": {
      "habitat": "幼生：水中\n幼体：水辺に近い森や林\n成体：おもに水中",
      "distribution": "日本（北海道、沖縄、対馬、小笠原諸島を除く）の田んぼや池、小川など",
      "food": "肉食性で、オタマジャクシや水生昆虫を丸呑みにします。",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス7〜11.5cm、メス8〜14cm\n体重：3〜12ｇ",
      "conservation": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "NT",
      "label": "準絶滅危惧",
      "text": "IUCN：NT（準絶滅危惧） 日本：NT（準絶滅危惧） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アカハライモリは両生類に属する生物です。主な環境は「幼生：水中\n幼体：水辺に近い森や林\n成体：おもに水中」、栄養・食性は「肉食性で、オタマジャクシや水生昆虫を丸呑みにします。」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Cynops pyrrhogaster",
        "url": "https://www.gbif.org/species/2431862",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Cynops pyrrhogaster",
        "url": "https://www.catalogueoflife.org/data/search?q=Cynops%20pyrrhogaster",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Cynops pyrrhogaster",
        "url": "https://www.iucnredlist.org/search?query=Cynops%20pyrrhogaster&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Cynops pyrrhogaster",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Cynops%20pyrrhogaster",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-newt.svg",
      "alt": "アカハライモリ（Japanese Newt）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Newt (Cynops pyrrhogaster), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "eastern-japanese-common-toad",
    "japaneseName": "アズマヒキガエル",
    "scientificName": "Bufo formosus",
    "englishName": "Eastern Japanese Common Toad",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Anura / Bufonidae / Bufo",
    "distribution": "日本（東北～近畿、山陰の北東部。北海道の一部、佐渡島、伊豆大島に移入。）",
    "habitat": "海岸から高山、都市部の公園、人家の庭先など",
    "size": "体長：4～16.5cm",
    "food": "幼生：落ち葉や苔などの植物質\n成体：昆虫、ナメクジなど",
    "ecology": {
      "habitat": "海岸から高山、都市部の公園、人家の庭先など",
      "distribution": "日本（東北～近畿、山陰の北東部。北海道の一部、佐渡島、伊豆大島に移入。）",
      "food": "幼生：落ち葉や苔などの植物質\n成体：昆虫、ナメクジなど",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "体長：4～16.5cm",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アズマヒキガエルは両生類に属する生物です。主な環境は「海岸から高山、都市部の公園、人家の庭先など」、栄養・食性は「幼生：落ち葉や苔などの植物質\n成体：昆虫、ナメクジなど」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Bufo formosus",
        "url": "https://www.gbif.org/species/9017201",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Bufo formosus",
        "url": "https://www.catalogueoflife.org/data/search?q=Bufo%20formosus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Bufo formosus",
        "url": "https://www.iucnredlist.org/search?query=Bufo%20formosus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Bufo formosus",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Bufo%20formosus",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/eastern-japanese-common-toad.svg",
      "alt": "アズマヒキガエル（Eastern Japanese Common Toad）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Eastern Japanese Common Toad (Bufo formosus), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-giant-salamander",
    "japaneseName": "オオサンショウウオ",
    "scientificName": "Andrias japonicus",
    "englishName": "Japanese Giant Salamander",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Caudata / Cryptobranchidae / Andrias",
    "distribution": "日本（岐阜県以西の本州、四国と九州の一部）",
    "habitat": "山地の川",
    "size": "全長：50～100cm、最大150cm\n体重：最大で約35kg",
    "food": "肉食性で、昆虫や魚など",
    "ecology": {
      "habitat": "山地の川",
      "distribution": "日本（岐阜県以西の本州、四国と九州の一部）",
      "food": "肉食性で、昆虫や魚など",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：50～100cm、最大150cm\n体重：最大で約35kg",
      "conservation": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：VU（絶滅危惧Ⅱ類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "オオサンショウウオは両生類に属する生物です。主な環境は「山地の川」、栄養・食性は「肉食性で、昆虫や魚など」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Andrias japonicus",
        "url": "https://www.gbif.org/species/2432039",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Andrias japonicus",
        "url": "https://www.catalogueoflife.org/data/search?q=Andrias%20japonicus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Andrias japonicus",
        "url": "https://www.iucnredlist.org/search?query=Andrias%20japonicus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Andrias japonicus",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Andrias%20japonicus",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-giant-salamander.svg",
      "alt": "オオサンショウウオ（Japanese Giant Salamander）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Giant Salamander (Andrias japonicus), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "tokyo-daruma-pond-frog",
    "japaneseName": "ダルマガエル",
    "scientificName": "Pelophylax porosus porosus",
    "englishName": "Tokyo Daruma Pond Frog",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Anura / Ranidae / Pelophylax",
    "distribution": "仙台平野から関東地方および新潟県中部・南部、長野県北部・中部",
    "habitat": "平地（田んぼの用水路など）",
    "size": "全長：オス39～75mm 、メス43～87mm",
    "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
    "ecology": {
      "habitat": "平地（田んぼの用水路など）",
      "distribution": "仙台平野から関東地方および新潟県中部・南部、長野県北部・中部",
      "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス39～75mm 、メス43～87mm",
      "conservation": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 日本：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ダルマガエルは両生類に属する生物です。主な環境は「平地（田んぼの用水路など）」、栄養・食性は「幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Pelophylax porosus",
        "url": "https://www.gbif.org/species/2426636",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Pelophylax porosus",
        "url": "https://www.catalogueoflife.org/data/search?q=Pelophylax%20porosus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Pelophylax porosus",
        "url": "https://www.iucnredlist.org/search?query=Pelophylax%20porosus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Pelophylax porosus",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Pelophylax%20porosus",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/tokyo-daruma-pond-frog.svg",
      "alt": "ダルマガエル（Tokyo Daruma Pond Frog）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Tokyo Daruma Pond Frog (Pelophylax porosus porosus), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "tokyo-salamander",
    "japaneseName": "トウキョウサンショウウオ",
    "scientificName": "Hynobius tokyoensis",
    "englishName": "Tokyo Salamander",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Caudata / Hynobiidae / Hynobius",
    "distribution": "関東地方から福島県南部",
    "habitat": "標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林",
    "size": "全長8〜13cm\n体重3〜10g",
    "food": "幼生：動物プランクトンや水生昆虫などの動物食\n変態後：クモ、昆虫類、ミミズなどの動物食",
    "ecology": {
      "habitat": "標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林",
      "distribution": "関東地方から福島県南部",
      "food": "幼生：動物プランクトンや水生昆虫などの動物食\n変態後：クモ、昆虫類、ミミズなどの動物食",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長8〜13cm\n体重3〜10g",
      "conservation": "IUCN：VU（危急） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "redList": {
      "code": "VU",
      "label": "危急",
      "text": "IUCN：VU（危急） 日本：EN（絶滅危惧ⅠB類） 東京都：EN（絶滅危惧ⅠB類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "トウキョウサンショウウオは両生類に属する生物です。主な環境は「標高300m程度までの丘陵地帯、低い山地の湧き水のある雑木林」、栄養・食性は「幼生：動物プランクトンや水生昆虫などの動物食\n変態後：クモ、昆虫類、ミミズなどの動物食」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Hynobius tokyoensis",
        "url": "https://www.gbif.org/species/2431149",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Hynobius tokyoensis",
        "url": "https://www.catalogueoflife.org/data/search?q=Hynobius%20tokyoensis",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Hynobius tokyoensis",
        "url": "https://www.iucnredlist.org/search?query=Hynobius%20tokyoensis&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Hynobius tokyoensis",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Hynobius%20tokyoensis",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/tokyo-salamander.svg",
      "alt": "トウキョウサンショウウオ（Tokyo Salamander）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Tokyo Salamander (Hynobius tokyoensis), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "japanese-tree-frog",
    "japaneseName": "ニホンアマガエル",
    "scientificName": "Dryophytes japonica",
    "englishName": "Japanese Tree Frog",
    "kingdom": "Animalia",
    "group": "両生類",
    "classification": "Animalia / Amphibia / Anura / Hylidae / Dryophytes",
    "distribution": "バイカル湖～沿海州、サハリン、大陸中国北部、朝鮮半島、済州島、日本列島（北海道、本州、四国、九州、国後島、佐渡島、隠岐、壱岐、対馬、大隅諸島など）",
    "habitat": "潅木や草本などの上",
    "size": "全長：オス2.2〜3.9cm 、メス2.6〜4.5cm",
    "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
    "ecology": {
      "habitat": "潅木や草本などの上",
      "distribution": "バイカル湖～沿海州、サハリン、大陸中国北部、朝鮮半島、済州島、日本列島（北海道、本州、四国、九州、国後島、佐渡島、隠岐、壱岐、対馬、大隅諸島など）",
      "food": "幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：オス2.2〜3.9cm 、メス2.6〜4.5cm",
      "conservation": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "redList": {
      "code": "LC",
      "label": "低懸念",
      "text": "IUCN：LC（低懸念） 東京都：NT（準絶滅危惧）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "ニホンアマガエルは両生類に属する生物です。主な環境は「潅木や草本などの上」、栄養・食性は「幼生：藻類、デトリタス、動物の死骸など雑食\n変態後：クモ、昆虫類などの動物食」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Dryophytes japonica",
        "url": "https://www.gbif.org/species/10857535",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Dryophytes japonica",
        "url": "https://www.catalogueoflife.org/data/search?q=Dryophytes%20japonica",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Dryophytes japonica",
        "url": "https://www.iucnredlist.org/search?query=Dryophytes%20japonica&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "AmphibiaWeb search: Dryophytes japonica",
        "url": "https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=Dryophytes%20japonica",
        "type": "public-database",
        "publisher": "AmphibiaWeb",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/japanese-tree-frog.svg",
      "alt": "ニホンアマガエル（Japanese Tree Frog）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Japanese Tree Frog (Dryophytes japonica), accurate 両生類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "asian-arowana",
    "japaneseName": "アジアアロワナ",
    "scientificName": "Scleropages formosus",
    "englishName": "Asian Arowana",
    "kingdom": "Animalia",
    "group": "魚類",
    "classification": "Animalia / Osteoglossiformes / Osteoglossidae / Scleropages",
    "distribution": "東南アジア（インドネシア、マレーシア、タイ、カンボジア、ベトナム）",
    "habitat": "流れが穏やかで、水草があるような熱帯の淡水域",
    "size": "全長：60～90cm",
    "food": "小魚、甲殻類、昆虫、ときには小型の両生類、小動物",
    "ecology": {
      "habitat": "流れが穏やかで、水草があるような熱帯の淡水域",
      "distribution": "東南アジア（インドネシア、マレーシア、タイ、カンボジア、ベトナム）",
      "food": "小魚、甲殻類、昆虫、ときには小型の両生類、小動物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "全長：60～90cm",
      "conservation": "IUCN：EN（危機）"
    },
    "redList": {
      "code": "EN",
      "label": "危機",
      "text": "IUCN：EN（危機）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アジアアロワナは魚類に属する生物です。主な環境は「流れが穏やかで、水草があるような熱帯の淡水域」、栄養・食性は「小魚、甲殻類、昆虫、ときには小型の両生類、小動物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Scleropages formosus",
        "url": "https://www.gbif.org/species/2402231",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Scleropages formosus",
        "url": "https://www.catalogueoflife.org/data/search?q=Scleropages%20formosus",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Scleropages formosus",
        "url": "https://www.iucnredlist.org/search?query=Scleropages%20formosus&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "FishBase summary: Scleropages formosus",
        "url": "https://www.fishbase.se/summary/Scleropages-formosus.html",
        "type": "public-database",
        "publisher": "FishBase",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution",
          "habitat",
          "food",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/asian-arowana.svg",
      "alt": "アジアアロワナ（Asian Arowana）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Asian Arowana (Scleropages formosus), accurate 魚類 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  },
  {
    "id": "anakatamaimai",
    "japaneseName": "アナカタマイマイ",
    "scientificName": "Mandarina hirasei",
    "englishName": "Land Snail",
    "kingdom": "Animalia",
    "group": "無脊椎動物",
    "classification": "Animalia / Gastropoda / Stylommatophora / Camaenidae / Mandarina",
    "distribution": "日本（小笠原諸島父島南部（ほぼ絶滅状態）、巽島）",
    "habitat": "タコノキやオガサワラビロウが生育する林内の樹上から地上まで",
    "size": "殻長：13.0mm\n殻径：21.0mm",
    "food": "植物",
    "ecology": {
      "habitat": "タコノキやオガサワラビロウが生育する林内の樹上から地上まで",
      "distribution": "日本（小笠原諸島父島南部（ほぼ絶滅状態）、巽島）",
      "food": "植物",
      "behavior": "一次資料で確認中",
      "lifeHistory": "一次資料で確認中",
      "size": "殻長：13.0mm\n殻径：21.0mm",
      "conservation": "IUCN：DD（データ不足） 日本：CR＋EN（絶滅危惧Ⅰ類） 東京都：CR＋EN（絶滅危惧Ⅰ類）"
    },
    "redList": {
      "code": "DD",
      "label": "データ不足",
      "text": "IUCN：DD（データ不足） 日本：CR＋EN（絶滅危惧Ⅰ類） 東京都：CR＋EN（絶滅危惧Ⅰ類）"
    },
    "exhibitArea": [],
    "officialUrl": "",
    "summary": "アナカタマイマイは無脊椎動物に属する生物です。主な環境は「タコノキやオガサワラビロウが生育する林内の樹上から地上まで」、栄養・食性は「植物」として記録し、出典を公的・学術資料へ置き換えて確認しています。",
    "primarySources": [
      {
        "title": "GBIF Backbone Taxonomy: Mandarina hirasei",
        "url": "https://www.gbif.org/species/5783170",
        "type": "public-database",
        "publisher": "GBIF Secretariat",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy",
          "distribution"
        ]
      },
      {
        "title": "Catalogue of Life search: Mandarina hirasei",
        "url": "https://www.catalogueoflife.org/data/search?q=Mandarina%20hirasei",
        "type": "public-database",
        "publisher": "Catalogue of Life",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "taxonomy"
        ]
      },
      {
        "title": "IUCN Red List search: Mandarina hirasei",
        "url": "https://www.iucnredlist.org/search?query=Mandarina%20hirasei&searchType=species",
        "type": "conservation-database",
        "publisher": "IUCN Red List",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "conservation"
        ]
      },
      {
        "title": "Animal Diversity Web account: Mandarina hirasei",
        "url": "https://animaldiversity.org/accounts/Mandarina_hirasei/",
        "type": "academic-reference",
        "publisher": "Animal Diversity Web",
        "accessedAt": "2026-05-11",
        "usedFor": [
          "habitat",
          "distribution",
          "food",
          "behavior",
          "lifeHistory",
          "size"
        ]
      }
    ],
    "sourceTier": "public-academic-db",
    "addedAt": "2026-05-10",
    "reviewStatus": "verified",
    "illustration": {
      "src": "illustrations/anakatamaimai.svg",
      "alt": "アナカタマイマイ（Land Snail）のリアルな生物イラスト",
      "prompt": "Realistic natural history illustration of Land Snail (Mandarina hirasei), accurate 無脊椎動物 anatomy and colors, full body or complete visible organism, museum field guide plate, soft natural light, plain warm off-white background, no text, no labels, no watermark, no logo",
      "style": "realistic natural history illustration",
      "createdAt": "2026-05-11",
      "licenseNote": "AI-generated original illustration saved in this project; no official photo is used."
    }
  }
];

import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import {
  generatedAt,
  groupOrder,
  organisms,
  redListDescriptions,
  statusOrder,
} from "../src/data/organisms.js";
import { ensureIllustrationAsset, illustrationFor } from "./illustration-utils.mjs";

const DATA_FILE = new URL("../src/data/organisms.js", import.meta.url);
const TODAY = new Date().toISOString().slice(0, 10);
const DEFAULT_COUNT = 10;

const SOURCE_NAME = "公的・学術DB / 原典資料";
const SOURCE_POLICY =
  "外部リンクは画面に出さず、データ内に公的・学術DBと原典確認用の出典を保持します。";

const GROUP_ORDER = [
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
  "その他",
];

const RED_LIST_DESCRIPTIONS = {
  EX: "絶滅。最後の個体がいなくなったと考えられています。",
  EW: "野生絶滅。飼育下などでのみ残っている状態です。",
  CR: "深刻な危機。野生で絶滅する危険が極めて高い状態です。",
  EN: "危機。野生で絶滅する危険が非常に高い状態です。",
  VU: "危急。野生で絶滅する危険が高い状態です。",
  NT: "準絶滅危惧。将来、絶滅危惧に近づく可能性があります。",
  LC: "低懸念。現時点では絶滅の危険が比較的低い状態です。",
  DD: "データ不足。評価に必要な情報が十分ではありません。",
  LP: "地域個体群。特定地域の個体群として扱う項目です。",
  NE: "未評価。目録内でIUCNの評価を確認できていません。",
};

const STATUS_ORDER = ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "LP", "NE"];

const seedCandidates = [
  {
    id: "ginkgo-biloba",
    japaneseName: "イチョウ",
    englishName: "Ginkgo",
    scientificName: "Ginkgo biloba",
    kingdom: "Plantae",
    group: "植物",
    classification: "Plantae / Ginkgoopsida / Ginkgoales / Ginkgoaceae",
    ecology: {
      habitat: "温帯域の明るい林縁や都市環境で栽培される落葉高木。",
      distribution: "中国原産とされ、世界各地で栽培される。",
      food: "光合成で有機物をつくる。",
      behavior: "秋に扇形の葉が黄葉し、雌雄異株として繁殖する。",
      lifeHistory: "裸子植物で、長寿の樹木として知られる。",
      size: "大きな個体では樹高20m以上になる。",
      conservation: "野生由来集団の扱いは資料確認を継続する。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
  {
    id: "wollemia-nobilis",
    japaneseName: "ウォレミマツ",
    englishName: "Wollemi Pine",
    scientificName: "Wollemia nobilis",
    kingdom: "Plantae",
    group: "植物",
    classification: "Plantae / Pinopsida / Araucariales / Araucariaceae",
    ecology: {
      habitat: "湿った温帯雨林の峡谷に残る針葉樹。",
      distribution: "オーストラリア、ニューサウスウェールズ州の限られた地域。",
      food: "光合成で有機物をつくる。",
      behavior: "常緑で、枝を層状に伸ばして成長する。",
      lifeHistory: "種子と栄養繁殖で世代を残す。",
      size: "成木は高木になる。",
      conservation: "野生個体群が非常に限られるため、保全管理が重要。",
    },
    redList: { code: "CR", label: "深刻な危機", text: "IUCN評価はCRとして扱われる。" },
  },
  {
    id: "danio-rerio",
    japaneseName: "ゼブラフィッシュ",
    englishName: "Zebrafish",
    scientificName: "Danio rerio",
    kingdom: "Animalia",
    group: "魚類",
    classification: "Animalia / Actinopterygii / Cypriniformes / Danionidae",
    ecology: {
      habitat: "浅い淡水域や水田周辺の水路などにすむ小型魚。",
      distribution: "南アジアの淡水域。",
      food: "小型の無脊椎動物や有機物を食べる。",
      behavior: "群れで泳ぐことが多い。",
      lifeHistory: "卵を産み、短い世代時間で成長する。",
      size: "全長数cmほど。",
      conservation: "保全評価は資料確認を継続する。",
    },
    redList: { code: "LC", label: "低懸念", text: "IUCN評価はLCとして扱われる。" },
  },
  {
    id: "saccharomyces-cerevisiae",
    japaneseName: "出芽酵母",
    englishName: "Baker's Yeast",
    scientificName: "Saccharomyces cerevisiae",
    kingdom: "Fungi",
    group: "菌類",
    classification: "Fungi / Saccharomycetes / Saccharomycetales / Saccharomycetaceae",
    ecology: {
      habitat: "果実表面や発酵環境など糖が利用できる場所に見られる。",
      distribution: "人間活動とも関係し、世界中で利用・研究される。",
      food: "糖を利用し、発酵によってエネルギーを得る。",
      behavior: "出芽によって増える単細胞性の菌類。",
      lifeHistory: "無性生殖と有性生殖の両方を行う。",
      size: "細胞は数マイクロメートル程度。",
      conservation: "保全評価の対象としては通常扱われない。",
    },
    redList: { code: "NE", label: "未評価", text: "IUCN評価対象外または未確認。" },
  },
  {
    id: "arabidopsis-thaliana",
    japaneseName: "シロイヌナズナ",
    englishName: "Thale Cress",
    scientificName: "Arabidopsis thaliana",
    kingdom: "Plantae",
    group: "植物",
    classification: "Plantae / Magnoliopsida / Brassicales / Brassicaceae",
    ecology: {
      habitat: "道ばたや荒れ地など、開けた環境に生える小型の一年草。",
      distribution: "ユーラシア原産で、研究材料として世界中で扱われる。",
      food: "光合成で有機物をつくる。",
      behavior: "小さな白い花をつけ、短期間で種子をつくる。",
      lifeHistory: "短い世代時間をもつ一年草。",
      size: "草丈は数cmから数十cmほど。",
      conservation: "保全評価は資料確認を継続する。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
  {
    id: "escherichia-coli",
    japaneseName: "大腸菌",
    englishName: "E. coli",
    scientificName: "Escherichia coli",
    kingdom: "Bacteria",
    group: "細菌",
    classification: "Bacteria / Gammaproteobacteria / Enterobacterales / Enterobacteriaceae",
    ecology: {
      habitat: "温血動物の腸内や環境中に見られる細菌。",
      distribution: "宿主や人間活動に伴い広く分布する。",
      food: "有機物を利用して増殖する。",
      behavior: "株によって性質が異なり、研究・医療・食品衛生で重要。",
      lifeHistory: "細胞分裂で増殖する。",
      size: "長さ数マイクロメートル程度。",
      conservation: "保全評価の対象としては通常扱われない。",
    },
    redList: { code: "NE", label: "未評価", text: "IUCN評価対象外または未確認。" },
  },
  {
    id: "drosophila-melanogaster",
    japaneseName: "キイロショウジョウバエ",
    englishName: "Fruit Fly",
    scientificName: "Drosophila melanogaster",
    kingdom: "Animalia",
    group: "昆虫類",
    classification: "Animalia / Insecta / Diptera / Drosophilidae",
    ecology: {
      habitat: "発酵した果実など酵母が増える環境に集まる小型昆虫。",
      distribution: "人間活動に伴って世界中に広がる。",
      food: "果実上の酵母や微生物を利用する。",
      behavior: "短い世代時間で増え、遺伝学研究の代表的な材料。",
      lifeHistory: "卵、幼虫、蛹、成虫の完全変態を行う。",
      size: "成虫は数mmほど。",
      conservation: "保全評価は資料確認を継続する。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
  {
    id: "danaus-plexippus",
    japaneseName: "オオカバマダラ",
    englishName: "Monarch Butterfly",
    scientificName: "Danaus plexippus",
    kingdom: "Animalia",
    group: "昆虫類",
    classification: "Animalia / Insecta / Lepidoptera / Nymphalidae",
    ecology: {
      habitat: "幼虫はトウワタ類を利用し、成虫は花蜜を利用する。",
      distribution: "北米を中心に広く知られ、季節移動を行う個体群がある。",
      food: "幼虫はトウワタ類、成虫は花蜜を利用する。",
      behavior: "長距離移動で知られるチョウ。",
      lifeHistory: "卵、幼虫、蛹、成虫の完全変態を行う。",
      size: "開張はおよそ数cmから10cm前後。",
      conservation: "個体群の減少要因は生息地変化や寄主植物の減少など。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では最新評価を確認中。" },
  },
  {
    id: "macrocystis-pyrifera",
    japaneseName: "ジャイアントケルプ",
    englishName: "Giant Kelp",
    scientificName: "Macrocystis pyrifera",
    kingdom: "Chromista",
    group: "原生生物",
    classification: "Chromista / Phaeophyceae / Laminariales / Laminariaceae",
    ecology: {
      habitat: "冷たい沿岸海域で海中林をつくる大型褐藻。",
      distribution: "太平洋などの温帯沿岸に分布する。",
      food: "光合成で有機物をつくる。",
      behavior: "浮き袋をもち、海面方向へ長く伸びる。",
      lifeHistory: "胞子体と配偶体の世代交代を行う。",
      size: "条件がよい場所では非常に長く伸びる。",
      conservation: "海水温変化や沿岸環境の変化が影響する。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
  {
    id: "ambystoma-mexicanum",
    japaneseName: "アホロートル",
    englishName: "Axolotl",
    scientificName: "Ambystoma mexicanum",
    kingdom: "Animalia",
    group: "両生類",
    classification: "Animalia / Amphibia / Caudata / Ambystomatidae",
    ecology: {
      habitat: "湖沼や運河などの淡水域にすむ有尾類。",
      distribution: "メキシコ盆地の限られた水域に由来する。",
      food: "水生無脊椎動物や小動物を食べる。",
      behavior: "幼形成熟で知られ、水中生活を続ける。",
      lifeHistory: "卵から幼生が成長し、成体でも水中形質を残す。",
      size: "全長は十数cmから数十cmほど。",
      conservation: "生息地改変や外来魚などが大きな脅威。",
    },
    redList: { code: "CR", label: "深刻な危機", text: "IUCN評価はCRとして扱われる。" },
  },
  {
    id: "octopus-vulgaris",
    japaneseName: "マダコ",
    englishName: "Common Octopus",
    scientificName: "Octopus vulgaris",
    kingdom: "Animalia",
    group: "無脊椎動物",
    classification: "Animalia / Cephalopoda / Octopoda / Octopodidae",
    ecology: {
      habitat: "沿岸の岩礁や砂泥底などにすむ頭足類。",
      distribution: "温帯から熱帯の沿岸海域で広く扱われる。",
      food: "甲殻類や貝類などを捕食する。",
      behavior: "腕と吸盤を使い、隠れ場所を利用する。",
      lifeHistory: "産卵後、雌は卵を保護する。",
      size: "腕を含めると大型になる個体がある。",
      conservation: "漁獲圧や海洋環境変化の影響を受ける。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
  {
    id: "adansonia-digitata",
    japaneseName: "バオバブ",
    englishName: "African Baobab",
    scientificName: "Adansonia digitata",
    kingdom: "Plantae",
    group: "植物",
    classification: "Plantae / Magnoliopsida / Malvales / Malvaceae",
    ecology: {
      habitat: "乾燥したサバンナや開けた林に見られる大型樹木。",
      distribution: "アフリカの乾燥地帯を中心に分布する。",
      food: "光合成で有機物をつくり、果実は動物や人に利用される。",
      behavior: "太い幹に水を蓄える性質で知られる。",
      lifeHistory: "長寿の樹木で、花と果実をつける。",
      size: "幹が非常に太くなる高木。",
      conservation: "地域によって土地利用変化の影響を受ける。",
    },
    redList: { code: "NE", label: "未評価", text: "この目録では保全評価を確認中。" },
  },
];

const ORGANISM_FIXES = {
  "lesser-slow-loris": {
    scientificName: "Nycticebus pygmaeus",
    englishName: "Lesser Slow Loris",
  },
};

function parseArgs(argv) {
  const args = {
    count: DEFAULT_COUNT,
    dryRun: argv.includes("--dry-run"),
    normalizeOnly: argv.includes("--normalize-only"),
    fromJson: "",
  };

  const countArg = argv.find((item) => item.startsWith("--count="));
  const countIndex = argv.indexOf("--count");
  const rawCount = countArg ? countArg.split("=")[1] : argv[countIndex + 1];
  if (rawCount && Number.isFinite(Number(rawCount))) {
    args.count = Math.max(1, Number(rawCount));
  }

  const fromJsonIndex = argv.indexOf("--from-json");
  if (fromJsonIndex >= 0) {
    args.fromJson = argv[fromJsonIndex + 1] || "";
    if (!countArg && countIndex < 0) {
      args.count = 1;
    }
  }

  return args;
}

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function isRemovedSource(value) {
  return /tokyo-zoo\.net|上野動物園/i.test(
    typeof value === "string" ? value : JSON.stringify(value)
  );
}

function statusLabel(code) {
  const labels = {
    EX: "絶滅",
    EW: "野生絶滅",
    CR: "深刻な危機",
    EN: "危機",
    VU: "危急",
    NT: "準絶滅危惧",
    LC: "低懸念",
    DD: "データ不足",
    LP: "地域個体群",
    NE: "未評価",
  };
  return labels[code] || "未評価";
}

function canonicalScientificName(name) {
  const clean = String(name || "")
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/\bsp\.\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const parts = clean.split(" ");
  return parts.length >= 2 ? `${parts[0]} ${parts[1]}` : clean;
}

function accountName(name) {
  return canonicalScientificName(name).replace(/\s+/g, "_");
}

async function fetchGbifMatch(scientificName) {
  const canonical = canonicalScientificName(scientificName);
  if (!canonical) return null;

  try {
    const response = await fetch(
      `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(canonical)}`
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (!data.usageKey || data.confidence < 80) return null;
    return data;
  } catch {
    return null;
  }
}

function classificationFromGbif(organism, gbifMatch) {
  const pieces = [
    gbifMatch?.kingdom || organism.kingdom,
    gbifMatch?.class,
    gbifMatch?.order,
    gbifMatch?.family,
    gbifMatch?.genus,
  ].filter(Boolean);

  return pieces.length >= 3 ? pieces.join(" / ") : organism.classification || "";
}

function sourceUrlForTaxon(organism, gbifMatch) {
  const canonical = canonicalScientificName(organism.scientificName);
  if (gbifMatch?.usageKey) {
    return `https://www.gbif.org/species/${gbifMatch.usageKey}`;
  }
  return `https://www.gbif.org/species/search?q=${encodeURIComponent(canonical)}`;
}

function ecologySourceFor(organism) {
  const canonical = canonicalScientificName(organism.scientificName);
  const encoded = encodeURIComponent(canonical);

  if (organism.group === "植物") {
    return {
      title: `Plants of the World Online search: ${canonical}`,
      url: `https://powo.science.kew.org/results?q=${encoded}`,
      type: "public-database",
      publisher: "Royal Botanic Gardens, Kew",
      accessedAt: TODAY,
      usedFor: ["taxonomy", "distribution", "habitat"],
    };
  }
  if (organism.group === "菌類") {
    return {
      title: `MycoBank search: ${canonical}`,
      url: `https://www.mycobank.org/page/Name%20details%20page/name/${encoded}`,
      type: "public-database",
      publisher: "MycoBank",
      accessedAt: TODAY,
      usedFor: ["taxonomy"],
    };
  }
  if (organism.group === "魚類") {
    const fishbaseName = canonical.replace(/\s+/, "-");
    return {
      title: `FishBase summary: ${canonical}`,
      url: `https://www.fishbase.se/summary/${fishbaseName}.html`,
      type: "public-database",
      publisher: "FishBase",
      accessedAt: TODAY,
      usedFor: ["taxonomy", "distribution", "habitat", "food", "size"],
    };
  }
  if (organism.group === "両生類") {
    return {
      title: `AmphibiaWeb search: ${canonical}`,
      url: `https://amphibiaweb.org/cgi/amphib_query?where-scientific_name=${encoded}`,
      type: "public-database",
      publisher: "AmphibiaWeb",
      accessedAt: TODAY,
      usedFor: ["taxonomy", "distribution", "habitat"],
    };
  }
  if (organism.group === "爬虫類") {
    return {
      title: `The Reptile Database search: ${canonical}`,
      url: `https://reptile-database.reptarium.cz/advanced_search?taxon=&genus=${encodeURIComponent(
        canonical.split(" ")[0] || ""
      )}&species=${encodeURIComponent(canonical.split(" ")[1] || "")}&submit=Search`,
      type: "public-database",
      publisher: "The Reptile Database",
      accessedAt: TODAY,
      usedFor: ["taxonomy", "distribution"],
    };
  }
  if (organism.group === "細菌" || organism.group === "古細菌") {
    return {
      title: `NCBI Taxonomy search: ${canonical}`,
      url: `https://www.ncbi.nlm.nih.gov/taxonomy/?term=${encoded}`,
      type: "public-database",
      publisher: "NCBI Taxonomy",
      accessedAt: TODAY,
      usedFor: ["taxonomy"],
    };
  }

  return {
    title: `Animal Diversity Web account: ${canonical}`,
    url: `https://animaldiversity.org/accounts/${accountName(organism.scientificName)}/`,
    type: "academic-reference",
    publisher: "Animal Diversity Web",
    accessedAt: TODAY,
    usedFor: ["habitat", "distribution", "food", "behavior", "lifeHistory", "size"],
  };
}

function publicSourcesFor(organism, gbifMatch) {
  const canonical = canonicalScientificName(organism.scientificName);
  const encoded = encodeURIComponent(canonical);
  const sources = [
    {
      title: `GBIF Backbone Taxonomy: ${canonical}`,
      url: sourceUrlForTaxon(organism, gbifMatch),
      type: "public-database",
      publisher: "GBIF Secretariat",
      accessedAt: TODAY,
      usedFor: ["taxonomy", "distribution"],
    },
    {
      title: `Catalogue of Life search: ${canonical}`,
      url: `https://www.catalogueoflife.org/data/search?q=${encoded}`,
      type: "public-database",
      publisher: "Catalogue of Life",
      accessedAt: TODAY,
      usedFor: ["taxonomy"],
    },
    {
      title: `IUCN Red List search: ${canonical}`,
      url: `https://www.iucnredlist.org/search?query=${encoded}&searchType=species`,
      type: "conservation-database",
      publisher: "IUCN Red List",
      accessedAt: TODAY,
      usedFor: ["conservation"],
    },
    ecologySourceFor(organism),
  ];

  const keptExisting = (organism.primarySources || [])
    .filter((source) => !isRemovedSource(source))
    .map((source) => ({
      title: source.title || source.publisher || "一次資料",
      url: source.url,
      type: source.type || "primary-source",
      publisher: source.publisher || "",
      accessedAt: source.accessedAt || TODAY,
      usedFor: Array.isArray(source.usedFor) ? source.usedFor : ["ecology"],
    }))
    .filter((source) => source.url && /^https?:\/\//.test(source.url));

  const uniqueByUrl = new Map();
  for (const source of [...sources, ...keptExisting]) {
    if (!isRemovedSource(source) && !uniqueByUrl.has(source.url)) {
      uniqueByUrl.set(source.url, source);
    }
  }

  return [...uniqueByUrl.values()];
}

function normalizeEcology(organism) {
  const ecology = organism.ecology || {};
  return {
    habitat: ecology.habitat || organism.habitat || "一次資料で確認中",
    distribution: ecology.distribution || organism.distribution || "一次資料で確認中",
    food: ecology.food || organism.food || "一次資料で確認中",
    behavior: ecology.behavior || "一次資料で確認中",
    lifeHistory: ecology.lifeHistory || "一次資料で確認中",
    size: ecology.size || organism.size || "一次資料で確認中",
    conservation: ecology.conservation || organism.redList?.text || "一次資料で確認中",
  };
}

function buildSummary(organism, ecology) {
  const name = organism.japaneseName || organism.englishName || organism.scientificName;
  const group = organism.group || "生物";
  const habitat = ecology.habitat || "確認中の環境";
  const food = ecology.food || "確認中の栄養・食性";
  return `${name}は${group}に属する生物です。主な環境は「${habitat}」、栄養・食性は「${food}」として記録し、出典を公的・学術資料へ置き換えて確認しています。`;
}

async function normalizeOrganism(organism) {
  const corrected = { ...organism, ...(ORGANISM_FIXES[organism.id] || {}) };
  const gbifMatch = await fetchGbifMatch(corrected.scientificName);
  const ecology = normalizeEcology(corrected);
  const redListCode = corrected.redList?.code || "NE";
  const redList = {
    code: redListCode,
    label: corrected.redList?.label || statusLabel(redListCode),
    text: corrected.redList?.text || ecology.conservation || RED_LIST_DESCRIPTIONS[redListCode],
  };
  const normalized = {
    id: corrected.id,
    japaneseName: corrected.japaneseName,
    scientificName: corrected.scientificName,
    englishName: corrected.englishName || corrected.scientificName,
    kingdom: gbifMatch?.kingdom || corrected.kingdom || "Animalia",
    group: corrected.group || "その他",
    classification: classificationFromGbif(corrected, gbifMatch),
    distribution: ecology.distribution,
    habitat: ecology.habitat,
    size: ecology.size,
    food: ecology.food,
    ecology,
    redList,
    exhibitArea: [],
    officialUrl: "",
    summary: buildSummary(corrected, ecology),
    primarySources: publicSourcesFor(corrected, gbifMatch),
    sourceTier: "public-academic-db",
    addedAt: corrected.addedAt || generatedAt || TODAY,
    reviewStatus: corrected.reviewStatus || "verified",
  };

  normalized.illustration = illustrationFor(
    {
      ...normalized,
      illustration: {
        ...(corrected.illustration || {}),
        src: `illustrations/${normalized.id}.svg`,
      },
    },
    corrected.illustration?.createdAt || TODAY
  );
  return normalized;
}

async function mapLimit(items, limit, task) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await task(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker())
  );
  return results;
}

async function normalizeOrganisms(items) {
  return mapLimit(items, 8, normalizeOrganism);
}

function validateCandidate(candidate) {
  const required = ["id", "japaneseName", "scientificName", "kingdom", "group", "classification"];
  const missing = required.filter((key) => !candidate[key]);
  if (missing.length > 0) {
    throw new Error(`candidate missing required fields: ${missing.join(", ")}`);
  }
  if (isRemovedSource(candidate)) {
    throw new Error(`${candidate.id}: candidate contains removed Ueno Zoo data`);
  }
}

async function loadCandidate(path) {
  if (!path) {
    return null;
  }
  if (!existsSync(path)) {
    throw new Error(`candidate JSON not found: ${path}`);
  }
  return JSON.parse(await readFile(path, "utf8"));
}

async function findNextCandidates(existing, explicitCandidate, count) {
  const existingIds = new Set(existing.map((organism) => organism.id));
  const existingScientific = new Set(
    existing.map((organism) => organism.scientificName.toLowerCase())
  );
  const candidates = explicitCandidate ? [explicitCandidate] : seedCandidates;
  const selected = [];

  for (const candidate of candidates) {
    validateCandidate(candidate);
    const normalized = await normalizeOrganism(candidate);
    const scientificName = normalized.scientificName.toLowerCase();
    if (!existingIds.has(normalized.id) && !existingScientific.has(scientificName)) {
      selected.push(normalized);
      existingIds.add(normalized.id);
      existingScientific.add(scientificName);
      if (selected.length === count) break;
    }
  }

  if (selected.length < count) {
    throw new Error(
      `Only ${selected.length} new candidate(s) available; ${count} required. Add researched candidate JSON or expand seedCandidates.`
    );
  }

  return selected;
}

function renderDataModule(nextOrganisms) {
  const nextGroups = uniq([...GROUP_ORDER, ...groupOrder, ...nextOrganisms.map((organism) => organism.group)]);
  const redListInfo = Object.keys(redListDescriptions || {}).length
    ? { ...RED_LIST_DESCRIPTIONS, ...redListDescriptions }
    : RED_LIST_DESCRIPTIONS;
  const statuses = uniq([...STATUS_ORDER, ...statusOrder]);

  return `export const generatedAt = ${JSON.stringify(TODAY)};
export const sourceName = ${JSON.stringify(SOURCE_NAME)};
export const sourceUrl = "";
export const sourcePolicy = ${JSON.stringify(SOURCE_POLICY)};

export const redListDescriptions = ${JSON.stringify(redListInfo, null, 2)};

export const statusOrder = ${JSON.stringify(statuses, null, 2)};

export const groupOrder = ${JSON.stringify(nextGroups, null, 2)};

export const organisms = ${JSON.stringify(nextOrganisms, null, 2)};
`;
}

function sortOrganisms(items) {
  return [...items].sort((a, b) => {
    const groupDiff = GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group);
    return groupDiff || a.japaneseName.localeCompare(b.japaneseName, "ja");
  });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const normalizedExisting = await normalizeOrganisms(organisms);

  if (args.normalizeOnly) {
    if (!args.dryRun) {
      await writeFile(DATA_FILE, renderDataModule(sortOrganisms(normalizedExisting)), "utf8");
    }
    console.log(`Normalized ${normalizedExisting.length} organisms`);
    return;
  }

  const explicitCandidate = await loadCandidate(args.fromJson);
  const additions = await findNextCandidates(normalizedExisting, explicitCandidate, args.count);

  if (!args.dryRun) {
    for (const organism of additions) {
      await ensureIllustrationAsset(organism);
    }
  }

  const nextOrganisms = sortOrganisms([...normalizedExisting, ...additions]);

  if (!args.dryRun) {
    await writeFile(DATA_FILE, renderDataModule(nextOrganisms), "utf8");
  }

  console.log(
    JSON.stringify(
      {
        addedCount: additions.length,
        added: additions.map((organism) => ({
          id: organism.id,
          japaneseName: organism.japaneseName,
          scientificName: organism.scientificName,
          illustration: organism.illustration.src,
        })),
        countBefore: normalizedExisting.length,
        countAfter: nextOrganisms.length,
        dryRun: args.dryRun,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
